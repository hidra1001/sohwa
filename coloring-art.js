/* 소화 놀이터 — 그림책 퀄리티 색칠공부 도안(64종: 그림책 도안 48종 + 티니핑 16종 PNG), 원목 모양 퍼즐(10종) (점 잇기 100종은 dots-data.js) */
(function () {
  window.COLORING_CATS = [
    { id: 'basic',      name: '🎨 그림책 도안' },
    { id: 'teenieping', name: '💖 티니핑' },
  ];

  window.COLORING_PAGES = [
    /* 1페이지 (1~8) */
    { id: 'cat',            name: '아기 고양이',   ico: '🐱', img: 'img/coloring/cat.png' },
    { id: 'puppy',          name: '아기 강아지',   ico: '🐶', img: 'img/coloring/puppy.png' },
    { id: 'dino',           name: '티라노 공룡',   ico: '🦖', img: 'img/coloring/dino.png' },
    { id: 'unicorn',        name: '날개 유니콘',   ico: '🦄', img: 'img/coloring/unicorn.png' },
    { id: 'rocket',         name: '우주 로켓',     ico: '🚀', img: 'img/coloring/rocket.png' },
    { id: 'cake',           name: '생일 케이크',   ico: '🎂', img: 'img/coloring/cake.png' },
    { id: 'princess',       name: '공주님',        ico: '👸', img: 'img/coloring/princess.png' },
    { id: 'rainbow_garden', name: '무지개 언덕',   ico: '🌈', img: 'img/coloring/rainbow_garden.png' },
    /* 2페이지 (9~16) */
    { id: 'bunny',          name: '토끼와 당근',   ico: '🐰', img: 'img/coloring/bunny.png' },
    { id: 'panda',          name: '대나무 판다',   ico: '🐼', img: 'img/coloring/panda.png' },
    { id: 'mermaid',        name: '인어공주',      ico: '🧜', img: 'img/coloring/mermaid.png' },
    { id: 'castle',         name: '마법의 성',     ico: '🏰', img: 'img/coloring/castle.png' },
    { id: 'firetruck',      name: '멍멍 소방차',   ico: '🚒', img: 'img/coloring/firetruck.png' },
    { id: 'train',          name: '칙칙 기차',     ico: '🚂', img: 'img/coloring/train.png' },
    { id: 'icecream',       name: '아이스크림차',  ico: '🍦', img: 'img/coloring/icecream.png' },
    { id: 'butterfly',      name: '요정 나비',     ico: '🦋', img: 'img/coloring/butterfly.png' },
    /* 3페이지 (17~24) */
    { id: 'penguin',        name: '아기 펭귄',     ico: '🐧', img: 'img/coloring/penguin.png' },
    { id: 'koala',          name: '아기 코알라',   ico: '🐨', img: 'img/coloring/koala.png' },
    { id: 'fairy',          name: '꽃 요정',       ico: '🧚', img: 'img/coloring/fairy.png' },
    { id: 'dragon',         name: '아기 용',       ico: '🐉', img: 'img/coloring/dragon.png' },
    { id: 'airplane',       name: '구름 비행기',   ico: '✈️', img: 'img/coloring/airplane.png' },
    { id: 'police',         name: '출동 경찰차',   ico: '🚓', img: 'img/coloring/police.png' },
    { id: 'cupcake',        name: '딸기 컵케이크', ico: '🧁', img: 'img/coloring/cupcake.png' },
    { id: 'flower',         name: '해바라기 정원', ico: '🌻', img: 'img/coloring/flower.png' },
    /* 4페이지 (25~32) */
    { id: 'elephant',       name: '아기 코끼리',   ico: '🐘', img: 'img/coloring/elephant.png' },
    { id: 'giraffe',        name: '아기 기린',     ico: '🦒', img: 'img/coloring/giraffe.png' },
    { id: 'lion',           name: '아기 사자',     ico: '🦁', img: 'img/coloring/lion.png' },
    { id: 'bear',           name: '꿀단지 곰',     ico: '🐻', img: 'img/coloring/bear.png' },
    { id: 'ship',           name: '바다 유람선',   ico: '🚢', img: 'img/coloring/ship.png' },
    { id: 'house',          name: '무지개 집',     ico: '🏠', img: 'img/coloring/house.png' },
    { id: 'whale',          name: '무지개 고래',   ico: '🐳', img: 'img/coloring/whale.png' },
    { id: 'donut',          name: '스마일 도넛',   ico: '🍩', img: 'img/coloring/donut.png' },
    /* 5페이지 (33~40) */
    { id: 'fox',            name: '버섯과 여우',   ico: '🦊', img: 'img/coloring/fox.png' },
    { id: 'owl',            name: '밤하늘 부엉이', ico: '🦉', img: 'img/coloring/owl.png' },
    { id: 'turtle',         name: '바다 거북이',   ico: '🐢', img: 'img/coloring/turtle.png' },
    { id: 'octopus',        name: '아기 문어',     ico: '🐙', img: 'img/coloring/octopus.png' },
    { id: 'pegasus',        name: '날개 조랑말',   ico: '🐎', img: 'img/coloring/pegasus.png' },
    { id: 'wizard',         name: '꼬마 마법사',   ico: '🧙', img: 'img/coloring/wizard.png' },
    { id: 'robot',          name: '하트 로봇',     ico: '🤖', img: 'img/coloring/robot.png' },
    { id: 'alien',          name: '우주선 외계인', ico: '👽', img: 'img/coloring/alien.png' },
    /* 6페이지 (41~48) */
    { id: 'dolphin',        name: '점프 돌고래',   ico: '🐬', img: 'img/coloring/dolphin.png' },
    { id: 'shark',          name: '왕관 아기상어', ico: '🦈', img: 'img/coloring/shark.png' },
    { id: 'helicopter',     name: '스마일 헬기',   ico: '🚁', img: 'img/coloring/helicopter.png' },
    { id: 'excavator',      name: '토끼 포클레인', ico: '🚜', img: 'img/coloring/excavator.png' },
    { id: 'bus',            name: '노랑 유치원버스', ico: '🚌', img: 'img/coloring/bus.png' },
    { id: 'balloon',        name: '곰돌이 열기구', ico: '🎈', img: 'img/coloring/balloon.png' },
    { id: 'pizza',          name: '스마일 피자',   ico: '🍕', img: 'img/coloring/pizza.png' },
    { id: 'snowman',        name: '겨울 눈사람',   ico: '⛄', img: 'img/coloring/snowman.png' },
    /* 티니핑 1페이지 (1~8) */
    { id: 'tp_heart',       name: '하츄핑',        ico: '💖', cat: 'teenieping', img: 'img/coloring/tp_heart.png' },
    { id: 'tp_star',        name: '반짝핑',        ico: '⭐', cat: 'teenieping', img: 'img/coloring/tp_star.png' },
    { id: 'tp_ribbon',      name: '샤샤핑',        ico: '🎀', cat: 'teenieping', img: 'img/coloring/tp_ribbon.png' },
    { id: 'tp_cloud',       name: '포실핑',        ico: '☁️', cat: 'teenieping', img: 'img/coloring/tp_cloud.png' },
    { id: 'tp_berry',       name: '베리핑',        ico: '🍓', cat: 'teenieping', img: 'img/coloring/tp_berry.png' },
    { id: 'tp_music',       name: '라라핑',        ico: '🎵', cat: 'teenieping', img: 'img/coloring/tp_music.png' },
    { id: 'tp_flower',      name: '차차핑',        ico: '🌸', cat: 'teenieping', img: 'img/coloring/tp_flower.png' },
    { id: 'tp_candy',       name: '말랑핑',        ico: '🍭', cat: 'teenieping', img: 'img/coloring/tp_candy.png' },
    /* 티니핑 2페이지 (9~16) */
    { id: 'tp_princess',    name: '로미 공주',     ico: '👑', cat: 'teenieping', img: 'img/coloring/tp_princess.png' },
    { id: 'tp_gem',         name: '보석핑',        ico: '💎', cat: 'teenieping', img: 'img/coloring/tp_gem.png' },
    { id: 'tp_rainbow',     name: '무지개핑',      ico: '🌈', cat: 'teenieping', img: 'img/coloring/tp_rainbow.png' },
    { id: 'tp_moon',        name: '달빛핑',        ico: '🌙', cat: 'teenieping', img: 'img/coloring/tp_moon.png' },
    { id: 'tp_kitty',       name: '야옹핑',        ico: '🐱', cat: 'teenieping', img: 'img/coloring/tp_kitty.png' },
    { id: 'tp_bunny',       name: '토끼핑',        ico: '🐰', cat: 'teenieping', img: 'img/coloring/tp_bunny.png' },
    { id: 'tp_mermaid',     name: '인어핑',        ico: '🧜', cat: 'teenieping', img: 'img/coloring/tp_mermaid.png' },
    { id: 'tp_ice',         name: '눈꽃핑',        ico: '❄️', cat: 'teenieping', img: 'img/coloring/tp_ice.png' },
  ];

  const SPARK = (x, y, s = 1) => `<path d="M${x} ${y - 12 * s} Q${x} ${y} ${x + 12 * s} ${y} Q${x} ${y} ${x} ${y + 12 * s} Q${x} ${y} ${x - 12 * s} ${y} Q${x} ${y} ${x} ${y - 12 * s} Z" fill="#FFF8B8" stroke="#FFB300" stroke-width="1.5"/>`;

  /* ── 원목 모양 퍼즐 (10종 · 0-overlap 경계 맞닿음 + 대칭 group + 그림 디테일 inner + 실제 BBox) ── */
  const C = (cx, cy, r) => `M ${cx - r} ${cy} A ${r} ${r} 0 1 0 ${cx + r} ${cy} A ${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
  const R = (x, y, w, h, r = 0) => r
    ? `M ${x + r} ${y} H ${x + w - r} Q ${x + w} ${y} ${x + w} ${y + r} V ${y + h - r} Q ${x + w} ${y + h} ${x + w - r} ${y + h} H ${x + r} Q ${x} ${y + h} ${x} ${y + h - r} V ${y + r} Q ${x} ${y} ${x + r} ${y} Z`
    : `M ${x} ${y} H ${x + w} V ${y + h} H ${x} Z`;
  const P = (...pts) => `M ${pts[0][0]} ${pts[0][1]} ` + pts.slice(1).map(p => `L ${p[0]} ${p[1]}`).join(' ') + ' Z';

  // 대칭/동일 조각용 공통 디테일 헬퍼
  const houseWinInner = x => `<rect x="${x + 18}" y="246" width="52" height="58" rx="8" fill="#81D4FA" stroke="#5D4037" stroke-width="4"/>
    <path d="M${x + 44} 246 V304 M${x + 18} 275 H${x + 70}" stroke="#fff" stroke-width="4"/>
    <rect x="${x + 12}" y="304" width="64" height="10" rx="4" fill="#D7CCC8" stroke="#5D4037" stroke-width="3"/>`;
  const wheelInner = cx => `<circle cx="${cx}" cy="384" r="20" fill="#FFE082" stroke="#5D4037" stroke-width="3.5"/>
    <circle cx="${cx}" cy="384" r="7" fill="#FF6B6B"/>
    <path d="M${cx - 18} 384 H${cx + 18} M${cx} 366 V402" stroke="#5D4037" stroke-width="2.5" opacity=".45"/>`;
  const legInner = x => `<path d="M${x + 12} 418 A6 6 0 0 1 ${x + 24} 418 M${x + 24} 418 A6 6 0 0 1 ${x + 36} 418 M${x + 36} 418 A6 6 0 0 1 ${x + 48} 418" fill="#FFF8E1" stroke="#5D4037" stroke-width="3"/>`;
  const towerInner = x => `<rect x="${x + 22}" y="232" width="32" height="44" rx="16" fill="#81D4FA" stroke="#5D4037" stroke-width="3.5"/>
    <rect x="${x + 26}" y="318" width="24" height="32" rx="12" fill="#FFE082" stroke="#5D4037" stroke-width="3"/>
    <path d="M${x + 10} 292 H${x + 66} M${x + 10} 382 H${x + 66}" stroke="#fff" stroke-width="3" opacity=".4"/>`;
  const sideRoofInner = cx => `<circle cx="${cx}" cy="158" r="10" fill="#FFF59D" stroke="#5D4037" stroke-width="3"/>
    <path d="M${cx - 26} 184 L${cx} 122 L${cx + 26} 184" fill="none" stroke="#fff" stroke-width="3.5" opacity=".35"/>`;

  window.calcPathBBox = function (d) {
    const nums = d.match(/-?\d+(\.\d+)?/g);
    if (!nums) return { x: 0, y: 0, w: 600, h: 480 };
    const tokens = d.match(/[A-Za-z]|-?\d+(\.\d+)?/g);
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    let cx = 0, cy = 0, i = 0, cmd = '';
    const upd = (x, y) => { if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; };
    while (i < tokens.length) {
      if (/^[A-Za-z]$/.test(tokens[i])) cmd = tokens[i++];
      if (cmd === 'M' || cmd === 'L') { cx = +tokens[i++]; cy = +tokens[i++]; upd(cx, cy); }
      else if (cmd === 'H') { cx = +tokens[i++]; upd(cx, cy); }
      else if (cmd === 'V') { cy = +tokens[i++]; upd(cx, cy); }
      else if (cmd === 'Q') { const qx = +tokens[i++], qy = +tokens[i++]; cx = +tokens[i++]; cy = +tokens[i++]; upd(qx, qy); upd(cx, cy); }
      else if (cmd === 'A') {
        const rx = +tokens[i++], ry = +tokens[i++]; i += 3;
        const nx = +tokens[i++], ny = +tokens[i++];
        const mx = (cx + nx) / 2, my = (cy + ny) / 2;
        upd(cx, cy); upd(nx, ny); upd(mx - rx, my - ry); upd(mx + rx, my + ry);
        cx = nx; cy = ny;
      } else { i++; }
    }
    if (!isFinite(minX)) return { x: 0, y: 0, w: 600, h: 480 };
    return { x: minX, y: minY, w: Math.max(10, maxX - minX), h: Math.max(10, maxY - minY) };
  };

  window.PUZZLE_TEMPLATES = [
    { id: 'house', name: '빨간 지붕 집', ico: '🏠',
      pieces: [
        { id: 'roof', color: '#FF6B6B', d: P([140, 210], [300, 82], [460, 210]),
          inner: `<path d="M180 198 H420 M218 164 H382 M258 128 H342" stroke="#D94E4E" stroke-width="5" stroke-linecap="round" opacity=".55"/><circle cx="300" cy="146" r="14" fill="#FFF3B0" stroke="#5D4037" stroke-width="3.5"/>` },
        { id: 'chimney', color: '#C68B59', d: P([368, 135], [368, 86], [412, 86], [412, 170]),
          inner: `<rect x="368" y="86" width="44" height="14" fill="#A16E4B"/><path d="M368 118 H412" stroke="#8D5A38" stroke-width="3.5"/>` },
        { id: 'wallL', group: 'wallSide', color: '#FFE66D', d: R(166, 210, 88, 186), inner: houseWinInner(166) },
        { id: 'door', color: '#FFB347', d: R(254, 210, 92, 186),
          inner: `<path d="M270 396 V294 A30 30 0 0 1 330 294 V396 Z" fill="#A16E4B" stroke="#5D4037" stroke-width="4"/><circle cx="318" cy="346" r="6" fill="#FFE066" stroke="#5D4037" stroke-width="2.5"/><path d="M288 238 H312" stroke="#FFF3B0" stroke-width="6" stroke-linecap="round"/>` },
        { id: 'wallR', group: 'wallSide', color: '#FFE66D', d: R(346, 210, 88, 186), inner: houseWinInner(346) },
        { id: 'sun', color: '#FFD93D', d: C(96, 104, 38),
          inner: `<circle cx="84" cy="98" r="4" fill="#5D4037"/><circle cx="108" cy="98" r="4" fill="#5D4037"/><path d="M84 114 Q96 125 108 114" fill="none" stroke="#5D4037" stroke-width="3.5" stroke-linecap="round"/>` },
      ],
      deco: `<path d="M90 396 H510" stroke="#7ED957" stroke-width="14" stroke-linecap="round"/><circle cx="390" cy="64" r="14" fill="#fff" opacity=".8"/><circle cx="412" cy="48" r="10" fill="#fff" opacity=".7"/>${SPARK(492, 108, 1.1)}` },

    { id: 'rocket', name: '우주 로켓', ico: '🚀',
      pieces: [
        { id: 'nose', color: '#FF6B6B', d: P([242, 148], [300, 52], [358, 148]),
          inner: `<path d="M276 112 Q284 82 296 74" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".55"/><path d="M254 136 H346" stroke="#D94E4E" stroke-width="5"/>` },
        { id: 'mid', color: '#EDE7F6', d: R(242, 148, 116, 102),
          inner: `<circle cx="300" cy="199" r="32" fill="#81D4FA" stroke="#5D4037" stroke-width="5"/><circle cx="289" cy="188" r="9" fill="#fff" opacity=".75"/>` },
        { id: 'bot', color: '#B57EDC', d: R(242, 250, 116, 86),
          inner: `<rect x="256" y="274" width="88" height="16" rx="8" fill="#FFE082" stroke="#5D4037" stroke-width="3"/><circle cx="272" cy="312" r="5" fill="#fff"/><circle cx="300" cy="312" r="5" fill="#fff"/><circle cx="328" cy="312" r="5" fill="#fff"/>` },
        { id: 'finL', color: '#FF85B3', d: P([242, 250], [162, 336], [242, 336]),
          inner: `<path d="M230 278 L188 324 H230 Z" fill="#FFB8D4" opacity=".6"/>` },
        { id: 'finR', color: '#FF85B3', d: P([358, 250], [438, 336], [358, 336]),
          inner: `<path d="M370 278 L412 324 H370 Z" fill="#FFB8D4" opacity=".6"/>` },
        { id: 'fire', color: '#FFB347', d: P([258, 336], [342, 336], [300, 432]),
          inner: `<path d="M276 340 L324 340 L300 404 Z" fill="#FFF176"/>` },
      ],
      deco: `${SPARK(118, 120, 1.3)}${SPARK(482, 134, 1.2)}${SPARK(474, 240, 0.9)}<circle cx="136" cy="240" r="10" fill="#FFE066"/>` },

    { id: 'train', name: '칙칙 기차', ico: '🚂',
      pieces: [
        { id: 'funnel', color: '#FF6B6B', d: R(138, 142, 46, 78),
          inner: `<rect x="138" y="142" width="46" height="16" fill="#FFE066"/><path d="M138 190 H184" stroke="#D94E4E" stroke-width="4"/>` },
        { id: 'boiler', color: '#5DADE2', d: R(98, 220, 162, 126),
          inner: `<rect x="114" y="236" width="130" height="22" rx="10" fill="#A5EAFF" opacity=".65"/><circle cx="122" cy="288" r="14" fill="#FFF59D" stroke="#5D4037" stroke-width="4"/><rect x="160" y="274" width="84" height="52" rx="10" fill="#3B82F6" opacity=".35"/>` },
        { id: 'cab', color: '#FF85B3', d: R(260, 152, 118, 194),
          inner: `<rect x="278" y="176" width="82" height="68" rx="12" fill="#D4F1FF" stroke="#5D4037" stroke-width="4"/><path d="M294 192 L310 192 L294 218 Z" fill="#fff" opacity=".65"/><rect x="274" y="268" width="90" height="18" rx="6" fill="#FFE066" stroke="#5D4037" stroke-width="3"/>` },
        { id: 'car', color: '#7ED957', d: R(386, 196, 136, 150),
          inner: `<rect x="404" y="216" width="100" height="44" rx="10" fill="#FFF8E1" stroke="#5D4037" stroke-width="3.5"/><path d="M402 296 H506" stroke="#4DB369" stroke-width="8" stroke-linecap="round"/><circle cx="430" cy="238" r="7" fill="#FF6B6B"/><circle cx="454" cy="238" r="7" fill="#FFB347"/><circle cx="478" cy="238" r="7" fill="#5DADE2"/>` },
        { id: 'w1', group: 'wheel', color: '#5C4B51', d: C(152, 384, 36), inner: wheelInner(152) },
        { id: 'w2', group: 'wheel', color: '#5C4B51', d: C(318, 384, 36), inner: wheelInner(318) },
        { id: 'w3', group: 'wheel', color: '#5C4B51', d: C(454, 384, 36), inner: wheelInner(454) },
      ],
      deco: `<rect x="374" y="302" width="16" height="12" rx="4" fill="#5D4037"/><circle cx="162" cy="112" r="18" fill="#fff" opacity=".9"/><circle cx="186" cy="84" r="14" fill="#fff" opacity=".8"/><circle cx="216" cy="64" r="10" fill="#fff" opacity=".7"/><path d="M68 424 H532" stroke="#8D6E63" stroke-width="8" stroke-linecap="round"/>` },

    { id: 'boat', name: '돛단배', ico: '⛵',
      pieces: [
        { id: 'sailL', color: '#5DADE2', d: P([292, 88], [292, 296], [148, 296]),
          inner: `<path d="M276 144 V280 H188" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".5"/><path d="M236 244 H284" stroke="#3B82F6" stroke-width="4" opacity=".45"/>` },
        { id: 'sailR', color: '#FFE66D', d: P([308, 116], [448, 296], [308, 296]),
          inner: `<path d="M324 166 V280 H410" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".55"/>` },
        { id: 'flag', color: '#B57EDC', d: P([292, 48], [362, 68], [292, 88]),
          inner: `<circle cx="312" cy="68" r="7" fill="#FFF59D"/>` },
        { id: 'hull', color: '#FF6B6B', d: P([126, 304], [474, 304], [422, 392], [178, 392]),
          inner: `<circle cx="232" cy="346" r="15" fill="#D4F1FF" stroke="#5D4037" stroke-width="4"/><circle cx="300" cy="346" r="15" fill="#D4F1FF" stroke="#5D4037" stroke-width="4"/><circle cx="368" cy="346" r="15" fill="#D4F1FF" stroke="#5D4037" stroke-width="4"/><path d="M150 320 H450" stroke="#FFB8B8" stroke-width="5" stroke-linecap="round" opacity=".5"/>` },
        { id: 'wave', color: '#4ECDC4', d: R(92, 400, 416, 38, 18),
          inner: `<path d="M120 419 Q150 408 180 419 T240 419 T300 419 T360 419 T420 419 T480 419" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".65"/>` },
        { id: 'sun', color: '#FFD93D', d: C(112, 112, 38),
          inner: `<circle cx="100" cy="106" r="4" fill="#5D4037"/><circle cx="124" cy="106" r="4" fill="#5D4037"/><path d="M100 122 Q112 132 124 122" fill="none" stroke="#5D4037" stroke-width="3.5" stroke-linecap="round"/>` },
      ],
      deco: `<rect x="294" y="88" width="12" height="216" rx="5" fill="#8D6E63"/>${SPARK(466, 98, 1.1)}` },

    { id: 'fish', name: '무지개 물고기', ico: '🐟',
      pieces: [
        { id: 'head', color: '#5DADE2', d: P([98, 240], [208, 152], [208, 328]),
          inner: `<circle cx="164" cy="222" r="17" fill="#fff" stroke="#5D4037" stroke-width="4"/><circle cx="161" cy="222" r="8" fill="#4A2540"/><circle cx="165" cy="218" r="3" fill="#fff"/><path d="M116 254 Q138 272 158 258" fill="none" stroke="#5D4037" stroke-width="4.5" stroke-linecap="round"/>` },
        { id: 'mid1', color: '#FFE66D', d: R(208, 152, 86, 176),
          inner: `<path d="M226 178 Q254 202 226 226 M226 226 Q254 250 226 274 M226 274 Q254 298 226 318 M258 188 Q286 212 258 236 M258 236 Q286 260 258 284" fill="none" stroke="#FFB300" stroke-width="6" stroke-linecap="round" opacity=".7"/>` },
        { id: 'mid2', color: '#FF85B3', d: P([294, 152], [386, 184], [386, 296], [294, 328]),
          inner: `<path d="M312 184 Q338 212 312 240 Q338 268 312 296 M346 196 Q368 222 346 248 Q368 272 346 286" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".55"/>` },
        { id: 'finT', color: '#7ED957', d: P([218, 152], [298, 84], [314, 152]),
          inner: `<path d="M242 146 L292 104 M270 146 L298 118" stroke="#4DB369" stroke-width="4" stroke-linecap="round"/>` },
        { id: 'finB', color: '#FFB347', d: P([222, 328], [294, 394], [308, 328]),
          inner: `<path d="M246 334 L288 374 M272 334 L296 360" stroke="#D9902E" stroke-width="4" stroke-linecap="round"/>` },
        { id: 'tail', color: '#FF6B6B', d: P([386, 240], [504, 144], [504, 336]),
          inner: `<path d="M412 240 L488 182 M412 240 H490 M412 240 L488 298" stroke="#FFE0E0" stroke-width="5" stroke-linecap="round" opacity=".6"/>` },
      ],
      deco: `<circle cx="72" cy="186" r="14" fill="#E1F5FE" stroke="#4FC3F7" stroke-width="3"/><circle cx="92" cy="142" r="9" fill="#E1F5FE" stroke="#4FC3F7" stroke-width="3"/><circle cx="64" cy="122" r="6" fill="#E1F5FE" stroke="#4FC3F7" stroke-width="3"/>` },

    { id: 'butterfly', name: '예쁜 나비', ico: '🦋',
      pieces: [
        { id: 'head', color: '#B57EDC', d: C(300, 144, 32),
          inner: `<circle cx="288" cy="140" r="4.5" fill="#fff"/><circle cx="312" cy="140" r="4.5" fill="#fff"/><circle cx="288" cy="140" r="2.2" fill="#4A2540"/><circle cx="312" cy="140" r="2.2" fill="#4A2540"/><path d="M290 156 Q300 165 310 156" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` },
        { id: 'body', color: '#8E6CEF', d: R(276, 178, 48, 184, 24),
          inner: `<path d="M284 218 H316 M284 256 H316 M284 294 H316 M284 330 H316" stroke="#D1B3FF" stroke-width="6" stroke-linecap="round" opacity=".7"/>` },
        { id: 'wTL', color: '#FF85B3', d: P([274, 186], [122, 102], [106, 248], [274, 256]),
          inner: `<circle cx="176" cy="184" r="30" fill="#FFF3B0" stroke="#5D4037" stroke-width="3.5"/><circle cx="232" cy="214" r="14" fill="#fff" opacity=".6"/>` },
        { id: 'wTR', color: '#FF85B3', d: P([326, 186], [478, 102], [494, 248], [326, 256]),
          inner: `<circle cx="424" cy="184" r="30" fill="#FFF3B0" stroke="#5D4037" stroke-width="3.5"/><circle cx="368" cy="214" r="14" fill="#fff" opacity=".6"/>` },
        { id: 'wBL', color: '#FFE66D', d: P([274, 264], [136, 274], [178, 392], [274, 344]),
          inner: `<circle cx="204" cy="316" r="22" fill="#80D8FF" stroke="#5D4037" stroke-width="3.5"/>` },
        { id: 'wBR', color: '#FFE66D', d: P([326, 264], [464, 274], [422, 392], [326, 344]),
          inner: `<circle cx="396" cy="316" r="22" fill="#80D8FF" stroke="#5D4037" stroke-width="3.5"/>` },
      ],
      deco: `<path d="M286 114 Q256 64 232 68 M314 114 Q344 64 368 68" fill="none" stroke="#5D4037" stroke-width="5" stroke-linecap="round"/><circle cx="230" cy="68" r="7" fill="#FF85B3"/><circle cx="370" cy="68" r="7" fill="#FF85B3"/>${SPARK(110, 76, 1.0)}${SPARK(490, 76, 1.0)}` },

    { id: 'cat', name: '아기 고양이', ico: '🐱',
      pieces: [
        { id: 'earL', color: '#FFB347', d: P([212, 158], [192, 70], [276, 124]),
          inner: `<path d="M214 146 L202 92 L256 126 Z" fill="#FF9EC7"/>` },
        { id: 'earR', color: '#FFB347', d: P([388, 158], [408, 70], [324, 124]),
          inner: `<path d="M386 146 L398 92 L344 126 Z" fill="#FF9EC7"/>` },
        { id: 'head', color: '#FFE66D', d: R(202, 158, 196, 122, 42),
          inner: `<circle cx="258" cy="212" r="11" fill="#4A2540"/><circle cx="342" cy="212" r="11" fill="#4A2540"/><circle cx="262" cy="208" r="3.5" fill="#fff"/><circle cx="346" cy="208" r="3.5" fill="#fff"/><path d="M290 230 L310 230 L300 242 Z" fill="#FF5FA2"/><path d="M276 250 Q288 264 300 246 Q312 264 324 250" fill="none" stroke="#4A2540" stroke-width="4" stroke-linecap="round"/><ellipse cx="238" cy="236" rx="13" ry="7" fill="#FF85B3" opacity=".55"/><ellipse cx="362" cy="236" rx="13" ry="7" fill="#FF85B3" opacity=".55"/>` },
        { id: 'body', color: '#FF85B3', d: P([222, 284], [378, 284], [406, 416], [194, 416]),
          inner: `<path d="M242 290 H358" stroke="#5DADE2" stroke-width="10" stroke-linecap="round"/><circle cx="300" cy="306" r="11" fill="#FFE066" stroke="#5D4037" stroke-width="3"/><ellipse cx="300" cy="368" rx="46" ry="34" fill="#FFD1E6" opacity=".65"/>` },
        { id: 'tail', color: '#FFB347', d: P([408, 380], [492, 350], [504, 264], [468, 264], [458, 326], [402, 350]),
          inner: `<path d="M472 288 H496 M432 346 L444 366" stroke="#D9902E" stroke-width="5" stroke-linecap="round"/>` },
        { id: 'yarn', color: '#5DADE2', d: C(126, 368, 44),
          inner: `<path d="M90 356 Q126 336 164 358 M92 382 Q128 362 162 384 M112 326 Q130 368 110 408" fill="none" stroke="#fff" stroke-width="4" opacity=".6"/>` },
      ],
      deco: `<path d="M168 216 L202 222 M168 238 L202 234 M432 216 L398 222 M432 238 L398 234" stroke="#5D4037" stroke-width="4" stroke-linecap="round"/>` },

    { id: 'dino', name: '티라노 공룡', ico: '🦖',
      pieces: [
        { id: 'head', color: '#7ED957', d: R(288, 88, 158, 92, 28),
          inner: `<circle cx="348" cy="122" r="11" fill="#4A2540"/><circle cx="352" cy="118" r="3.5" fill="#fff"/><circle cx="422" cy="124" r="4" fill="#4A2540"/><path d="M366 154 H438" stroke="#5D4037" stroke-width="4.5" stroke-linecap="round"/><path d="M380 154 L388 166 L396 154 M406 154 L414 166 L422 154" fill="#fff"/>` },
        { id: 'neck', color: '#5FC97A', d: R(276, 180, 76, 66, 6),
          inner: `<rect x="318" y="184" width="30" height="58" rx="8" fill="#FFF59D" opacity=".8"/><path d="M276 202 L262 212 L276 222 Z" fill="#FFB347"/>` },
        { id: 'body', color: '#7ED957', d: R(194, 246, 194, 116, 28),
          inner: `<ellipse cx="326" cy="306" rx="52" ry="44" fill="#FFF59D" opacity=".8"/><circle cx="238" cy="284" r="14" fill="#4DB369"/><circle cx="262" cy="322" r="10" fill="#4DB369"/>` },
        { id: 'tail', color: '#5FC97A', d: P([194, 268], [84, 332], [194, 354]),
          inner: `<path d="M168 292 L182 324 M136 310 L146 334" stroke="#4DB369" stroke-width="6" stroke-linecap="round"/>` },
        { id: 'legL', group: 'leg', color: '#4DB369', d: R(218, 362, 56, 64, 14), inner: legInner(218) },
        { id: 'legR', group: 'leg', color: '#4DB369', d: R(314, 362, 56, 64, 14), inner: legInner(314) },
      ],
      deco: `<path d="M274 188 L260 198 L274 208 M194 256 L176 266 L194 276" fill="#FFB347"/>${SPARK(476, 118, 1.1)}` },

    { id: 'castle', name: '마법의 성', ico: '🏰',
      pieces: [
        { id: 'tL', group: 'sideTower', color: '#B57EDC', d: R(116, 196, 76, 220, 6), inner: towerInner(116) },
        { id: 'rL', group: 'sideRoof', color: '#5DADE2', d: P([104, 196], [154, 104], [204, 196]), inner: sideRoofInner(154) },
        { id: 'mid', color: '#FFE4EC', d: R(192, 248, 216, 168, 6),
          inner: `<path d="M254 416 V340 A46 46 0 0 1 346 340 V416 Z" fill="#FFB347" stroke="#5D4037" stroke-width="4.5"/><circle cx="330" cy="378" r="5" fill="#5D4037"/><rect x="212" y="274" width="30" height="38" rx="14" fill="#81D4FA" stroke="#5D4037" stroke-width="3"/><rect x="358" y="274" width="30" height="38" rx="14" fill="#81D4FA" stroke="#5D4037" stroke-width="3"/>` },
        { id: 'top', color: '#FF85B3', d: R(246, 154, 108, 94, 6),
          inner: `<circle cx="300" cy="202" r="24" fill="#FFF59D" stroke="#5D4037" stroke-width="4"/><path d="M300 184 L305 196 L317 196 L307 204 L311 216 L300 208 L289 216 L293 204 L283 196 L295 196 Z" fill="#FFB300"/>` },
        { id: 'rM', color: '#FF6B6B', d: P([230, 154], [300, 56], [370, 154]),
          inner: `<path d="M262 140 L300 84 L338 140" fill="none" stroke="#fff" stroke-width="5" opacity=".4"/><circle cx="300" cy="118" r="10" fill="#FFF59D"/>` },
        { id: 'tR', group: 'sideTower', color: '#B57EDC', d: R(408, 196, 76, 220, 6), inner: towerInner(408) },
        { id: 'rR', group: 'sideRoof', color: '#5DADE2', d: P([396, 196], [446, 104], [496, 196]), inner: sideRoofInner(446) },
      ],
      deco: `<path d="M300 56 V36" stroke="#5D4037" stroke-width="4"/><path d="M300 36 L328 43 L300 50 Z" fill="#FFE066"/>${SPARK(86, 128, 1.1)}${SPARK(516, 128, 1.1)}` },

    { id: 'icecream', name: '달콤 아이스크림', ico: '🍦',
      pieces: [
        { id: 'cone', color: '#E0A868', d: P([220, 294], [380, 294], [300, 456]),
          inner: `<path d="M242 306 L316 420 M274 304 L338 392 M312 304 L356 358 M358 306 L284 420 M326 304 L262 392 M288 304 L244 358" stroke="#B87B36" stroke-width="4" opacity=".6"/>` },
        { id: 's1', color: '#FF85B3', d: R(212, 230, 176, 64, 30),
          inner: `<path d="M236 258 Q256 278 276 258 T316 258 T356 258" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/><rect x="262" y="246" width="12" height="6" rx="3" fill="#FFE066"/><rect x="330" y="250" width="12" height="6" rx="3" fill="#5DADE2"/>` },
        { id: 's2', color: '#FFF3B0', d: R(226, 166, 148, 64, 30),
          inner: `<circle cx="268" cy="196" r="7" fill="#795548"/><circle cx="308" cy="206" r="6" fill="#795548"/><circle cx="336" cy="190" r="7" fill="#795548"/><path d="M248 182 H282" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/>` },
        { id: 's3', color: '#80ED99', d: R(244, 106, 112, 60, 28),
          inner: `<circle cx="276" cy="136" r="6" fill="#5D4037"/><circle cx="318" cy="130" r="7" fill="#5D4037"/><path d="M268 120 H298" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".65"/>` },
        { id: 'cherry', color: '#FF4D6D', d: C(300, 76, 28),
          inner: `<circle cx="290" cy="66" r="7" fill="#fff" opacity=".65"/><path d="M300 48 Q314 28 334 36" fill="none" stroke="#4DB369" stroke-width="5" stroke-linecap="round"/>` },
      ],
      deco: `${SPARK(162, 150, 1.1)}${SPARK(438, 188, 1.2)}${SPARK(408, 92, 0.9)}` },
  ];

  // 각 조각에 group(기본=id), bbox, 중심좌표(x, y) 자동 부착
  for (const t of window.PUZZLE_TEMPLATES) {
    for (const pc of t.pieces) {
      if (!pc.group) pc.group = pc.id;
      pc.bbox = window.calcPathBBox(pc.d);
      pc.x = pc.bbox.x + pc.bbox.w / 2;
      pc.y = pc.bbox.y + pc.bbox.h / 2;
    }
  }
})();
