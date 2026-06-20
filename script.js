/**
 * LinguaFlow — script.js
 * AI-powered Language Translation Tool
 * Uses MyMemory Free Translation API (no API key required)
 * Developer: CodeAlpha AI Intern
 */

/* ==============================================
   1. DOM REFERENCES
   ============================================== */
const sourceText     = document.getElementById('sourceText');
const sourceLang     = document.getElementById('sourceLang');
const targetLang     = document.getElementById('targetLang');
const swapBtn        = document.getElementById('swapBtn');
const translateBtn   = document.getElementById('translateBtn');
const clearBtn       = document.getElementById('clearBtn');
const copyBtn        = document.getElementById('copyBtn');
const ttsBtn         = document.getElementById('ttsBtn');
const translatedText = document.getElementById('translatedText');
const charCount      = document.getElementById('charCount');
const detectedBadge  = document.getElementById('detectedBadge');
const skeletonWrap   = document.getElementById('skeletonWrap');
const toast          = document.getElementById('toast');
const btnText        = translateBtn.querySelector('.btn-text');
const btnLoader      = translateBtn.querySelector('.btn-loader');

/* ==============================================
   2. STATE
   ============================================== */
let isTranslating   = false;   // Prevent duplicate requests
let isSpeaking      = false;   // Track TTS state
let toastTimer      = null;    // Debounce toast hide
let lastTranslation = '';      // Store result for copy/TTS

/* ==============================================
   3. CHARACTER COUNTER
   ============================================== */
/**
 * Updates the character counter below the source textarea.
 * Adds colour classes as the user approaches the limit.
 */
function updateCharCount() {
  const len = sourceText.value.length;
  charCount.textContent = len;

  // Remove previous colour states
  charCount.parentElement.classList.remove('warn', 'danger');

  if (len >= 4500) {
    charCount.parentElement.classList.add('danger');
  } else if (len >= 3500) {
    charCount.parentElement.classList.add('warn');
  }
}

sourceText.addEventListener('input', updateCharCount);

/* ==============================================
   4. SWAP LANGUAGES
   ============================================== */
/**
 * Swaps the source and target language selects.
 * If source is "auto-detect," skips the swap and notifies the user.
 */
swapBtn.addEventListener('click', () => {
  if (sourceLang.value === 'auto') {
    showToast('Set a source language first to swap.', 'info');
    return;
  }

  // Swap select values
  const temp        = sourceLang.value;
  sourceLang.value  = targetLang.value;
  targetLang.value  = temp;

  // Move the translated text back to the source field
  if (lastTranslation) {
    sourceText.value = lastTranslation;
    updateCharCount();
    clearOutput();
  }
});

/* ==============================================
   5. CLEAR
   ============================================== */
clearBtn.addEventListener('click', () => {
  sourceText.value = '';
  updateCharCount();
  clearOutput();
  sourceText.focus();
});

/** Resets the translated output panel to its placeholder state. */
function clearOutput() {
  lastTranslation         = '';
  translatedText.innerHTML = '<span class="placeholder-hint">Translation will appear here…</span>';
  detectedBadge.textContent = '';
  copyBtn.disabled         = true;
  ttsBtn.disabled          = true;
  stopSpeaking();
}

/* ==============================================
   6. TRANSLATE — MyMemory API
   ============================================== */
translateBtn.addEventListener('click', handleTranslate);

// Also translate on Ctrl + Enter
sourceText.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    handleTranslate();
  }
});

/**
 * Main translation handler.
 * Validates input, then calls the MyMemory API.
 */
async function handleTranslate() {
  const text = sourceText.value.trim();

  // ---- Validation ----
  if (!text) {
    showToast('Please enter some text to translate.', 'error');
    sourceText.focus();
    return;
  }
  if (text.length > 5000) {
    showToast('Text exceeds the 5000-character limit.', 'error');
    return;
  }
  if (sourceLang.value !== 'auto' && sourceLang.value === targetLang.value) {
    showToast('Source and target languages are the same.', 'info');
    return;
  }
  if (isTranslating) return;

  setLoadingState(true);

  try {
    const result = await fetchTranslation(text, sourceLang.value, targetLang.value);
    displayTranslation(result);
  } catch (err) {
    console.error('Translation error:', err);
    showToast('Translation failed. Check your connection and try again.', 'error');
    setLoadingState(false);
  }
}

/**
 * Calls the MyMemory API.
 * @param {string} text       - Source text
 * @param {string} fromLang   - Source language code (or 'auto')
 * @param {string} toLang     - Target language code
 * @returns {Promise<Object>} - API response data
 */
async function fetchTranslation(text, fromLang, toLang) {
  // MyMemory uses langpair format: 'en|fr'
  // For auto-detect, use an empty source or 'autodetect'
  const langPair = (fromLang === 'auto')
    ? `autodetect|${toLang}`
    : `${fromLang}|${toLang}`;

  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${langPair}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  const data = await response.json();

  // MyMemory returns responseStatus 200 for success
  if (data.responseStatus !== 200) {
    throw new Error(data.responseMessage || 'API error');
  }

  return data;
}

/**
 * Renders the translated text and metadata into the UI.
 * @param {Object} data - Raw API response
 */
