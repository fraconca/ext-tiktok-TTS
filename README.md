![TikTok TTS Cover](./cover.jpg)

# 🎙️ TikTok TTS — Extensão para Chrome

Extensão para Google Chrome (Manifest V3) que converte texto em fala (*Text-to-Speech*) usando as vozes oficiais do TikTok diretamente no navegador — **sem precisar copiar cookies manualmente**.

---

## ✨ Recursos

- **Login automático:** detecta automaticamente o cookie `sessionid` da sua conta logada no TikTok.
- **Proteção de acesso:** se você não estiver logado no TikTok, a extensão exibe um aviso e bloqueia os campos até que o login seja feito.
- **Múltiplos idiomas com bandeiras:** 🇧🇷 Português (BR), 🇺🇸 English (US), 🇬🇧 English (UK), 🇦🇺 English (AU), 🇪🇸 Español, 🇲🇽 Español (MX), 🇫🇷 Français, 🇩🇪 Deutsch, 🇮🇹 Italiano, 🇯🇵 日本語, 🇰🇷 한국어, 🇮🇩 Bahasa Indonesia e 🎭 Personagens / Especiais.
- **Player e Download:** ouça o áudio gerado direto no pop-up e baixe em formato `.mp3` com um clique.

---

## 🚀 Como instalar (Passo a Passo)

1. **Baixe o projeto:**
   - Clique em **Code → Download ZIP** (e extraia a pasta) ou clone o repositório:
     ```bash
     git clone <URL_DO_REPOSITORIO>
     ```
2. **Abra as extensões do Chrome:**
   - Na barra de endereços, acesse `chrome://extensions/`.
3. **Ative o Modo do desenvolvedor:**
   - No canto superior direito da página, ligue a chave **Modo do desenvolvedor**.
4. **Carregue a extensão:**
   - Clique em **Carregar sem compactação** (canto superior esquerdo).
   - Selecione a pasta do projeto (`ext-tiktok-TTS`).
5. **Fixe a extensão (opcional):**
   - Clique no ícone de quebra-cabeça (🧩) na barra do Chrome e fixe a **TikTok TTS** para acesso rápido.

---

## 🎯 Como usar

1. **Faça login no TikTok:**
   - Certifique-se de estar logado em [tiktok.com](https://www.tiktok.com) no mesmo navegador.
   - Se não estiver, ao abrir a extensão aparecerá um aviso com o botão **Abrir TikTok** e **Verificar novamente**.
2. **Escolha o idioma:**
   - Assim que o status aparecer como **Logado**, selecione a bandeira/idioma desejado no campo **Idioma**.
3. **Escolha a voz e digite o texto:**
   - Ao selecionar o idioma, os campos **Voz** e **Texto** serão liberados automaticamente.
4. **Gere e baixe:**
   - Clique em **Gerar Áudio**, ouça no player e clique em **Baixar MP3** se quiser salvar o arquivo.

> [!NOTE]
> **Filtro de conteúdo da API:** A API do TikTok possui moderação automática. Se o texto contiver palavrões, termos ofensivos ou palavras que infrinjam a política de uso da plataforma, a API não irá gerar o áudio.

