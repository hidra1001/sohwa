/* 특별 캐릭터(영웅·전설·신화 24종) 그리기: 고퀄리티 파스텔 치비 투명 PNG 일러스트를 사용해요.
   놀이터(index)·스튜디오(studio)·각 놀이의 결과 화면이 함께 써요. window.rpGlyph(c) → HTML, window.rpName(c) → 이름 */
(function () {
  const INFO = {
    /* 영웅 12종 */
    '🧚': { name: '꽃요정',     img: 'img/chars/fairy.png',          ov: [['✨', 'tr']] },
    '🧜': { name: '인어공주',   img: 'img/chars/mermaid.png',        ov: [['🫧', 'tr']] },
    '🧞': { name: '별빛지니',   img: 'img/chars/genie.png',          ov: [['✨', 'tr']] },
    '🧙': { name: '꼬마마법사', img: 'img/chars/wizard.png',         ov: [['⭐', 'tr']] },
    '🧝': { name: '숲속엘프',   img: 'img/chars/elf.png',            ov: [['🍃', 'tr']] },
    '🧛': { name: '꼬마드라큘라', img: 'img/chars/vampire.png',      ov: [['✨', 'tr']] },
    '🦸': { name: '무지개히어로', img: 'img/chars/hero.png',         ov: [['⭐', 'tr']] },
    '🦹': { name: '별빛괴도',   img: 'img/chars/phantom.png',        ov: [['🌟', 'tr']] },
    '🤖': { name: '하트로봇',   img: 'img/chars/robot.png',          ov: [['💗', 'tr']] },
    '👾': { name: '픽셀몬',     img: 'img/chars/pixelmon.png',       ov: [['✨', 'tr']] },
    '👻': { name: '말랑유령',   img: 'img/chars/ghost.png',          ov: [['✨', 'tr']] },
    '👽': { name: '아기외계인', img: 'img/chars/alien.png',          ov: [['🪐', 'tr']] },
    /* 전설 8종 */
    '🐉': { name: '청룡',       img: 'img/chars/blue_dragon.png',    ov: [['⚡', 'tr']] },
    '🦅': { name: '주작',       img: 'img/chars/vermilion_bird.png', ov: [['🔥', 'br']] },
    '🐢': { name: '현무',       img: 'img/chars/black_tortoise.png', ov: [['✨', 'tr']] },
    '🐅': { name: '백호',       img: 'img/chars/white_tiger.png',    ov: [['❄️', 'tl']] },
    '🦄': { name: '유니콘',     img: 'img/chars/unicorn.png',        ov: [['✨', 'tr']] },
    '🐎': { name: '페가수스',   img: 'img/chars/pegasus.png',        ov: [['✨', 'tr']] },
    '🦊': { name: '구미호',     img: 'img/chars/nine_tail_fox.png',  ov: [['🌙', 'tl'], ['✨', 'br']] },
    '🦌': { name: '신수기린',   img: 'img/chars/qilin.png',          ov: [['✨', 'tr']] },
    /* 신화 4종 */
    '🐲': { name: '황룡',       img: 'img/chars/gold_dragon.png',    ov: [['✨', 'bl'], ['✨', 'br']] },
    '🦚': { name: '봉황',       img: 'img/chars/phoenix.png',        ov: [['✨', 'tl'], ['✨', 'tr']] },
    '👼': { name: '빛의천사',   img: 'img/chars/angel.png',          ov: [['🌟', 'tr']] },
    '🐋': { name: '우주고래',   img: 'img/chars/cosmic_whale.png',   ov: [['🪐', 'tr'], ['⭐', 'bl']] },
  };
  const POS = {
    wl: 'left:-16%;top:-10%;font-size:.45em;transform:scaleX(-1)',
    wr: 'right:-6%;top:-10%;font-size:.45em',
    tl: 'left:-6%;top:-6%',
    tr: 'right:-6%;top:-6%',
    bl: 'left:-4%;bottom:-4%',
    br: 'right:-4%;bottom:-4%',
    t:  'left:50%;top:-16%;transform:translateX(-50%)',
    b:  'left:50%;bottom:-12%;transform:translateX(-50%)',
  };
  function glyph(c) {
    const i = INFO[c];
    if (!i) return c || '';
    const body = i.img
      ? `<img class="rg-e rg-img" src="${i.img}" alt="${i.name}" draggable="false">`
      : `<span class="rg-e" style="filter:${i.f || 'none'}">${c}</span>`;
    return `<span class="rg" data-c="${c}" title="${i.name}">${body}${(i.ov || []).map(([e, p, k]) => `<i class="rg-o${k ? ' rg-' + k : ''}" style="${POS[p]}">${e}</i>`).join('')}</span>`;
  }
  const css = document.createElement('style');
  css.textContent = `
    .rg { position: relative; display: inline-grid; place-items: center; line-height: 1; }
    .rg-e { display: block; line-height: 1; }
    .rg-img { width: 1.28em; height: 1.28em; object-fit: contain; display: block; }
    .rg-o { position: absolute; font-style: normal; font-size: .36em; line-height: 1; pointer-events: none; animation: rg-twinkle 1.6s ease-in-out infinite alternate; }
    .rg-o:nth-child(3) { animation-delay: .5s; } .rg-o:nth-child(4) { animation-delay: 1s; }
    @keyframes rg-twinkle { from { opacity: .7; transform: scale(.92); } to { opacity: 1; transform: scale(1.06); } }
    @media (prefers-reduced-motion: reduce) { .rg-o { animation: none; } }`;
  document.head.appendChild(css);
  window.rpGlyph = glyph;
  window.rpName = c => (INFO[c] || {}).name || '';
  window.rpCharInfo = INFO;
})();
