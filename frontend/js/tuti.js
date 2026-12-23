/* Nusa Siaga — Tuti si Penyu, pemandu pemain.
   Satu gambar SVG yang bisa berganti ekspresi (mood), gerak sirip (pose), dan potongan (crop), supaya Tuti
   tampil sama di beranda, peta, misi, cerita 3D, animasi pulau, dan film penutup.

   window.SiagaTuti.svg({ mood, pose, crop, cls })
     mood : happy (senyum) | talk (bicara) | think (berpikir) | wow (kaget) | sad (khawatir) | proud (bangga)
     pose : wave (melambai) | rest (santai) | cheer (bersorak) | point (menunjuk ke kanan) | think (sirip di dagu)
     crop : full (seluruh badan) | bust (kepala dan bahu, untuk ukuran kecil) */
(() => {
  'use strict';

  const C = {
    ink: '#23263a', skin: '#93dd6f', skinD: '#5fb84c', belly: '#eef6bd', shell: '#3a9350', shellD: '#26703c',
    helmet: '#ffc928', helmetD: '#e8a512', vest: '#ff8a26', vestD: '#df6a0b', band: '#fff4d6',
    blush: '#ff9d94', tongue: '#ff7f7a', sea: '#1689ad', white: '#ffffff'
  };

  const EYES = {
    open: `<g class="tt-eyes"><ellipse cx="82" cy="86" rx="7.6" ry="9.4" fill="${C.ink}"/><circle cx="84.8" cy="82.2" r="3" fill="#fff"/><circle cx="79.6" cy="90" r="1.5" fill="#fff"/>
      <ellipse cx="118" cy="86" rx="7.6" ry="9.4" fill="${C.ink}"/><circle cx="120.8" cy="82.2" r="3" fill="#fff"/><circle cx="115.6" cy="90" r="1.5" fill="#fff"/></g>`,
    wide: `<g class="tt-eyes"><circle cx="82" cy="86" r="11" fill="#fff" stroke="${C.ink}" stroke-width="3"/><circle cx="83" cy="87" r="5.6" fill="${C.ink}"/><circle cx="85" cy="84.6" r="1.9" fill="#fff"/>
      <circle cx="118" cy="86" r="11" fill="#fff" stroke="${C.ink}" stroke-width="3"/><circle cx="117" cy="87" r="5.6" fill="${C.ink}"/><circle cx="119" cy="84.6" r="1.9" fill="#fff"/></g>`,
    up: `<g class="tt-eyes"><ellipse cx="82" cy="86" rx="8" ry="9.4" fill="${C.ink}"/><circle cx="85.6" cy="81" r="3.4" fill="#fff"/>
      <ellipse cx="118" cy="86" rx="8" ry="9.4" fill="${C.ink}"/><circle cx="121.6" cy="81" r="3.4" fill="#fff"/></g>`,
    smile: `<path d="M73 88 Q82 76 91 88 M109 88 Q118 76 127 88" stroke="${C.ink}" stroke-width="4.4"/>`
  };
  const line = d => `<path d="${d}" stroke="${C.ink}" stroke-width="3.6"/>`;
  const openMouth = `<path d="M85 101 Q100 106 115 101 Q114 118 100 118 Q86 118 85 101 Z" fill="${C.ink}" stroke="${C.ink}" stroke-width="3"/><path d="M92 114 Q100 107 108 114 Q104 117.4 100 117.4 Q96 117.4 92 114 Z" fill="${C.tongue}"/>`;
  const FACE = {
    happy: { eyes: EYES.open, brow: '', mouth: line('M87 103 Q100 114 113 103') },
    talk: { eyes: EYES.open, brow: '', mouth: openMouth },
    proud: { eyes: EYES.smile, brow: '', mouth: openMouth },
    think: { eyes: EYES.up, brow: line('M74 73 Q81 69 88 72 M111 69 Q119 65 126 71'), mouth: line('M94 107 Q102 103 109 107') },
    wow: { eyes: EYES.wide, brow: '', mouth: `<ellipse cx="100" cy="109" rx="6.4" ry="7.6" fill="${C.ink}"/>` },
    sad: { eyes: EYES.open, brow: line('M71 76 L87 71 M129 76 L113 71'), mouth: line('M90 109 Q100 101 110 109') }
  };

  // Sirip depan. Digambar menghadap ke luar dari bahu kiri (68,134) atau bahu kanan (132,134).
  const flip = (d, extra = '') => `<path d="${d}" fill="${C.skin}" stroke="${C.ink}" stroke-width="3.6"/>${extra}`;
  const spots = pts => pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.skinD}"/>`).join('');
  const LEFT = {
    down: `<g class="tt-l">${flip('M72 130 C50 136 34 158 32 184 C46 190 64 176 74 156 Z', spots([[46, 172, 3.6], [55, 160, 3], [44, 160, 2.2]]))}</g>`,
    up: `<g class="tt-l">${flip('M74 142 C52 136 30 112 24 82 C40 76 62 94 76 120 Z', spots([[38, 96, 3.6], [48, 108, 3], [36, 108, 2.2]]))}</g>`
  };
  const RIGHT = {
    down: `<g class="tt-r">${flip('M128 130 C150 136 166 158 168 184 C154 190 136 176 126 156 Z', spots([[154, 172, 3.6], [145, 160, 3], [156, 160, 2.2]]))}</g>`,
    up: `<g class="tt-r">${flip('M126 142 C148 136 170 112 176 82 C160 76 138 94 124 120 Z', spots([[162, 96, 3.6], [152, 108, 3], [164, 108, 2.2]]))}</g>`,
    point: `<g class="tt-r">${flip('M126 128 C146 120 172 122 192 134 C186 148 154 152 128 148 Z', spots([[172, 135, 3.4], [160, 138, 2.8], [161, 129, 2]]))}</g>`,
    chin: `<g class="tt-r">${flip('M130 152 C152 150 154 126 138 112 C128 104 112 108 110 118 C116 126 122 134 122 146 Z', spots([[138, 128, 3.2], [133, 138, 2.4]]))}</g>`
  };
  const POSE = {
    rest: [LEFT.down, RIGHT.down], wave: [LEFT.down, RIGHT.up], cheer: [LEFT.up, RIGHT.up],
    point: [LEFT.down, RIGHT.point], think: [LEFT.down, RIGHT.chin]
  };

  const SHELL = `<path d="M100 108 C60 108 38 136 38 164 C38 194 62 210 100 210 C138 210 162 194 162 164 C162 136 140 108 100 108 Z" fill="${C.shell}" stroke="${C.ink}" stroke-width="3.6"/>
    <path d="M44 146 L60 152 L58 178 L44 184 M156 146 L140 152 L142 178 L156 184 M60 152 L68 136 M140 152 L132 136 M58 178 L70 196 M142 178 L130 196" stroke="${C.shellD}" stroke-width="3.6"/>`;
  const FEET = `<ellipse cx="74" cy="208" rx="19" ry="11" fill="${C.skin}" stroke="${C.ink}" stroke-width="3.6"/><ellipse cx="126" cy="208" rx="19" ry="11" fill="${C.skin}" stroke="${C.ink}" stroke-width="3.6"/>`;
  const BODY = `<path d="M70 126 C62 150 62 184 74 202 Q100 212 126 202 C138 184 138 150 130 126 Z" fill="${C.belly}" stroke="${C.ink}" stroke-width="3.6"/>`;
  // Rompi pelampung: pita terang di dada, gesper, dan peluit.
  const VEST = `<path d="M68 128 C76 121 88 122 93 127 L100 141 L107 127 C112 122 124 121 132 128 C138 146 138 168 134 184 Q100 196 66 184 C62 168 62 146 68 128 Z" fill="${C.vest}" stroke="${C.ink}" stroke-width="3.6"/>
    <path d="M64.5 157 Q100 168 135.5 157 V169 Q100 180 64.5 169 Z" fill="${C.band}"/><path d="M64.5 157 Q100 168 135.5 157 M64.5 169 Q100 180 135.5 169" stroke="${C.vestD}" stroke-width="2.4"/>
    <path d="M100 141 V190" stroke="${C.ink}" stroke-width="3"/><rect x="91" y="146" width="18" height="10" rx="3" fill="${C.ink}"/><rect x="95" y="149" width="10" height="4" rx="1.6" fill="${C.helmet}"/>
    <path d="M84 126 C84 138 80 144 79 148" stroke="${C.ink}" stroke-width="2.6"/><path d="M71 150 H84 V156 C84 160 78 162 74 160 C70 158 69 154 71 150 Z" fill="${C.white}" stroke="${C.ink}" stroke-width="2.6"/>`;
  const HEAD = `<path d="M53 84 C53 52 76 38 100 38 C124 38 147 52 147 84 C147 108 126 122 100 122 C74 122 53 108 53 84 Z" fill="${C.skin}" stroke="${C.ink}" stroke-width="3.6"/>
    ${spots([[60, 88, 3], [64, 98, 2.2], [140, 88, 3], [136, 98, 2.2]])}
    <ellipse cx="70" cy="101" rx="7" ry="4.4" fill="${C.blush}"/><ellipse cx="130" cy="101" rx="7" ry="4.4" fill="${C.blush}"/>
    <path d="M96.6 95.4 v.2 M103.4 95.4 v.2" stroke="${C.ink}" stroke-width="3"/>`;
  // Helm kuning dengan lambang ombak Nusa Siaga.
  const HELMET = `<path d="M55 66 C54 20 78 8 100 8 C122 8 146 20 145 66 Z" fill="${C.helmet}" stroke="${C.ink}" stroke-width="3.6"/>
    <path d="M132 22 C140 32 142 46 142 62 H128 C130 46 128 32 122 14 Z" fill="${C.helmetD}"/>
    <path d="M46 66 C46 59 52 58 58 58 H142 C148 58 154 59 154 66 C154 73 148 73 142 72 Q100 64 58 72 C52 73 46 73 46 66 Z" fill="${C.helmet}" stroke="${C.ink}" stroke-width="3.6"/>
    <circle cx="100" cy="35" r="14" fill="${C.white}" stroke="${C.ink}" stroke-width="3"/>
    <path d="M89.6 40.4 C92 31 99 27 105 30.4 C101.6 31 100.6 35.6 104 37.4 C106.6 38.6 109 37.4 110.4 40.4 C108 44.8 104 46.8 100 46.8 C95.4 46.8 91.4 44.4 89.6 40.4 Z" fill="${C.sea}"/>`;

  function svg({ mood = 'happy', pose = 'wave', crop = 'full', cls = '' } = {}) {
    const f = FACE[mood] || FACE.happy;
    const [l, r] = POSE[pose] || POSE.rest;
    const chin = pose === 'think';
    const box = crop === 'bust' ? '34 0 132 132' : '4 0 192 224';
    const shadow = crop === 'bust' ? '' : `<ellipse cx="100" cy="215" rx="62" ry="7" fill="${C.ink}" opacity=".16" stroke="none"/>`;
    return `<svg class="tuti tuti-${crop} ${cls}" viewBox="${box}" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
      ${shadow}${SHELL}${FEET}${BODY}${l}${chin ? '' : r}${VEST}
      <g class="tt-head">${HEAD}${f.brow}${f.eyes}${f.mouth}${HELMET}</g>${chin ? r : ''}</svg>`;
  }

  window.SiagaTuti = { svg, moods: Object.keys(FACE), poses: Object.keys(POSE) };
})();
