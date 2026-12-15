const VOICES_BY_LANGUAGE = {
  pt_br: [
    { id: 'pt_male_bueno', label: 'Galvão Bueno (pt_male_bueno)' },
    { id: 'bp_female_ivete', label: 'Ivete Sangalo (bp_female_ivete)' },
    { id: 'bp_female_ludmilla', label: 'Ludmilla (bp_female_ludmilla)' },
    { id: 'pt_female_lhays', label: 'Lhays Macedo (pt_female_lhays)' },
    { id: 'pt_female_laizza', label: 'Laizza (pt_female_laizza)' },
    { id: 'br_001', label: 'Feminina 1 (br_001)' },
    { id: 'br_003', label: 'Feminina 2 (br_003)' },
    { id: 'br_004', label: 'Feminina 3 (br_004)' },
    { id: 'br_005', label: 'Masculina (br_005)' }
  ],
  en_us: [
    { id: 'en_us_001', label: 'Female 1 (en_us_001)' },
    { id: 'en_us_002', label: 'Female 2 / Jessie (en_us_002)' },
    { id: 'en_us_006', label: 'Male 1 (en_us_006)' },
    { id: 'en_us_007', label: 'Male 2 (en_us_007)' },
    { id: 'en_us_009', label: 'Male 3 (en_us_009)' },
    { id: 'en_us_010', label: 'Male 4 (en_us_010)' }
  ],
  en_uk: [
    { id: 'en_uk_001', label: 'Male 1 (en_uk_001)' },
    { id: 'en_uk_003', label: 'Male 2 (en_uk_003)' }
  ],
  en_au: [
    { id: 'en_au_001', label: 'Female (en_au_001)' },
    { id: 'en_au_002', label: 'Male (en_au_002)' }
  ],
  es: [
    { id: 'es_002', label: 'Male (es_002)' }
  ],
  es_mx: [
    { id: 'es_mx_002', label: 'Male (es_mx_002)' }
  ],
  fr: [
    { id: 'fr_001', label: 'Male 1 (fr_001)' },
    { id: 'fr_002', label: 'Male 2 (fr_002)' }
  ],
  de: [
    { id: 'de_001', label: 'Female (de_001)' },
    { id: 'de_002', label: 'Male (de_002)' }
  ],
  it: [
    { id: 'it_male_m18', label: 'Male (it_male_m18)' }
  ],
  ja: [
    { id: 'jp_001', label: 'Female 1 (jp_001)' },
    { id: 'jp_003', label: 'Female 2 (jp_003)' },
    { id: 'jp_005', label: 'Female 3 (jp_005)' },
    { id: 'jp_006', label: 'Male (jp_006)' }
  ],
  ko: [
    { id: 'kr_002', label: 'Male 1 (kr_002)' },
    { id: 'kr_003', label: 'Female (kr_003)' },
    { id: 'kr_004', label: 'Male 2 (kr_004)' }
  ],
  id: [
    { id: 'id_001', label: 'Female (id_001)' }
  ],
  characters: [
    { id: 'en_us_ghostface', label: 'Ghostface (en_us_ghostface)' },
    { id: 'en_us_chewbacca', label: 'Chewbacca (en_us_chewbacca)' },
    { id: 'en_us_c3po', label: 'C3PO (en_us_c3po)' },
    { id: 'en_us_stitch', label: 'Stitch (en_us_stitch)' },
    { id: 'en_us_stormtrooper', label: 'Stormtrooper (en_us_stormtrooper)' },
    { id: 'en_us_rocket', label: 'Rocket (en_us_rocket)' },
    { id: 'en_male_narration', label: 'Narrator (en_male_narration)' },
    { id: 'en_male_funny', label: 'Funny (en_male_funny)' },
    { id: 'en_female_emotional', label: 'Peaceful / Emotional (en_female_emotional)' }
  ]
};

let currentSessionId = null;
let currentAudioUrl = null;

const statusBadge = document.getElementById('status-badge');
const authWarning = document.getElementById('auth-warning');
const ttsApp = document.getElementById('tts-app');
const openTiktokBtn = document.getElementById('open-tiktok-btn');
const recheckBtn = document.getElementById('recheck-btn');
const languageSelect = document.getElementById('language-select');
const voiceSelect = document.getElementById('voice-select');
const ttsText = document.getElementById('tts-text');
const charCount = document.getElementById('char-count');
const generateBtn = document.getElementById('generate-btn');
const feedbackMsg = document.getElementById('feedback-msg');
const audioResult = document.getElementById('audio-result');
const audioPlayer = document.getElementById('audio-player');
const downloadBtn = document.getElementById('download-btn');

function updateCharCount() {
  charCount.textContent = `${ttsText.value.length} / 300`;
}

