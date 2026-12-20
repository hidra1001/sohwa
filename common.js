/* 소화 놀이터 공통 유틸리티 (window.RP): 오디오, 진동, 색종이, 음성, 콤보·아바타, 난이도, 결과·연속 만점 제안 */
(function () {
  const $ = id => document.getElementById(id);
  const rnd = n => Math.floor(Math.random() * n);
  const rng = (a, b) => a + rnd(b - a + 1);
  const pick = a => a[rnd(a.length)];
  const shuffle = a => a.slice().sort(() => Math.random() - .5);
  const pad = n => String(n).padStart(2, '0');
  const dayKey = (d = new Date()) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const hasJong = s => {
    if (!s) return false;
    const c = s.codePointAt(s.length - 1) - 0xAC00;
    return c >= 0 && c < 11172 && c % 28 > 0;
  };
  const josa = (w, a, b) => w + (hasJong(w) ? a : b);
  const PRAISE = ['참 잘했어요!', '딩동댕!', '와, 대단해!', '정답이에요!', '최고예요!', '멋져요!'];
  const REDUCED = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── 오디오 & 진동 ── */
  let ac = null;
  function wakeAudio() {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
    } catch (e) {}
  }
  function tone(freq, t0 = 0, dur = .18, type = 'sine', vol = .18) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.value = freq;
      g.gain.setValueAtTime(vol, ac.currentTime + t0);
      g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + t0 + dur);
      o.connect(g).connect(ac.destination);
      o.start(ac.currentTime + t0);
      o.stop(ac.currentTime + t0 + dur);
    } catch (e) {}
  }
  const sndGood = () => { tone(523, 0, .15); tone(659, .12, .15); tone(784, .24, .3); };
  const sndBad = () => { tone(220, 0, .25, 'triangle', .12); };
  const sndTap = () => { tone(880, 0, .08, 'sine', .1); };
  const sndPop = () => { tone(1046, 0, .08, 'square', .06); };
  const sndSplash = () => { tone(330, 0, .18, 'sawtooth', .07); tone(196, .12, .3, 'triangle', .1); };
  const sndWin = () => { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * .13, .25)); };
  const sndCombo = combo => {
    const scale = [523, 587, 659, 698, 784, 880, 988, 1047, 1175];
    const base = scale[Math.min(scale.length - 1, Math.max(0, combo - 1))];
    tone(base, 0, .13, 'sine', .16);
    tone(base * 1.25, .09, .16, 'sine', .16);
    tone(base * 1.5, .18, .28, 'triangle', .13);
  };
  const sndNote = (freq, dur = .55) => {
    tone(freq, 0, dur, 'sine', .24);
    tone(freq * 2, 0, dur * .55, 'triangle', .09);
  };
  const vibrate = pat => { try { if (navigator.vibrate) navigator.vibrate(pat); } catch (e) {} };

  /* ── 음성 ── */
  function speak(text) {
    if (!text) return;
    if (window.rpSpeak) return window.rpSpeak(text);
    try {
      if (!('speechSynthesis' in window)) return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'ko-KR'; u.rate = .88; u.pitch = 1.2;
      const v = speechSynthesis.getVoices().find(x => x.lang && x.lang.replace('_', '-').toLowerCase().startsWith('ko'));
      if (v) u.voice = v;
      speechSynthesis.speak(u);
    } catch (e) {}
  }

  function speakEn(text) {
    if (!text) return;
    if (window.rpSpeakEn) return window.rpSpeakEn(text);
    try {
      if (!('speechSynthesis' in window)) return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text));
      u.lang = 'en-US'; u.rate = 0.86; u.pitch = 1.12;
      const v = speechSynthesis.getVoices().find(x => x.lang && x.lang.replace('_', '-').toLowerCase().startsWith('en'));
      if (v) u.voice = v;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  let cv = null, cx = null, bits = [], raf = null;
  function ensureCanvas() {
    if (!cv) {
      cv = $('confetti');
      if (!cv) { cv = document.createElement('canvas'); cv.id = 'confetti'; document.body.prepend(cv); }
      cx = cv.getContext('2d');
      const resize = () => { cv.width = innerWidth; cv.height = innerHeight; };
      addEventListener('resize', resize);
      resize();
    }
    return cv;
  }
  function confetti(n = 40, xRatio = 0.5, yRatio = 0.45) {
    if (REDUCED()) return;
    ensureCanvas();
    const colors = ['#FF6B6B', '#FFB347', '#FFE66D', '#7ED957', '#5DADE2', '#B57EDC', '#FF5FA2'];
    const sx = cv.width * xRatio, sy = cv.height * yRatio;
    for (let i = 0; i < n; i++) {
      bits.push({
        x: sx + (Math.random() - .5) * (n > 50 ? 220 : 80),
        y: sy + (Math.random() - .5) * 40,
        vx: (Math.random() - .5) * (n > 50 ? 15 : 11),
        vy: -Math.random() * (n > 50 ? 14 : 10) - 3,
        r: 4 + Math.random() * 6,
        c: colors[i % colors.length],
        a: Math.random() * 6,
        s: (Math.random() - .5) * .3
      });
    }
    if (!raf) loop();
  }
  function loop() {
    cx.clearRect(0, 0, cv.width, cv.height);
    bits = bits.filter(b => b.y < cv.height + 24);
    for (const b of bits) {
      b.vy += .35; b.x += b.vx; b.y += b.vy; b.a += b.s; b.vx *= .99;
      cx.save(); cx.translate(b.x, b.y); cx.rotate(b.a); cx.fillStyle = b.c;
      cx.fillRect(-b.r, -b.r / 2, b.r * 2, b.r); cx.restore();
    }
    raf = bits.length ? requestAnimationFrame(loop) : (cx.clearRect(0, 0, cv.width, cv.height), null);
  }

  /* ── 설정 / 난이도 헬퍼 ── */
  const loadJSON = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
  const saveJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  function getParamN() {
    const n = +new URLSearchParams(location.search).get('n');
    if (n === 5 || n === 10) return n;
    const saved = +loadJSON('rp-count', 10);
    return saved === 5 ? 5 : 10;
  }
  const DIFF_LABELS = { '-1': '🌱 쉬움', '0': '⭐ 보통', '1': '🔥 도전' };
  const normDiff = d => { const n = +d || 0; return n < 0 ? -1 : n > 0 ? 1 : 0; };
  const diffLabel = d => DIFF_LABELS[String(normDiff(d))] || '⭐ 보통';
  const diffKey = (gameKey, mode) => 'rp-diff:' + gameKey + ':' + mode;
  function loadDiff(gameKey, mode) {
    const urlD = new URLSearchParams(location.search).get('diff');
    try {
      const v = localStorage.getItem(diffKey(gameKey, mode));
      if (v !== null && v !== '') return normDiff(v);
    } catch (e) {}
    if (urlD !== null && urlD !== '') return normDiff(urlD);
    return 0;
  }
  function saveDiff(gameKey, mode, diff) {
    const d = normDiff(diff);
    try { localStorage.setItem(diffKey(gameKey, mode), String(d)); } catch (e) {}
    return d;
  }

  /* ── 내 친구 아바타 & 콤보 배지 ── */
  let buddyEl = null, comboEl = null, comboCount = 0;
  function getAvatar() {
    try { return (loadJSON('rp-profile', {}) || {}).avatar || ''; } catch (e) { return ''; }
  }
  function initBuddy() {
    const bar = document.querySelector('#game .topbar');
    if (!bar) return;
    const av = getAvatar();
    if (!buddyEl) {
      buddyEl = document.createElement('span');
      buddyEl.className = 'buddy-pill';
      buddyEl.id = 'buddy-pill';
      comboEl = document.createElement('span');
      comboEl.className = 'combo-pill';
      comboEl.id = 'combo-pill';
      comboEl.hidden = true;
      const quit = bar.querySelector('#quit');
      if (quit) {
        bar.insertBefore(comboEl, quit);
        bar.insertBefore(buddyEl, comboEl);
      } else {
        bar.appendChild(buddyEl);
        bar.appendChild(comboEl);
      }
    }
    buddyEl.innerHTML = av ? (window.rpGlyph ? window.rpGlyph(av) : av) : '🥚';
    comboCount = 0;
    comboEl.hidden = true;
  }
  function onHit(customCombo) {
    comboCount = customCombo != null ? customCombo : comboCount + 1;
    if (buddyEl) {
      buddyEl.classList.remove('cheer', 'sad');
      void buddyEl.offsetWidth;
      buddyEl.classList.add('cheer');
    }
    if (comboEl) {
      if (comboCount >= 2) {
        comboEl.textContent = `🔥 ${comboCount}연속!`;
        comboEl.hidden = false;
        comboEl.style.animation = 'none'; void comboEl.offsetWidth; comboEl.style.animation = '';
      } else {
        comboEl.hidden = true;
      }
    }
    return comboCount;
  }
  function onMiss() {
    comboCount = 0;
    if (buddyEl) {
      buddyEl.classList.remove('cheer', 'sad');
      void buddyEl.offsetWidth;
      buddyEl.classList.add('sad');
    }
    if (comboEl) comboEl.hidden = true;
    vibrate(60);
  }
  function getCombo() { return comboCount; }

  /* ── 결과 판정 & 미션 기록 & 자동 난이도 상향 제안 ── */
  function gradeResult(score, total) {
    const ratio = total > 0 ? score / total : 0;
    if (score >= total && total > 0) return 'perfect';
    if (ratio >= 0.7) return 'great';
    return 'good';
  }
  function reportMission(opts) {
    const { gameKey, level = 'easy', mode, score, total = 10, diff = 0, onRaiseDiff } = opts || {};
    const missionId = gameKey + ':' + level + ':' + mode;
    const normScore = total > 0 ? Math.max(0, Math.min(10, Math.round(score * 10 / total))) : 0;
    try {
      const all = loadJSON('rp-results', {});
      const day = dayKey();
      all[day] = all[day] || {};
      all[day][missionId] = Math.max(all[day][missionId] || 0, normScore);
      saveJSON('rp-results', all);

      const lg = loadJSON('rp-log', []);
      const t = Math.max(Date.now(), (lg.length ? (lg[lg.length - 1].t || 0) : 0) + 1);
      lg.push({ t, id: missionId, score: normScore });
      if (lg.length > 500) lg.splice(0, lg.length - 500);
      saveJSON('rp-log', lg);
    } catch (e) {}

    // 연속 만점 추적 (자동 난이도 제안)
    const oldSug = $('diff-suggest'); if (oldSug) oldSug.remove();
    try {
      const streaks = loadJSON('rp-perfect-streak', {});
      const sk = gameKey + ':' + mode;
      const isPerfect = total > 0 && score >= total;
      streaks[sk] = isPerfect ? (streaks[sk] || 0) + 1 : 0;
      saveJSON('rp-perfect-streak', streaks);

      const curDiff = loadDiff(gameKey, mode);
      const effDiff = normDiff(typeof diff === 'number' ? diff : curDiff);
      if (streaks[sk] >= 2 && effDiff < 1) {
        const resCard = $('result');
        const actions = resCard && resCard.querySelector('.actions');
        if (resCard && actions) {
          const nextDiff = Math.min(1, effDiff + 1);
          const lbl = diffLabel(nextDiff);
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.id = 'diff-suggest';
          btn.className = 'diff-suggest';
          btn.textContent = `🎉 ${streaks[sk]}번 연속 만점! '${lbl}' 단계로 올려 볼까요? ⬆️`;
          btn.addEventListener('click', () => {
            if (btn.classList.contains('done')) return;
            saveDiff(gameKey, mode, nextDiff);
            streaks[sk] = 0; saveJSON('rp-perfect-streak', streaks);
            btn.classList.add('done');
            btn.textContent = `좋아요! 다음부터 '${lbl}' 단계로 시작해요 ✔`;
            sndGood();
            if (typeof onRaiseDiff === 'function') onRaiseDiff(nextDiff);
          });
          resCard.insertBefore(btn, actions);
        }
      }
    } catch (e) {}

    const hub = $('to-hub'), homeBtn = $('home-btn');
    if (hub) hub.hidden = true;
    if (homeBtn) homeBtn.hidden = false;
    const av = getAvatar();
    const em = $('result-emoji');
    if (av && em) em.innerHTML = window.rpGlyph ? window.rpGlyph(av) : av;
    if (window.rpFit) window.rpFit();
  }

  /* ── 서비스 워커 등록 (공통) ── */
  if ('serviceWorker' in navigator && !window.__rp_sw_init && location.hostname !== 'appassets.androidplatform.net') {
    window.__rp_sw_init = 1;
    addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' })
        .then(reg => { reg.update().catch(() => {}); })
        .catch(() => {});
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!window.__rp_reloaded) { window.__rp_reloaded = 1; location.reload(); }
      });
    });
  }

  window.RP = {
    $, rnd, rng, pick, shuffle, pad, dayKey, hasJong, josa, PRAISE, REDUCED,
    wakeAudio, tone, sndGood, sndBad, sndTap, sndPop, sndSplash, sndWin, sndCombo, sndNote, vibrate,
    speak, speakEn, confetti, loadJSON, saveJSON, getParamN,
    diffKey, loadDiff, saveDiff, diffLabel, getAvatar,
    initBuddy, onHit, onMiss, getCombo,
    gradeResult, reportMission,
  };
})();
