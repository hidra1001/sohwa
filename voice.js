/* 무지개 놀이터 목소리: 미리 녹음한 클립(한국어 '선희' · 영어 'Ana')을 먼저 쓰고, 없으면 기기 목소리를 밝게 조절해서 읽어요 */
(function () {
  const safe = t => String(t).replace(/[.?!,]/g, '').trim().replace(/ /g, '_');
  const safeEn = t => String(t).replace(/[.?!,]/g, '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
  let list = null;
  let enList = null;
  try { fetch('audio/list.json').then(r => r.ok ? r.json() : null).then(a => { if (a) list = new Set(a); }).catch(() => {}); } catch (e) {}
  try { fetch('audio/en/list.json').then(r => r.ok ? r.json() : null).then(a => { if (a) enList = new Set(a); }).catch(() => {}); } catch (e) {}
  let cur = null;
  const mode = () => {
    try {
      const raw = localStorage.getItem('rp-voice');
      if (!raw) return 'clip';
      try { const v = JSON.parse(raw); return typeof v === 'string' ? v : 'clip'; }
      catch (e) { return raw; }
    } catch (e) { return 'clip'; }
  };
  function tts(text) {
    if (window.AndroidBridge && typeof window.AndroidBridge.speak === 'function') {
      try { window.AndroidBridge.speak(text); return; } catch (e) {}
    }
    try {
      if (!('speechSynthesis' in window)) return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'ko-KR'; u.rate = .92; u.pitch = 1.35;          // 조금 빠르고 높게: 밝고 또렷하게
      const vs = speechSynthesis.getVoices().filter(v => v.lang && v.lang.replace('_', '-').toLowerCase().startsWith('ko'));
      const pref = vs.find(v => /female|여성|sunhi|yuna|heami|google/i.test(v.name)) || vs[0];
      if (pref) u.voice = pref;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  function ttsEn(text) {
    const raw = String(text).trim();
    const say = /^[A-Z]{2,}$/.test(raw) ? raw.toLowerCase() : raw;
    try {
      if ('speechSynthesis' in window) {
        const u = new SpeechSynthesisUtterance(say);
        u.lang = 'en-US'; u.rate = 0.86; u.pitch = 1.12;
        const vs = speechSynthesis.getVoices().filter(v => v.lang && v.lang.replace('_', '-').toLowerCase().startsWith('en'));
        const pref = vs.find(v => /en-us/i.test(v.lang) && /female|samantha|zira|google|natural/i.test(v.name)) || vs.find(v => /en-us/i.test(v.lang)) || vs[0];
        if (pref) u.voice = pref;
        speechSynthesis.speak(u);
        return;
      }
    } catch (e) {}
    if (window.AndroidBridge && typeof window.AndroidBridge.speak === 'function') {
      try { window.AndroidBridge.speak(say); } catch (e) {}
    }
  }
  window.rpSpeak = function (text) {
    if (!text) return;
    try { if (cur) { cur.pause(); cur = null; } if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) {}
    if (mode() === 'tts') return tts(text);
    const name = safe(text);
    if (list && !list.has(name)) return tts(text);
    try {
      const a = new Audio('audio/' + encodeURIComponent(name) + '.mp3');
      cur = a; a.onerror = () => tts(text);
      a.play().catch(() => tts(text));
    } catch (e) { tts(text); }
  };
  window.rpSpeakEn = function (text) {
    if (!text) return;
    try { if (cur) { cur.pause(); cur = null; } if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) {}
    if (mode() === 'tts') return ttsEn(text);
    const key = safeEn(text);
    if (!key || (enList && !enList.has(key))) return ttsEn(text);
    try {
      const a = new Audio('audio/en/' + encodeURIComponent(key) + '.mp3');
      cur = a; a.onerror = () => ttsEn(text);
      a.play().catch(() => ttsEn(text));
    } catch (e) { ttsEn(text); }
  };
  window.rpStopSpeak = function () {
    if (window.AndroidBridge && typeof window.AndroidBridge.stopSpeak === 'function') {
      try { window.AndroidBridge.stopSpeak(); } catch (e) {}
    }
    try { if (cur) { cur.pause(); cur = null; } speechSynthesis.cancel(); } catch (e) {}
  };
  if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => {};
})();