function setLoggedInState(sessionId) {
  currentSessionId = sessionId;

  if (sessionId) {
    console.log('[TikTok TTS] Usuário logado. sessionid:', sessionId);
    statusBadge.textContent = 'Logado';
    statusBadge.className = 'badge badge-ok';
    authWarning.hidden = true;
    ttsApp.hidden = false;
  } else {
    console.log('[TikTok TTS] Usuário NÃO logado. Campos bloqueados.');
    statusBadge.textContent = 'Deslogado';
    statusBadge.className = 'badge badge-error';
    authWarning.hidden = false;
    ttsApp.hidden = true;
  }
}

async function checkSession() {
  statusBadge.textContent = 'Verificando...';
  statusBadge.className = 'badge badge-checking';

  const response = await chrome.runtime.sendMessage({ type: 'GET_SESSION' });
  if (response?.ok && response.sessionId) {
    setLoggedInState(response.sessionId);
  } else {
    setLoggedInState(null);
  }
}

function base64ToBlobUrl(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: 'audio/mpeg' });
  return URL.createObjectURL(blob);
}

async function handleGenerate() {
  const text = ttsText.value.trim();
  const speaker = voiceSelect.value;

  if (!text) {
    feedbackMsg.textContent = 'Digite algum texto antes de gerar o áudio.';
    feedbackMsg.hidden = false;
    return;
  }

  feedbackMsg.hidden = true;
  generateBtn.disabled = true;
  generateBtn.textContent = 'Gerando...';

  try {
    console.log('[TikTok TTS] Solicitando geração:', { speaker, textLength: text.length });
    const response = await chrome.runtime.sendMessage({
      type: 'GENERATE_TTS',
      payload: {
        text,
        speaker,
        sessionId: currentSessionId
      }
    });

    if (!response?.ok) {
      throw new Error(response?.error || 'Falha ao gerar áudio.');
    }

    if (currentAudioUrl) {
      URL.revokeObjectURL(currentAudioUrl);
    }

    currentAudioUrl = base64ToBlobUrl(response.base64);
    audioPlayer.src = currentAudioUrl;
    audioResult.hidden = false;
    await audioPlayer.play().catch(() => {});
  } catch (error) {
    console.error('[TikTok TTS] Erro ao gerar áudio:', error);
    feedbackMsg.textContent = error.message;
    feedbackMsg.hidden = false;
  } finally {
    generateBtn.disabled = false;
    generateBtn.textContent = 'Gerar Áudio';
  }
}

async function saveState() {
  await chrome.storage.local.set({
    savedLanguage: languageSelect.value,
    savedVoice: voiceSelect.value,
    savedText: ttsText.value
  });
}

async function restoreState() {
  const { savedLanguage = '', savedVoice = '', savedText = '' } = await chrome.storage.local.get([
    'savedLanguage',
    'savedVoice',
    'savedText'
  ]);

  if (savedLanguage && VOICES_BY_LANGUAGE[savedLanguage]) {
    languageSelect.value = savedLanguage;
    handleLanguageChange(false);

    if (savedVoice && VOICES_BY_LANGUAGE[savedLanguage].some((v) => v.id === savedVoice)) {
      voiceSelect.value = savedVoice;
    }
  }

  if (savedText) {
    ttsText.value = savedText;
    updateCharCount();
  }
}

function handleLanguageChange(shouldSave = true) {
  const lang = languageSelect.value;
  voiceSelect.innerHTML = '';

  if (!lang || !VOICES_BY_LANGUAGE[lang]) {
    const opt = document.createElement('option');
    opt.value = '';
    opt.textContent = 'Selecione um idioma primeiro...';
    voiceSelect.appendChild(opt);

    voiceSelect.disabled = true;
    ttsText.disabled = true;
    ttsText.placeholder = 'Selecione um idioma para digitar o texto...';
    generateBtn.disabled = true;
    if (shouldSave) saveState();
    return;
  }

  for (const voice of VOICES_BY_LANGUAGE[lang]) {
    const opt = document.createElement('option');
    opt.value = voice.id;
    opt.textContent = voice.label;
    voiceSelect.appendChild(opt);
  }

  voiceSelect.disabled = false;
  ttsText.disabled = false;
  ttsText.placeholder = 'Digite o texto para converter em fala...';
  generateBtn.disabled = false;
  if (shouldSave) saveState();
}

openTiktokBtn.addEventListener('click', () => {
  chrome.tabs.create({ url: 'https://www.tiktok.com/login' });
});

recheckBtn.addEventListener('click', checkSession);
languageSelect.addEventListener('change', () => handleLanguageChange(true));
voiceSelect.addEventListener('change', saveState);
ttsText.addEventListener('input', () => {
  updateCharCount();
  saveState();
});
generateBtn.addEventListener('click', handleGenerate);

downloadBtn.addEventListener('click', () => {
  if (!currentAudioUrl) return;
  const a = document.createElement('a');
  a.href = currentAudioUrl;
  a.download = `tiktok-tts-${Date.now()}.mp3`;
  a.click();
});

document.addEventListener('DOMContentLoaded', async () => {
  updateCharCount();
  await restoreState();
  await checkSession();
});