function displayTranslation(data) {
  const translated = data.responseData.translatedText;
  const match      = data.responseData.match; // Translation quality 0-1

  // Handle potential HTML entities from API
  const decoded = decodeHtmlEntities(translated);

  lastTranslation              = decoded;
  translatedText.textContent   = decoded;
  copyBtn.disabled             = false;
  ttsBtn.disabled              = false;

  // Show detected language if auto was selected
  if (sourceLang.value === 'auto' && data.responseData.detectedLanguage) {
    const detected = data.responseData.detectedLanguage;
    const langName = getLanguageName(detected.code);
    detectedBadge.innerHTML =
      `<i class="ri-radar-line"></i> Detected: <strong>${langName || detected.code}</strong>`;
  } else {
    detectedBadge.textContent = '';
  }

  setLoadingState(false);
  showToast('Translation complete ✓', 'success');
}

/* ==============================================
   7. LOADING STATE
   ============================================== */
/**
 * Toggles the loading skeleton and button state.
 * @param {boolean} loading
 */
function setLoadingState(loading) {
  isTranslating = loading;

  // Button swap: text ↔ loader
  btnText.hidden   = loading;
  btnLoader.hidden = !loading;
  translateBtn.disabled = loading;

  // Skeleton in output panel
  skeletonWrap.hidden = !loading;

  if (loading) {
    // Hide translated content while loading
    translatedText.style.visibility = 'hidden';
    stopSpeaking();
  } else {
    translatedText.style.visibility = 'visible';
    skeletonWrap.hidden = true;
  }
}

/* ==============================================
   8. COPY TO CLIPBOARD
   ============================================== */
copyBtn.addEventListener('click', async () => {
  if (!lastTranslation) return;

  try {
    await navigator.clipboard.writeText(lastTranslation);
    showToast('Copied to clipboard ✓', 'success');

    // Brief visual confirmation on button
    copyBtn.innerHTML = '<i class="ri-check-line"></i><span>Copied!</span>';
    setTimeout(() => {
      copyBtn.innerHTML = '<i class="ri-file-copy-line"></i><span>Copy</span>';
    }, 2000);
  } catch {
    // Fallback for older browsers
    const el = document.createElement('textarea');
    el.value = lastTranslation;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    showToast('Copied to clipboard ✓', 'success');
  }
});

/* ==============================================
   9. TEXT-TO-SPEECH
   ============================================== */
ttsBtn.addEventListener('click', () => {
  if (!lastTranslation) return;

  if (isSpeaking) {
    // Toggle: stop if already speaking
    stopSpeaking();
    return;
  }

  speak(lastTranslation, targetLang.value);
});

/**
 * Uses the Web Speech API to speak text aloud.
 * @param {string} text     - Text to speak
 * @param {string} langCode - BCP-47 language code
 */
function speak(text, langCode) {
  if (!('speechSynthesis' in window)) {
    showToast('Text-to-speech is not supported in your browser.', 'error');
    return;
  }

  // Cancel any ongoing speech first
  window.speechSynthesis.cancel();

  const utterance      = new SpeechSynthesisUtterance(text);
  utterance.lang       = langCode;        // e.g. 'fr', 'ja'
  utterance.rate       = 0.9;             // Slightly slower = clearer
  utterance.pitch      = 1.0;
  utterance.volume     = 1.0;

  // Visual speaking state
  utterance.onstart = () => {
    isSpeaking = true;
    ttsBtn.classList.add('speaking');
    ttsBtn.innerHTML = '<i class="ri-stop-circle-line"></i><span>Stop</span>';
  };

  utterance.onend = utterance.onerror = () => {
    stopSpeaking();
  };

  window.speechSynthesis.speak(utterance);
}

/** Stops TTS and resets the button. */
function stopSpeaking() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  isSpeaking = false;
  ttsBtn.classList.remove('speaking');
  ttsBtn.innerHTML = '<i class="ri-volume-up-line"></i><span>Listen</span>';
}

/* ==============================================
   10. TOAST NOTIFICATIONS
   ============================================== */
/**
 * Shows a temporary toast message.
 * @param {string} message         - Message text
 * @param {'success'|'error'|'info'} type - Visual style
 */
function showToast(message, type = 'info') {
  toast.textContent = message;
  toast.className   = `toast show ${type}`;

  // Clear any existing hide timer
  if (toastTimer) clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

/* ==============================================
   11. UTILITY HELPERS
   ============================================== */

/**
 * Decodes HTML entities sometimes returned by the API.
 * e.g. "&amp;" → "&", "&lt;" → "<"
 */
function decodeHtmlEntities(str) {
  const el = document.createElement('textarea');
  el.innerHTML = str;
  return el.value;
}

/**
 * Returns the display name for a BCP-47 language code.
 * @param {string} code - e.g. 'en', 'fr-FR'
 * @returns {string}
 */
function getLanguageName(code) {
  try {
    // Normalise MyMemory codes like 'EN-US' → 'en-US'
    const normalised = code.toLowerCase().replace('_', '-');
    return new Intl.DisplayNames(['en'], { type: 'language' }).of(normalised);
  } catch {
    return code;
  }
}

/* ==============================================
   12. INITIALISE
   ============================================== */
/** Set initial state on page load. */
function init() {
  updateCharCount();
  copyBtn.disabled = true;
  ttsBtn.disabled  = true;
}

init();