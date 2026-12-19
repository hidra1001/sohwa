/* 소화 놀이터 — 그림책 퀄리티 색칠공부 도안(12종 PNG), 점 잇기(10종), 원목 모양 퍼즐(10종) */
(function () {
  window.COLORING_PAGES = [
    /* 동물 */
    { id: 'cat',       name: '아기 고양이', cat: 'animal',  ico: '🐱', img: 'img/coloring/cat.png' },
    { id: 'dino',      name: '티라노 공룡', cat: 'animal',  ico: '🦖', img: 'img/coloring/dino.png' },
    { id: 'whale',     name: '무지개 고래', cat: 'animal',  ico: '🐳', img: 'img/coloring/whale.png' },
    /* 환상 */
    { id: 'unicorn',   name: '날개 유니콘', cat: 'fantasy', ico: '🦄', img: 'img/coloring/unicorn.png' },
    { id: 'castle',    name: '마법의 성',   cat: 'fantasy', ico: '🏰', img: 'img/coloring/castle.png' },
    { id: 'mermaid',   name: '인어공주',    cat: 'fantasy', ico: '🧜', img: 'img/coloring/mermaid.png' },
    /* 탈것 */
    { id: 'rocket',    name: '우주 로켓',   cat: 'vehicle', ico: '🚀', img: 'img/coloring/rocket.png' },
    { id: 'firetruck', name: '멍멍 소방차', cat: 'vehicle', ico: '🚒', img: 'img/coloring/firetruck.png' },
    { id: 'train',     name: '칙칙 기차',   cat: 'vehicle', ico: '🚂', img: 'img/coloring/train.png' },
    /* 일상 */
    { id: 'cake',      name: '생일 케이크', cat: 'daily',   ico: '🎂', img: 'img/coloring/cake.png' },
    { id: 'icecream',  name: '아이스크림차', cat: 'daily',  ico: '🍦', img: 'img/coloring/icecream.png' },
    { id: 'butterfly', name: '요정 나비',   cat: 'daily',   ico: '🦋', img: 'img/coloring/butterfly.png' },
  ];

  /* ── 점 잇기 (10종 · 안전 여백 x∈[75..525] y∈[78..405] · 최소 점간격 50px+ · 그림책 revealSvg) ── */
  const SPARK = (x, y, s = 1) => `<path d="M${x} ${y - 12 * s} Q${x} ${y} ${x + 12 * s} ${y} Q${x} ${y} ${x} ${y + 12 * s} Q${x} ${y} ${x - 12 * s} ${y} Q${x} ${y} ${x} ${y - 12 * s} Z" fill="#FFF8B8" stroke="#FFB300" stroke-width="1.5"/>`;
  const HALO = (cx, cy, r, c) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}" opacity=".45"/>`;
  window.DOT_TEMPLATES = [
    { id: 'star', name: '반짝 별', ico: '⭐', colorId: 'unicorn', closed: true, fill: '#FFE66D',
      pts: [[300,82],[344,174],[444,186],[370,256],[394,358],[300,308],[206,358],[230,256],[156,186],[256,174]],
      revealSvg: `<defs><radialGradient id="ds-star" cx="45%" cy="35%" r="65%"><stop offset="0%" stop-color="#FFFDE7"/><stop offset="55%" stop-color="#FFD54F"/><stop offset="100%" stop-color="#FF9800"/></radialGradient></defs>
        ${HALO(300, 232, 168, '#FFF3B0')}
        <path d="M300 82 L344 174 L444 186 L370 256 L394 358 L300 308 L206 358 L230 256 L156 186 L256 174 Z" fill="url(#ds-star)" stroke="#6D4C41" stroke-width="8" stroke-linejoin="round"/>
        <path d="M294 114 L268 178" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".55"/>
        <ellipse cx="246" cy="242" rx="17" ry="10" fill="#FF8A80" opacity=".6"/><ellipse cx="354" cy="242" rx="17" ry="10" fill="#FF8A80" opacity=".6"/>
        <circle cx="270" cy="216" r="11" fill="#4A2540"/><circle cx="330" cy="216" r="11" fill="#4A2540"/>
        <circle cx="274" cy="211" r="4" fill="#fff"/><circle cx="334" cy="211" r="4" fill="#fff"/>
        <path d="M280 248 Q300 270 320 248" fill="none" stroke="#4A2540" stroke-width="6" stroke-linecap="round"/>
        ${SPARK(146, 114, 1.3)}${SPARK(458, 118, 1.15)}${SPARK(474, 332, 1.2)}${SPARK(126, 326, 1.05)}` },
    { id: 'house', name: '예쁜 집', ico: '🏠', colorId: 'castle', closed: true, fill: '#FFE4EC',
      pts: [[300,86],[470,198],[414,198],[414,396],[336,396],[336,312],[264,312],[264,396],[186,396],[186,198],[130,198]],
      revealSvg: `<defs><linearGradient id="ds-house-roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FF85A1"/><stop offset="100%" stop-color="#E8406F"/></linearGradient></defs>
        ${HALO(300, 240, 174, '#D4F1FF')}
        <ellipse cx="300" cy="396" rx="224" ry="22" fill="#8CE977" stroke="#4DB369" stroke-width="4"/>
        <rect x="366" y="96" width="38" height="68" rx="6" fill="#C68B59" stroke="#5B2A4E" stroke-width="6"/>
        <rect x="186" y="198" width="228" height="198" rx="10" fill="#FFF2CC" stroke="#5B2A4E" stroke-width="7"/>
        <path d="M124 200 L300 82 L476 200 Z" fill="url(#ds-house-roof)" stroke="#5B2A4E" stroke-width="7" stroke-linejoin="round"/>
        <circle cx="300" cy="148" r="18" fill="#FFF8B8" stroke="#5B2A4E" stroke-width="4"/>
        <path d="M264 396 V318 Q300 282 336 318 V396 Z" fill="#FFB347" stroke="#5B2A4E" stroke-width="6"/>
        <circle cx="322" cy="356" r="5.5" fill="#5B2A4E"/>
        <rect x="204" y="232" width="46" height="46" rx="10" fill="#81D4FA" stroke="#5B2A4E" stroke-width="5"/>
        <rect x="350" y="232" width="46" height="46" rx="10" fill="#81D4FA" stroke="#5B2A4E" stroke-width="5"/>
        <path d="M227 232 V278 M204 255 H250 M373 232 V278 M350 255 H396" stroke="#fff" stroke-width="3.5"/>
        <circle cx="122" cy="108" r="30" fill="#FFE066" stroke="#FFB300" stroke-width="4"/>
        <circle cx="404" cy="76" r="11" fill="#fff" opacity=".85"/><circle cx="426" cy="64" r="9" fill="#fff" opacity=".75"/>
        ${SPARK(492, 124, 1.05)}` },
    { id: 'fish', name: '물고기', ico: '🐟', colorId: 'whale', closed: true, fill: '#8CD8FF',
      pts: [[108,240],[186,158],[312,134],[408,196],[492,132],[476,240],[492,348],[408,284],[312,346],[186,322]],
      revealSvg: `<defs><linearGradient id="ds-fish" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#80D8FF"/><stop offset="55%" stop-color="#40C4FF"/><stop offset="100%" stop-color="#536DFE"/></linearGradient></defs>
        ${HALO(300, 240, 174, '#E1F5FE')}
        <path d="M250 144 Q290 88 334 148 Z" fill="#FFE66D" stroke="#4A2540" stroke-width="6" stroke-linejoin="round"/>
        <path d="M258 336 Q294 388 332 336 Z" fill="#7ED957" stroke="#4A2540" stroke-width="6" stroke-linejoin="round"/>
        <path d="M402 240 L496 128 Q476 240 496 352 Z" fill="#FF85B3" stroke="#4A2540" stroke-width="7" stroke-linejoin="round"/>
        <path d="M104 240 Q180 124 328 134 Q422 150 422 240 Q422 330 328 346 Q180 356 104 240 Z" fill="url(#ds-fish)" stroke="#4A2540" stroke-width="7"/>
        <path d="M256 146 Q312 184 256 240 Q312 296 256 334" fill="none" stroke="#FFE66D" stroke-width="10" stroke-linecap="round"/>
        <path d="M318 156 Q360 198 318 240 Q360 282 318 324" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".55"/>
        <circle cx="182" cy="218" r="16" fill="#fff" stroke="#4A2540" stroke-width="4"/><circle cx="179" cy="218" r="8" fill="#4A2540"/><circle cx="183" cy="213" r="3.5" fill="#fff"/>
        <ellipse cx="212" cy="252" rx="14" ry="8" fill="#FF85B3" opacity=".65"/>
        <path d="M128 258 Q152 278 174 262" fill="none" stroke="#4A2540" stroke-width="5" stroke-linecap="round"/>
        <circle cx="88" cy="184" r="13" fill="#fff" opacity=".75" stroke="#4FC3F7" stroke-width="3"/><circle cx="106" cy="144" r="9" fill="#fff" opacity=".7" stroke="#4FC3F7" stroke-width="3"/>
        ${SPARK(458, 98, 1.0)}` },
    { id: 'heart', name: '사랑 하트', ico: '💗', colorId: 'cake', closed: true, fill: '#FF9EC7',
      pts: [[300,152],[364,92],[440,114],[472,188],[442,272],[376,342],[300,398],[224,342],[158,272],[128,188],[160,114],[236,92]],
      revealSvg: `<defs><radialGradient id="ds-ht" cx="38%" cy="32%" r="70%"><stop offset="0%" stop-color="#FFD6E7"/><stop offset="52%" stop-color="#FF5FA2"/><stop offset="100%" stop-color="#E82C77"/></radialGradient></defs>
        ${HALO(300, 244, 170, '#FFE4F0')}
        <path d="M300 402 C132 292 98 168 182 106 C236 68 282 108 300 150 C318 108 364 68 418 106 C502 168 468 292 300 402 Z" fill="url(#ds-ht)" stroke="#5B2A4E" stroke-width="8"/>
        <path d="M178 156 Q202 120 236 128" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".7"/>
        <ellipse cx="226" cy="240" rx="18" ry="10" fill="#fff" opacity=".45"/><ellipse cx="374" cy="240" rx="18" ry="10" fill="#fff" opacity=".45"/>
        <circle cx="254" cy="218" r="12" fill="#4A2540"/><circle cx="346" cy="218" r="12" fill="#4A2540"/>
        <circle cx="258" cy="213" r="4" fill="#fff"/><circle cx="350" cy="213" r="4" fill="#fff"/>
        <path d="M276 250 Q300 274 324 250" fill="none" stroke="#4A2540" stroke-width="6" stroke-linecap="round"/>
        ${SPARK(116, 130, 1.3)}${SPARK(484, 132, 1.25)}${SPARK(452, 344, 1.1)}${SPARK(146, 348, 0.95)}` },
    { id: 'rocket', name: '우주 로켓', ico: '🚀', colorId: 'rocket', closed: true, fill: '#D5C6FF',
      pts: [[300,82],[362,158],[362,258],[432,334],[362,324],[344,398],[300,350],[256,398],[238,324],[168,334],[238,258],[238,158]],
      revealSvg: `<defs><linearGradient id="ds-rk" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#fff"/><stop offset="52%" stop-color="#EDE7F6"/><stop offset="100%" stop-color="#C5CAE9"/></linearGradient></defs>
        ${HALO(300, 240, 174, '#EDE7F6')}
        <path d="M256 336 Q252 384 300 412 Q348 384 344 336 Z" fill="#FF9800" stroke="#E65100" stroke-width="4"/>
        <path d="M276 336 Q276 370 300 392 Q324 370 324 336 Z" fill="#FFF176"/>
        <path d="M238 248 L162 338 L240 324 Z M362 248 L438 338 L360 324 Z" fill="#FF5F7E" stroke="#4A2540" stroke-width="7" stroke-linejoin="round"/>
        <path d="M238 158 L300 76 L362 158 V332 H238 Z" fill="url(#ds-rk)" stroke="#4A2540" stroke-width="7" stroke-linejoin="round"/>
        <path d="M238 158 L300 76 L362 158 Z" fill="#FF5F7E" stroke="#4A2540" stroke-width="7" stroke-linejoin="round"/>
        <circle cx="300" cy="218" r="36" fill="#81D4FA" stroke="#4A2540" stroke-width="7"/>
        <circle cx="288" cy="206" r="9" fill="#fff" opacity=".8"/>
        <rect x="260" y="286" width="80" height="16" rx="8" fill="#FFE066" stroke="#4A2540" stroke-width="3.5"/>
        ${SPARK(136, 124, 1.3)}${SPARK(468, 134, 1.2)}${SPARK(462, 246, 0.95)}<circle cx="152" cy="230" r="9" fill="#FFB347"/>` },
    { id: 'butterfly', name: '요정 나비', ico: '🦋', colorId: 'butterfly', closed: true, fill: '#FFB7E2',
      pts: [[300,196],[226,96],[122,126],[112,228],[188,268],[156,364],[242,396],[300,316],[358,396],[444,364],[412,268],[488,228],[478,126],[374,96]],
      revealSvg: `<defs><linearGradient id="ds-bf" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FF80AB"/><stop offset="50%" stop-color="#EA80FC"/><stop offset="100%" stop-color="#80D8FF"/></linearGradient></defs>
        ${HALO(300, 244, 178, '#FCE4EC')}
        <path d="M286 208 Q202 74 116 130 Q74 186 126 250 Q176 284 282 246 Z" fill="url(#ds-bf)" stroke="#4A2540" stroke-width="7"/>
        <path d="M314 208 Q398 74 484 130 Q526 186 474 250 Q424 284 318 246 Z" fill="url(#ds-bf)" stroke="#4A2540" stroke-width="7"/>
        <path d="M282 256 Q164 264 146 352 Q156 410 238 394 Q278 378 286 296 Z" fill="#FFE082" stroke="#4A2540" stroke-width="7"/>
        <path d="M318 256 Q436 264 454 352 Q444 410 362 394 Q322 378 314 296 Z" fill="#FFE082" stroke="#4A2540" stroke-width="7"/>
        <circle cx="176" cy="182" r="24" fill="#fff" opacity=".68"/><circle cx="424" cy="182" r="24" fill="#fff" opacity=".68"/>
        <circle cx="206" cy="332" r="18" fill="#80D8FF" opacity=".7"/><circle cx="394" cy="332" r="18" fill="#80D8FF" opacity=".7"/>
        <ellipse cx="300" cy="264" rx="22" ry="80" fill="#7E57C2" stroke="#4A2540" stroke-width="6"/>
        <circle cx="300" cy="160" r="26" fill="#7E57C2" stroke="#4A2540" stroke-width="6"/>
        <circle cx="290" cy="156" r="4.5" fill="#fff"/><circle cx="310" cy="156" r="4.5" fill="#fff"/>
        <path d="M285 136 Q262 84 240 84 M315 136 Q338 84 360 84" fill="none" stroke="#4A2540" stroke-width="5" stroke-linecap="round"/>
        ${SPARK(110, 92, 1.0)}${SPARK(490, 92, 1.0)}` },
    { id: 'crown', name: '반짝 왕관', ico: '👑', colorId: 'castle', closed: true, fill: '#FFD93D',
      pts: [[122,366],[98,176],[202,248],[300,112],[398,248],[502,176],[478,366],[392,388],[300,394],[208,388]],
      revealSvg: `<defs><linearGradient id="ds-cr" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFF59D"/><stop offset="55%" stop-color="#FFD54F"/><stop offset="100%" stop-color="#FFA000"/></linearGradient></defs>
        ${HALO(300, 250, 174, '#FFF8E1')}
        <path d="M122 366 L98 176 L202 248 L300 108 L398 248 L502 176 L478 366 Q300 404 122 366 Z" fill="url(#ds-cr)" stroke="#5B2A4E" stroke-width="8" stroke-linejoin="round"/>
        <circle cx="98" cy="168" r="16" fill="#FF85B3" stroke="#5B2A4E" stroke-width="5"/>
        <circle cx="300" cy="100" r="20" fill="#80D8FF" stroke="#5B2A4E" stroke-width="5"/>
        <circle cx="502" cy="168" r="16" fill="#FF85B3" stroke="#5B2A4E" stroke-width="5"/>
        <circle cx="300" cy="306" r="28" fill="#FF5FA2" stroke="#5B2A4E" stroke-width="5"/><circle cx="290" cy="296" r="7" fill="#fff" opacity=".6"/>
        <circle cx="198" cy="316" r="18" fill="#40C4FF" stroke="#5B2A4E" stroke-width="5"/>
        <circle cx="402" cy="316" r="18" fill="#7ED957" stroke="#5B2A4E" stroke-width="5"/>
        ${SPARK(154, 114, 1.15)}${SPARK(446, 114, 1.15)}` },
    { id: 'tree', name: '사과 나무', ico: '🌳', colorId: 'butterfly', closed: true, fill: '#8DE971',
      pts: [[258,398],[258,312],[166,298],[126,226],[172,154],[242,122],[300,82],[358,122],[428,154],[474,226],[434,298],[342,312],[342,398]],
      revealSvg: `${HALO(300, 240, 174, '#E8F5E9')}
        <ellipse cx="300" cy="398" rx="190" ry="18" fill="#8CE977" stroke="#4DB369" stroke-width="3.5"/>
        <rect x="258" y="286" width="84" height="114" rx="16" fill="#A16E4B" stroke="#4A2540" stroke-width="7"/>
        <circle cx="206" cy="236" r="82" fill="#66BB6A" stroke="#4A2540" stroke-width="7"/>
        <circle cx="394" cy="236" r="82" fill="#66BB6A" stroke="#4A2540" stroke-width="7"/>
        <circle cx="300" cy="166" r="92" fill="#81C784" stroke="#4A2540" stroke-width="7"/>
        <circle cx="222" cy="216" r="19" fill="#FF5252" stroke="#4A2540" stroke-width="4"/><circle cx="215" cy="209" r="4.5" fill="#fff" opacity=".8"/>
        <circle cx="364" cy="242" r="19" fill="#FF5252" stroke="#4A2540" stroke-width="4"/><circle cx="357" cy="235" r="4.5" fill="#fff" opacity=".8"/>
        <circle cx="310" cy="144" r="19" fill="#FF5252" stroke="#4A2540" stroke-width="4"/><circle cx="303" cy="137" r="4.5" fill="#fff" opacity=".8"/>
        ${SPARK(118, 108, 1.0)}${SPARK(482, 118, 1.0)}` },
    { id: 'cat', name: '고양이 얼굴', ico: '🐱', colorId: 'cat', closed: true, fill: '#FFE2B5',
      pts: [[184,198],[180,94],[260,144],[340,144],[420,94],[416,198],[442,276],[402,354],[300,388],[198,354],[158,276]],
      revealSvg: `${HALO(300, 244, 174, '#FFF3E0')}
        <path d="M184 204 L180 90 L264 144 Z M416 204 L420 90 L336 144 Z" fill="#FFD194" stroke="#4A2540" stroke-width="7" stroke-linejoin="round"/>
        <path d="M198 184 L196 118 L242 152 Z M402 184 L404 118 L358 152 Z" fill="#FF9EC7"/>
        <ellipse cx="300" cy="266" rx="134" ry="118" fill="#FFE0B2" stroke="#4A2540" stroke-width="7"/>
        <path d="M286 150 V176 M268 154 L274 174 M332 154 L326 174" stroke="#FFB74D" stroke-width="8" stroke-linecap="round"/>
        <ellipse cx="222" cy="288" rx="20" ry="11" fill="#FF85B3" opacity=".65"/><ellipse cx="378" cy="288" rx="20" ry="11" fill="#FF85B3" opacity=".65"/>
        <circle cx="246" cy="244" r="14" fill="#4A2540"/><circle cx="354" cy="244" r="14" fill="#4A2540"/>
        <circle cx="250" cy="238" r="5" fill="#fff"/><circle cx="358" cy="238" r="5" fill="#fff"/>
        <path d="M286 268 L314 268 L300 284 Z" fill="#FF5FA2"/>
        <path d="M270 298 Q285 316 300 294 Q315 316 330 298" fill="none" stroke="#4A2540" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M128 256 L196 266 M126 280 L194 278 M472 256 L404 266 M474 280 L406 278" stroke="#4A2540" stroke-width="4.5" stroke-linecap="round"/>
        ${SPARK(474, 114, 1.0)}` },
    { id: 'dino', name: '귀요미 공룡', ico: '🦖', colorId: 'dino', closed: true, fill: '#A8E890',
      pts: [[108,352],[168,284],[216,178],[292,98],[402,98],[448,158],[384,190],[342,232],[386,296],[362,394],[286,396],[238,352],[184,398]],
      revealSvg: `${HALO(300, 246, 174, '#E8F5E9')}
        <ellipse cx="300" cy="398" rx="196" ry="18" fill="#8CE977" stroke="#4DB369" stroke-width="3.5"/>
        <path d="M222 182 L202 194 L220 208 M212 222 L190 236 L210 250 M198 264 L176 280 L198 294" fill="#FFB347" stroke="#4A2540" stroke-width="4" stroke-linejoin="round"/>
        <path d="M104 352 Q158 288 214 276 L226 180 Q236 96 340 96 Q448 96 448 158 Q444 192 382 192 L346 198 L342 232 Q396 270 374 394 H280 Q242 360 208 376 Q152 406 104 352 Z" fill="#81C784" stroke="#4A2540" stroke-width="7" stroke-linejoin="round"/>
        <path d="M336 226 Q380 278 358 386 H312 Q314 310 336 226 Z" fill="#FFF59D"/>
        <circle cx="348" cy="138" r="14" fill="#4A2540"/><circle cx="352" cy="133" r="4.5" fill="#fff"/>
        <ellipse cx="378" cy="160" rx="11" ry="6" fill="#FF85B3" opacity=".55"/>
        <circle cx="272" cy="272" r="17" fill="#66BB6A"/><circle cx="256" cy="322" r="13" fill="#66BB6A"/>
        <path d="M362 174 Q404 182 436 164" fill="none" stroke="#4A2540" stroke-width="5" stroke-linecap="round"/>
        ${SPARK(474, 108, 1.05)}` },
  ];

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
