const TIKTOK_TTS_ENDPOINTS = [
  'https://api16-normal-c-useast1a.tiktokv.com/media/api/text/speech/invoke/',
  'https://api22-normal-c-useast1a.tiktokv.com/media/api/text/speech/invoke/',
  'https://api16-normal-v6.tiktokv.com/media/api/text/speech/invoke/'
];

async function getTikTokSessionId() {
  const cookies = await chrome.cookies.getAll({
    domain: 'tiktok.com',
    name: 'sessionid'
  });

  const sessionCookie = cookies.find((c) => c.value && c.value.trim().length > 0);
  if (sessionCookie) {
    console.log('[TikTok TTS] sessionid encontrado automaticamente:', sessionCookie.value);
    return sessionCookie.value;
  }

  console.log('[TikTok TTS] Nenhum cookie sessionid encontrado em tiktok.com');
  return null;
}

async function generateTikTokTTS({ text, speaker, sessionId }) {
  const params = new URLSearchParams({
    text_speaker: speaker,
    req_text: text,
    speaker_map_type: '0',
    aid: '1233'
  });

  let lastError = null;

  for (const endpoint of TIKTOK_TTS_ENDPOINTS) {
    // O navegador bloqueia o header "Cookie" manual no fetch(), então definimos o cookie via chrome.cookies
    await chrome.cookies.set({
      url: endpoint,
      name: 'sessionid',
      value: sessionId,
      path: '/'
    });

    const url = `${endpoint}?${params.toString()}`;
    console.log('[TikTok TTS] Fazendo requisição para:', url, '| speaker:', speaker);

    const response = await fetch(url, {
      method: 'POST',
      credentials: 'include'
    });

    if (!response.ok) {
      lastError = new Error(`Erro HTTP ${response.status} ao chamar a API do TikTok`);
      continue;
    }

    const data = await response.json();
    console.log('[TikTok TTS] Resposta da API:', {
      endpoint,
      status_code: data?.status_code,
      status_msg: data?.status_msg,
      has_audio: Boolean(data?.data?.v_str)
    });

    if (data?.data?.v_str) {
      return data.data.v_str;
    }

    lastError = new Error(data?.status_msg || 'A API do TikTok não retornou áudio.');
  }

  throw lastError || new Error('Não foi possível gerar o áudio.');
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  (async () => {
    try {
      if (message.type === 'GET_SESSION') {
        const sessionId = await getTikTokSessionId();
        sendResponse({ ok: true, sessionId });
        return;
      }

      if (message.type === 'GENERATE_TTS') {
        const base64 = await generateTikTokTTS(message.payload);
        sendResponse({ ok: true, base64 });
        return;
      }

      sendResponse({ ok: false, error: 'Tipo de mensagem desconhecido.' });
    } catch (error) {
      console.error('[TikTok TTS] Erro no service worker:', error);
      sendResponse({ ok: false, error: error.message || 'Erro inesperado.' });
    }
  })();

  return true;
});
