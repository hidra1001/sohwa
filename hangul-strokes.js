/* 무지개 놀이터 — 한글 필순(획순) 따라쓰기 엔진 (300×300 논리 좌표) */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.HangulStrokes = factory();
  }
})(typeof window !== 'undefined' ? window : this, function () {
  'use strict';

  const CHO = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
  const JUNG = ['ㅏ','ㅐ','ㅑ','ㅒ','ㅓ','ㅔ','ㅕ','ㅖ','ㅗ','ㅘ','ㅙ','ㅚ','ㅛ','ㅜ','ㅝ','ㅞ','ㅟ','ㅠ','ㅡ','ㅢ','ㅣ'];
  const JONG = ['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];

  const VERT_VOWELS = new Set(['ㅏ','ㅐ','ㅑ','ㅒ','ㅓ','ㅔ','ㅕ','ㅖ','ㅣ']);
  const HORIZ_VOWELS = new Set(['ㅗ','ㅛ','ㅜ','ㅠ','ㅡ']);
  const MIXED_VOWELS = new Set(['ㅘ','ㅙ','ㅚ','ㅝ','ㅞ','ㅟ','ㅢ']);
  const DOUBLE_CHO = new Set(['ㄲ','ㄸ','ㅃ','ㅆ','ㅉ']);
  const WIDE_VOWELS = new Set(['ㅐ','ㅒ','ㅔ','ㅖ']);

  const COMPOUND_VOWELS = {
    'ㅘ': ['ㅗ', 'ㅏ'],
    'ㅙ': ['ㅗ', 'ㅐ'],
    'ㅚ': ['ㅗ', 'ㅣ'],
    'ㅝ': ['ㅜ', 'ㅓ'],
    'ㅞ': ['ㅜ', 'ㅔ'],
    'ㅟ': ['ㅜ', 'ㅣ'],
    'ㅢ': ['ㅡ', 'ㅣ'],
  };

  const COMPOUND_JONG = {
    'ㄳ': ['ㄱ', 'ㅅ'],
    'ㄵ': ['ㄴ', 'ㅈ'],
    'ㄶ': ['ㄴ', 'ㅎ'],
    'ㄺ': ['ㄹ', 'ㄱ'],
    'ㄻ': ['ㄹ', 'ㅁ'],
    'ㄼ': ['ㄹ', 'ㅂ'],
    'ㄽ': ['ㄹ', 'ㅅ'],
    'ㄾ': ['ㄹ', 'ㅌ'],
    'ㄿ': ['ㄹ', 'ㅍ'],
    'ㅀ': ['ㄹ', 'ㅎ'],
    'ㅄ': ['ㅂ', 'ㅅ'],
  };

  function circlePts(cx, cy, rx, ry, steps) {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      // 시작점: 위쪽(12시), 반시계 방향 회전
      const a = -Math.PI / 2 - (Math.PI * 2 * i) / steps;
      pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
    }
    return pts;
  }

  function mapStroke(stroke, box) {
    return {
      pts: stroke.pts.map(([x, y]) => [box.x + x * box.w, box.y + y * box.h]),
      closed: !!stroke.closed,
    };
  }

  function mk(pts, closed) {
    return closed ? { pts, closed: true } : { pts };
  }

  function doubleCons(base) {
    const leftBox = { x: 0.00, y: 0.00, w: 0.46, h: 1.00 };
    const rightBox = { x: 0.54, y: 0.00, w: 0.46, h: 1.00 };
    return base.map(s => mapStroke(s, leftBox)).concat(base.map(s => mapStroke(s, rightBox)));
  }

  const BASE_CONS = {
    'ㄱ': [mk([[0.12, 0.14], [0.88, 0.14], [0.88, 0.88]])],
    'ㄴ': [mk([[0.14, 0.12], [0.14, 0.86], [0.90, 0.86]])],
    'ㄷ': [
      mk([[0.14, 0.14], [0.88, 0.14]]),
      mk([[0.14, 0.14], [0.14, 0.86], [0.90, 0.86]]),
    ],
    'ㄹ': [
      mk([[0.12, 0.12], [0.88, 0.12], [0.88, 0.50]]),
      mk([[0.14, 0.50], [0.88, 0.50]]),
      mk([[0.14, 0.50], [0.14, 0.88], [0.90, 0.88]]),
    ],
    'ㅁ': [
      mk([[0.14, 0.14], [0.14, 0.86]]),
      mk([[0.14, 0.14], [0.86, 0.14], [0.86, 0.86]]),
      mk([[0.14, 0.86], [0.86, 0.86]]),
    ],
    'ㅂ': [
      mk([[0.14, 0.10], [0.14, 0.88]]),
      mk([[0.86, 0.10], [0.86, 0.88]]),
      mk([[0.14, 0.50], [0.86, 0.50]]),
      mk([[0.14, 0.88], [0.86, 0.88]]),
    ],
    'ㅅ': [
      mk([[0.52, 0.10], [0.46, 0.44], [0.30, 0.70], [0.10, 0.90]]),
      mk([[0.48, 0.42], [0.68, 0.68], [0.90, 0.90]]),
    ],
    'ㅇ': [mk(circlePts(0.50, 0.50, 0.38, 0.38, 16), true)],
    'ㅈ': [
      mk([[0.12, 0.14], [0.86, 0.14], [0.50, 0.50], [0.12, 0.90]]),
      mk([[0.50, 0.50], [0.88, 0.90]]),
    ],
    'ㅊ': [
      mk([[0.36, 0.08], [0.64, 0.08]]),
      mk([[0.12, 0.28], [0.86, 0.28], [0.50, 0.60], [0.12, 0.92]]),
      mk([[0.50, 0.60], [0.88, 0.92]]),
    ],
    'ㅋ': [
      mk([[0.12, 0.14], [0.88, 0.14], [0.88, 0.88]]),
      mk([[0.14, 0.52], [0.86, 0.52]]),
    ],
    'ㅌ': [
      mk([[0.14, 0.14], [0.88, 0.14]]),
      mk([[0.14, 0.50], [0.84, 0.50]]),
      mk([[0.14, 0.14], [0.14, 0.86], [0.90, 0.86]]),
    ],
    'ㅍ': [
      mk([[0.12, 0.14], [0.88, 0.14]]),
      mk([[0.32, 0.14], [0.32, 0.86]]),
      mk([[0.68, 0.14], [0.68, 0.86]]),
      mk([[0.12, 0.86], [0.88, 0.86]]),
    ],
    'ㅎ': [
      mk([[0.36, 0.08], [0.64, 0.08]]),
      mk([[0.10, 0.28], [0.90, 0.28]]),
      mk(circlePts(0.50, 0.66, 0.30, 0.26, 16), true),
    ],
  };

  const CONS = Object.assign({}, BASE_CONS, {
    'ㄲ': doubleCons(BASE_CONS['ㄱ']),
    'ㄸ': doubleCons(BASE_CONS['ㄷ']),
    'ㅃ': doubleCons(BASE_CONS['ㅂ']),
    'ㅆ': doubleCons(BASE_CONS['ㅅ']),
    'ㅉ': doubleCons(BASE_CONS['ㅈ']),
  });

  const VOWELS = {
    'ㅏ': [
      mk([[0.36, 0.08], [0.36, 0.92]]),
      mk([[0.36, 0.50], [0.88, 0.50]]),
    ],
    'ㅐ': [
      mk([[0.24, 0.08], [0.24, 0.92]]),
      mk([[0.24, 0.50], [0.76, 0.50]]),
      mk([[0.76, 0.08], [0.76, 0.92]]),
    ],
    'ㅑ': [
      mk([[0.36, 0.08], [0.36, 0.92]]),
      mk([[0.36, 0.36], [0.88, 0.36]]),
      mk([[0.36, 0.64], [0.88, 0.64]]),
    ],
    'ㅒ': [
      mk([[0.24, 0.08], [0.24, 0.92]]),
      mk([[0.24, 0.36], [0.76, 0.36]]),
      mk([[0.24, 0.64], [0.76, 0.64]]),
      mk([[0.76, 0.08], [0.76, 0.92]]),
    ],
    'ㅓ': [
      mk([[0.12, 0.50], [0.64, 0.50]]),
      mk([[0.64, 0.08], [0.64, 0.92]]),
    ],
    'ㅔ': [
      mk([[0.08, 0.50], [0.48, 0.50]]),
      mk([[0.48, 0.08], [0.48, 0.92]]),
      mk([[0.82, 0.08], [0.82, 0.92]]),
    ],
    'ㅕ': [
      mk([[0.10, 0.36], [0.66, 0.36]]),
      mk([[0.10, 0.64], [0.66, 0.64]]),
      mk([[0.66, 0.08], [0.66, 0.92]]),
    ],
    'ㅖ': [
      mk([[0.08, 0.36], [0.48, 0.36]]),
      mk([[0.08, 0.64], [0.48, 0.64]]),
      mk([[0.48, 0.08], [0.48, 0.92]]),
      mk([[0.82, 0.08], [0.82, 0.92]]),
    ],
    'ㅗ': [
      mk([[0.50, 0.14], [0.50, 0.74]]),
      mk([[0.08, 0.74], [0.92, 0.74]]),
    ],
    'ㅛ': [
      mk([[0.35, 0.14], [0.35, 0.74]]),
      mk([[0.65, 0.14], [0.65, 0.74]]),
      mk([[0.08, 0.74], [0.92, 0.74]]),
    ],
    'ㅜ': [
      mk([[0.08, 0.26], [0.92, 0.26]]),
      mk([[0.50, 0.26], [0.50, 0.86]]),
    ],
    'ㅠ': [
      mk([[0.08, 0.26], [0.92, 0.26]]),
      mk([[0.35, 0.26], [0.35, 0.86]]),
      mk([[0.65, 0.26], [0.65, 0.86]]),
    ],
    'ㅡ': [
      mk([[0.08, 0.50], [0.92, 0.50]]),
    ],
    'ㅣ': [
      mk([[0.50, 0.08], [0.50, 0.92]]),
    ],
  };

  const JAMO = Object.assign({}, CONS, VOWELS);

  function polylineLength(pts) {
    let total = 0;
    for (let i = 1; i < pts.length; i++) {
      total += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    }
    return total;
  }

  function resampleStroke(rawPairs, closed, part) {
    const rawPts = rawPairs.map(([x, y]) => ({ x, y }));
    const len = polylineLength(rawPts);
    const count = Math.max(8, Math.ceil(len / 6));
    const pts = [];
    if (len < 1e-6) {
      for (let i = 0; i <= count; i++) pts.push({ x: rawPts[0].x, y: rawPts[0].y });
      return { rawPts, pts, len: 0, closed: !!closed, part };
    }

    const cum = [0];
    for (let i = 1; i < rawPts.length; i++) {
      cum.push(cum[i - 1] + Math.hypot(rawPts[i].x - rawPts[i - 1].x, rawPts[i].y - rawPts[i - 1].y));
    }

    let seg = 0;
    for (let i = 0; i <= count; i++) {
      if (i === 0) {
        pts.push({ x: rawPts[0].x, y: rawPts[0].y });
        continue;
      }
      if (i === count) {
        const last = rawPts[rawPts.length - 1];
        pts.push({ x: last.x, y: last.y });
        continue;
      }
      const target = (len * i) / count;
      while (seg < cum.length - 2 && cum[seg + 1] < target) seg++;
      const segStart = cum[seg];
      const segLen = cum[seg + 1] - segStart;
      const t = segLen > 1e-6 ? (target - segStart) / segLen : 0;
      const a = rawPts[seg], b = rawPts[seg + 1];
      pts.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
    }

    return { rawPts, pts, len, closed: !!closed, part };
  }

  function pushTemplate(out, tmpl, box, part) {
    if (!tmpl) return;
    for (const s of tmpl) {
      const mapped = s.pts.map(([x, y]) => [box.x + x * box.w, box.y + y * box.h]);
      out.push(resampleStroke(mapped, s.closed, part));
    }
  }

  function pushJong(out, jongCh, box) {
    if (COMPOUND_JONG[jongCh]) {
      const [j1, j2] = COMPOUND_JONG[jongCh];
      const gap = 8;
      const halfW = (box.w - gap) / 2;
      pushTemplate(out, CONS[j1], { x: box.x, y: box.y, w: halfW, h: box.h }, 'jong');
      pushTemplate(out, CONS[j2], { x: box.x + halfW + gap, y: box.y, w: halfW, h: box.h }, 'jong');
    } else {
      pushTemplate(out, CONS[jongCh], box, 'jong');
    }
  }

  function getStrokes(ch) {
    const strokes = [];

    // 1) 단일 자음/모음
    if (JAMO[ch]) {
      pushTemplate(strokes, JAMO[ch], { x: 55, y: 48, w: 190, h: 204 }, 'single');
      return { ch, strokes, strokeWidth: 24, badgeRadius: 15, isComplex: false };
    }
    if (COMPOUND_VOWELS[ch]) {
      const [v1, v2] = COMPOUND_VOWELS[ch];
      pushTemplate(strokes, VOWELS[v1], { x: 38, y: 120, w: 146, h: 120 }, 'single');
      pushTemplate(strokes, VOWELS[v2], { x: 186, y: 44, w: 80, h: 212 }, 'single');
      return { ch, strokes, strokeWidth: 20, badgeRadius: 14, isComplex: false };
    }

    // 2) 완성형 한글 음절 (0xAC00..0xD7A3)
    const code = ch && ch.codePointAt(0);
    if (code >= 0xAC00 && code <= 0xD7A3) {
      const idx = code - 0xAC00;
      const choIdx = Math.floor(idx / 588);
      const jungIdx = Math.floor((idx % 588) / 28);
      const jongIdx = idx % 28;
      const choCh = CHO[choIdx];
      const jungCh = JUNG[jungIdx];
      const jongCh = JONG[jongIdx];
      const isDouble = DOUBLE_CHO.has(choCh);
      const isWideV = WIDE_VOWELS.has(jungCh);

      if (jongIdx === 0) {
        if (VERT_VOWELS.has(jungCh)) {
          const choBox = isDouble
            ? { x: 28, y: 54, w: 130, h: 174 }
            : isWideV
              ? { x: 30, y: 54, w: 108, h: 174 }
              : { x: 34, y: 54, w: 118, h: 178 };
          const jungBox = isDouble
            ? { x: 170, y: 36, w: 100, h: 228 }
            : isWideV
              ? { x: 152, y: 36, w: 118, h: 228 }
              : { x: 162, y: 36, w: 106, h: 228 };
          pushTemplate(strokes, CONS[choCh], choBox, 'cho');
          pushTemplate(strokes, VOWELS[jungCh], jungBox, 'jung');
        } else if (HORIZ_VOWELS.has(jungCh)) {
          const choBox = isDouble
            ? { x: 52, y: 34, w: 196, h: 120 }
            : { x: 66, y: 34, w: 168, h: 122 };
          const jungBox = { x: 38, y: 164, w: 224, h: 98 };
          pushTemplate(strokes, CONS[choCh], choBox, 'cho');
          pushTemplate(strokes, VOWELS[jungCh], jungBox, 'jung');
        } else if (MIXED_VOWELS.has(jungCh)) {
          const [v1, v2] = COMPOUND_VOWELS[jungCh];
          pushTemplate(strokes, CONS[choCh], { x: 38, y: 36, w: 120, h: 108 }, 'cho');
          pushTemplate(strokes, VOWELS[v1], { x: 32, y: 150, w: 146, h: 96 }, 'jung');
          pushTemplate(strokes, VOWELS[v2], { x: 186, y: 36, w: 84, h: 224 }, 'jung');
        }
        return { ch, strokes, strokeWidth: isDouble ? 17 : 20, badgeRadius: 14, isComplex: false };
      } else {
        if (VERT_VOWELS.has(jungCh)) {
          const choBox = isDouble
            ? { x: 28, y: 30, w: 132, h: 118 }
            : isWideV
              ? { x: 32, y: 30, w: 112, h: 122 }
              : { x: 38, y: 30, w: 112, h: 120 };
          const jungBox = isDouble
            ? { x: 172, y: 26, w: 96, h: 134 }
            : isWideV
              ? { x: 156, y: 26, w: 114, h: 136 }
              : { x: 162, y: 26, w: 104, h: 136 };
          const jongBox = { x: 68, y: 176, w: 164, h: 94 };
          pushTemplate(strokes, CONS[choCh], choBox, 'cho');
          pushTemplate(strokes, VOWELS[jungCh], jungBox, 'jung');
          pushJong(strokes, jongCh, jongBox);
        } else if (HORIZ_VOWELS.has(jungCh)) {
          const choBox = isDouble
            ? { x: 56, y: 26, w: 188, h: 84 }
            : { x: 74, y: 26, w: 152, h: 86 };
          const jungBox = { x: 42, y: 116, w: 216, h: 64 };
          const jongBox = { x: 74, y: 188, w: 152, h: 86 };
          pushTemplate(strokes, CONS[choCh], choBox, 'cho');
          pushTemplate(strokes, VOWELS[jungCh], jungBox, 'jung');
          pushJong(strokes, jongCh, jongBox);
        } else if (MIXED_VOWELS.has(jungCh)) {
          const [v1, v2] = COMPOUND_VOWELS[jungCh];
          pushTemplate(strokes, CONS[choCh], { x: 40, y: 26, w: 110, h: 78 }, 'cho');
          pushTemplate(strokes, VOWELS[v1], { x: 32, y: 108, w: 136, h: 62 }, 'jung');
          pushTemplate(strokes, VOWELS[v2], { x: 178, y: 26, w: 88, h: 144 }, 'jung');
          pushJong(strokes, jongCh, { x: 72, y: 184, w: 156, h: 88 });
        }
        return { ch, strokes, strokeWidth: isDouble ? 15 : 17, badgeRadius: 12, isComplex: true };
      }
    }

    // Fallback (예상 외 문자)
    return {
      ch,
      strokes: [resampleStroke([[60, 150], [240, 150]], false, 'single')],
      strokeWidth: 22,
      badgeRadius: 14,
      isComplex: false,
    };
  }

  function pointAtFrac(pts, frac) {
    if (!pts || !pts.length) return { x: 150, y: 150, angle: 0 };
    if (pts.length === 1) return { x: pts[0].x, y: pts[0].y, angle: 0 };
    const f = Math.max(0, Math.min(1, frac));
    const idxF = f * (pts.length - 1);
    const i0 = Math.min(pts.length - 2, Math.floor(idxF));
    const t = idxF - i0;
    const a = pts[i0], b = pts[i0 + 1];
    return {
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
      angle: Math.atan2(b.y - a.y, b.x - a.x),
    };
  }

  function createTracker(charData, opts) {
    const startTol = (opts && typeof opts.startTol === 'number') ? opts.startTol : 36;
    const trackTol = (opts && typeof opts.trackTol === 'number') ? opts.trackTol : 34;

    const tracker = {
      curStroke: 0,
      active: false,
      progressIdx: 0,
      tracedDist: 0,
      userPts: [],
      offTrackSteps: 0,
      done: false,

      get curProgress() {
        if (this.done) return 1;
        const stroke = charData.strokes[this.curStroke];
        if (!stroke || stroke.pts.length <= 1) return 0;
        return this.progressIdx / (stroke.pts.length - 1);
      },

      pointerDown(x, y) {
        if (this.done) return { status: 'done' };
        const stroke = charData.strokes[this.curStroke];
        if (!stroke) return { status: 'done' };
        const start = stroke.pts[0];
        if (Math.hypot(x - start.x, y - start.y) > startTol) {
          return { status: 'wrong_start' };
        }
        this.active = true;
        this.progressIdx = 0;
        this.tracedDist = 0;
        this.userPts = [{ x, y }];
        this.offTrackSteps = 0;
        return { status: 'started' };
      },

      pointerMove(x, y) {
        if (!this.active || this.done) return { status: 'idle' };
        const stroke = charData.strokes[this.curStroke];
        const pts = stroke.pts;
        const M = pts.length;
        const prev = this.userPts[this.userPts.length - 1];
        const segLen = Math.hypot(x - prev.x, y - prev.y);
        if (segLen < 0.5) return { status: 'moving', progress: this.progressIdx / (M - 1) };

        const steps = Math.max(1, Math.ceil(segLen / 5));
        const windowStep = Math.max(4, Math.min(14, Math.ceil(M * 0.28)));
        const stepLen = segLen / steps;

        for (let s = 1; s <= steps; s++) {
          const px = prev.x + ((x - prev.x) * s) / steps;
          const py = prev.y + ((y - prev.y) * s) / steps;
          this.tracedDist += stepLen;

          const winEnd = Math.min(M - 1, this.progressIdx + windowStep);
          let dWin = Infinity;
          let bestIdx = this.progressIdx;
          for (let i = this.progressIdx; i <= winEnd; i++) {
            const d = Math.hypot(px - pts[i].x, py - pts[i].y);
            if (d < dWin) dWin = d;
            if (d <= trackTol) bestIdx = i;
          }

          if (dWin <= trackTol) {
            if (bestIdx > this.progressIdx) this.progressIdx = bestIdx;
            this.offTrackSteps = 0;
          } else {
            let dAny = Infinity;
            for (let i = 0; i <= this.progressIdx; i++) {
              const d = Math.hypot(px - pts[i].x, py - pts[i].y);
              if (d < dAny) dAny = d;
            }
            const endPt = pts[M - 1];
            const dEnd = Math.hypot(px - endPt.x, py - endPt.y);
            const allowEnd = this.progressIdx >= M - 2 && dEnd <= trackTol * 1.35;
            if (!allowEnd && Math.min(dWin, dAny) > trackTol * 1.55) {
              this.offTrackSteps++;
              if (this.offTrackSteps >= 5) {
                this.active = false;
                this.progressIdx = 0;
                this.tracedDist = 0;
                this.userPts = [];
                this.offTrackSteps = 0;
                return { status: 'off_track' };
              }
            }
          }
        }

        this.userPts.push({ x, y });
        return { status: 'moving', progress: this.progressIdx / (M - 1) };
      },

      pointerUp() {
        if (!this.active || this.done) return { status: 'idle' };
        this.active = false;
        const stroke = charData.strokes[this.curStroke];
        const pts = stroke.pts;
        const M = pts.length;
        const lastPt = this.userPts[this.userPts.length - 1] || pts[0];
        const endDist = Math.hypot(lastPt.x - pts[M - 1].x, lastPt.y - pts[M - 1].y);
        const reachedEnd = (this.progressIdx >= M - 2) || (this.progressIdx / (M - 1) >= 0.88 && endDist <= trackTol * 1.15);
        const enoughLength = this.tracedDist >= Math.max(12, stroke.len * 0.62);

        if (reachedEnd && enoughLength) {
          const completed = this.curStroke;
          this.curStroke++;
          this.userPts = [];
          this.progressIdx = 0;
          this.tracedDist = 0;
          this.offTrackSteps = 0;
          if (this.curStroke >= charData.strokes.length) {
            this.done = true;
            return { status: 'char_complete', completedStroke: completed };
          }
          return { status: 'stroke_complete', completedStroke: completed, nextStroke: this.curStroke };
        }

        this.userPts = [];
        this.progressIdx = 0;
        this.tracedDist = 0;
        this.offTrackSteps = 0;
        return { status: 'incomplete_stroke' };
      },

      reset() {
        this.curStroke = 0;
        this.active = false;
        this.progressIdx = 0;
        this.tracedDist = 0;
        this.userPts = [];
        this.offTrackSteps = 0;
        this.done = false;
      },
    };

    return tracker;
  }

  return {
    CHO,
    JUNG,
    JONG,
    VERT_VOWELS,
    HORIZ_VOWELS,
    MIXED_VOWELS,
    getStrokes,
    pointAtFrac,
    createTracker,
  };
});
