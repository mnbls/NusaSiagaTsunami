/* Nusa Siaga — gambar dunia game: perahu Tuti, awan, cakrawala, dan jalan setapak di bukit.
   Semua berupa SVG warna rata tanpa gradasi. Benda dekat memakai garis tinta, benda jauh tidak.

   window.SiagaWorld.boat({ flags, captain, tuti })  perahu besar di beranda
   window.SiagaWorld.boatMini()                      penanda posisi di peta
   window.SiagaWorld.cloud(cls), .horizon()          langit
   window.SiagaWorld.trail(points, cls)              garis rute lewat titik persen (peta)
   window.SiagaWorld.hill(points, tall)              bukit dan jalan setapak halaman pulau
   window.SiagaWorld.flag(color, cls)                bendera pulau tuntas */
(() => {
  'use strict';

  const C = {
    ink: '#23263a', cream: '#fff4dc', white: '#ffffff', yellow: '#ffc93c', blue: '#2b5fa8', red: '#d9473f',
    wood: '#b9793f', woodD: '#8a5429', grey: '#c9ccd8', leaf: '#6fc65a', leafD: '#419447', sand: '#ffdf9e', sandD: '#efc26f'
  };
  // Warna bendera tiap pulau, sama dengan lis di tokens.css.
  const LIVERY = {
    basic: '#f5b72c', sim: '#46a6e8', struct: '#e2714f', nonstruct: '#9379de',
    response: '#35b267', recovery: '#1fb3a6', history: '#dd6793', final: '#3a5fb8'
  };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const r1 = n => Math.round(n * 10) / 10;
  const svg = (box, body, cls = '', extra = '') => `<svg class="${cls}" viewBox="${box}" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" ${extra}>${body}</svg>`;

  /* ----- Perahu ----- */
  // Bibir perahu dari buritan (kiri) ke haluan (kanan): dua kurva Bezier. Motif dan lis mengikuti kurva ini.
  const RAIL = [[[44, 268], [96, 360], [196, 418], [322, 420]], [[322, 420], [452, 418], [556, 352], [606, 236]]];
  const railPath = 'M44 268 C96 360 196 418 322 420 C452 418 556 352 606 236';
  const hull = `${railPath} C604 360 566 486 470 566 H180 C92 500 46 390 44 268 Z`;
  function bez([a, b, c, d], t) {
    const u = 1 - t;
    const f = k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k];
    const g = k => 3 * u * u * (b[k] - a[k]) + 6 * u * t * (c[k] - b[k]) + 3 * t * t * (d[k] - c[k]);
    const x = f(0), y = f(1), dx = g(0), dy = g(1), n = Math.hypot(dx, dy) || 1;
    return { x, y, nx: -dy / n, ny: dx / n, tx: dx / n, ty: dy / n };
  }
  // Motif tumpal: deretan segitiga di lambung, seperti pada kain dan perahu Nusantara.
  function tumpal() {
    const pts = [];
    RAIL.forEach(seg => { for (let i = 0; i < 60; i++) pts.push(bez(seg, i / 60)); });
    let out = '', walk = 0, n = 0;
    for (let i = 1; i < pts.length; i++) {
      walk += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      if (walk < 25) continue;
      walk = 0;
      const p = pts[i], lo = 36, hi = 12, w = 11.5;
      const at = (off, side) => `${r1(p.x + p.nx * off + p.tx * side)} ${r1(p.y + p.ny * off + p.ty * side)}`;
      out += `<path d="M${at(lo, -w)} L${at(hi, 0)} L${at(lo, w)} Z" fill="${n++ % 2 ? C.white : C.yellow}"/>`;
    }
    return out;
  }
  const TUMPAL = tumpal();

  // Tali bendera: kurva kuadrat yang sedikit melendut. Bendera menyala setelah pulaunya tuntas.
  function pennants(from, to, sag, ids, flags) {
    const cx = (from[0] + to[0]) / 2, cy = (from[1] + to[1]) / 2 + sag;
    const at = t => [(1 - t) ** 2 * from[0] + 2 * (1 - t) * t * cx + t * t * to[0], (1 - t) ** 2 * from[1] + 2 * (1 - t) * t * cy + t * t * to[1]];
    const len = Math.hypot(to[0] - from[0], to[1] - from[1]);
    const half = 21 / len;
    const rope = `<path d="M${from.join(' ')} Q${r1(cx)} ${r1(cy)} ${to.join(' ')}" stroke="${C.ink}" stroke-width="3"/>`;
    return rope + ids.map((id, i) => {
      const t = (i + .62) / (ids.length + .24);
      const a = at(t - half), b = at(t + half), m = at(t);
      const on = !!(flags && flags[id]);
      return `<path class="pn ${on ? 'on' : ''}" style="--i:${i}" d="M${r1(a[0])} ${r1(a[1])} L${r1(b[0])} ${r1(b[1])} L${r1(m[0])} ${r1(m[1] + 50)} Z" fill="${on ? LIVERY[id] : C.white}" stroke="${C.ink}" stroke-width="3"/>`;
    }).join('');
  }

  function flag(x, y, k = 1) {
    return `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0 C14 -6 26 6 40 1 S58 -3 64 0 V22 C58 19 50 18 40 23 S14 16 0 22 Z" fill="${C.red}"/>
      <path d="M0 22 C14 16 26 28 40 23 S58 19 64 22 V44 C58 41 50 40 40 45 S14 38 0 44 Z" fill="${C.white}"/>
      <path d="M0 0 C14 -6 26 6 40 1 S58 -3 64 0 V44 C58 41 50 40 40 45 S14 38 0 44 Z" stroke="${C.ink}" stroke-width="${3 / k}"/></g>`;
  }

  function boat({ flags = {}, captain = '', tuti = '' } = {}) {
    const name = captain ? `Kapten ${captain}` : 'Nusa Siaga';
    const fs = Math.min(36, 520 / Math.max(10, name.length));
    const body = `
      <defs><clipPath id="bt-hull"><path d="${hull}"/></clipPath></defs>
      <path d="M58 282 C130 350 226 382 322 384 C436 382 536 338 592 258" stroke="${C.ink}" stroke-width="17"/><path d="M58 282 C130 350 226 382 322 384 C436 382 536 338 592 258" stroke="${C.wood}" stroke-width="10"/>
      <path d="M214 430 V20" stroke="${C.ink}" stroke-width="17"/><path d="M214 430 V20" stroke="${C.wood}" stroke-width="10"/>
      ${pennants([50, 244], [212, 84], 12, ['basic', 'sim', 'struct'], flags)}
      ${pennants([216, 84], [606, 200], 12, ['nonstruct', 'response', 'recovery', 'history', 'final'], flags)}
      <circle cx="214" cy="16" r="7" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>
      ${flag(219, 24)}
      <g class="bt-kentongan"><path d="M214 262 L172 254 V270" stroke="${C.ink}" stroke-width="4"/>
        <rect x="156" y="270" width="32" height="74" rx="13" fill="${C.wood}" stroke="${C.ink}" stroke-width="3.6"/><path d="M172 286 V328" stroke="${C.ink}" stroke-width="7"/><path d="M158 280 H186 M158 335 H186" stroke="${C.yellow}" stroke-width="4"/></g>
      <g class="bt-tuti">${tuti}</g>
      <path d="${hull}" fill="${C.cream}"/>
      <g clip-path="url(#bt-hull)">
        <path d="${railPath}" stroke="${C.red}" stroke-width="124"/><path d="${railPath}" stroke="${C.white}" stroke-width="98"/>
        <path d="${railPath}" stroke="${C.blue}" stroke-width="84"/>${TUMPAL}
        <path d="${railPath}" stroke="${C.yellow}" stroke-width="20"/>
      </g>
      <path d="${hull}" stroke="${C.ink}" stroke-width="4"/>
      <path d="M50 276 C40 254 34 232 34 210 C34 198 48 196 50 208 C52 232 58 252 70 272 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/>
      <path d="M592 262 C604 240 610 216 610 190 C612 176 630 178 628 194 C626 232 620 262 606 292 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/>
      <g transform="rotate(-34 536 430)"><path d="M508 430 C518 414 554 414 564 430 C554 446 518 446 508 430 Z" fill="${C.white}" stroke="${C.ink}" stroke-width="4"/><circle cx="538" cy="430" r="8.4" fill="${C.ink}"/><circle cx="541" cy="427" r="2.6" fill="#fff"/></g>
      <g><circle cx="128" cy="438" r="35" stroke="${C.ink}" stroke-width="25"/><circle cx="128" cy="438" r="35" stroke="${C.white}" stroke-width="18"/><circle cx="128" cy="438" r="35" stroke="${C.red}" stroke-width="18" stroke-dasharray="27.5 27.5" stroke-dashoffset="13" stroke-linecap="butt"/></g>
      <text x="336" y="530" text-anchor="middle" font-family="Lilita One, sans-serif" font-size="${r1(fs)}" fill="${C.blue}">${esc(name)}</text>`;
    return svg('10 0 640 580', body, 'boat');
  }

  // Perahu kecil untuk menandai posisi pemain di peta.
  function boatMini(tuti = '') {
    return svg('0 0 120 104', `
      <path d="M44 78 V8" stroke="${C.ink}" stroke-width="4"/>${flag(45, 9, .5)}
      ${tuti}
      <path d="M6 56 C22 74 40 80 62 80 C86 80 104 70 114 48 C114 74 104 92 88 100 H32 C16 94 6 76 6 56 Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="3.4"/>
      <path d="M9 63 C24 80 42 86 62 86 C84 86 102 78 112 60" stroke="${C.blue}" stroke-width="6"/><path d="M12 72 C26 87 44 92 62 92 C82 92 98 86 108 72" stroke="${C.red}" stroke-width="4"/>
      <circle cx="98" cy="78" r="4" fill="${C.white}" stroke="${C.ink}" stroke-width="2.4"/><circle cx="98.6" cy="78" r="1.6" fill="${C.ink}"/>`, 'boat-mini');
  }

  /* ----- Awan bertingkat, diambil dari pola batik mega mendung: satu bentuk dengan garis tepi berlapis ----- */
  const CLOUD = 'M70 108 C44 110 38 80 62 74 C58 48 92 38 108 56 C120 28 168 26 180 56 C200 40 232 54 228 76 C254 76 258 108 232 110 Z';
  function cloud(cls = '') {
    return svg('0 0 300 150', `<path d="${CLOUD}" stroke="#a6dce3" stroke-width="58"/><path d="${CLOUD}" stroke="#bfe8ec" stroke-width="38"/>
      <path d="${CLOUD}" stroke="#dcf4f4" stroke-width="18"/><path d="${CLOUD}" fill="#ffffff"/>`, 'cloud ' + cls);
  }

  // Pulau-pulau jauh di cakrawala. Tanpa garis tinta supaya terasa jauh.
  function horizon() {
    return svg('0 0 1600 230', `
      <path d="M0 230 V176 C90 150 150 168 230 190 C330 214 380 180 470 196 L520 230 Z" fill="#a4d9de"/>
      <path d="M900 230 C980 200 1040 150 1088 74 C1094 64 1132 64 1140 74 C1186 146 1254 200 1360 230 Z" fill="#8fcfd6"/>
      <path d="M1088 74 C1096 84 1132 84 1140 74 C1132 64 1096 64 1088 74 Z" fill="#6db7c0"/><path d="M1112 62 C1096 52 1118 44 1106 32 C1100 24 1112 16 1122 20 C1134 8 1156 16 1152 30 C1164 40 1146 50 1134 46 C1128 52 1126 58 1122 64 Z" fill="#e6f6f5"/>
      <path d="M1230 230 C1300 176 1380 160 1440 182 C1500 156 1560 170 1600 188 V230 Z" fill="#74bfb8"/>
      <path d="M300 230 C360 196 430 186 500 200 C560 184 620 200 668 230 Z" fill="#74bfb8"/>
      <path d="M560 206 C558 188 560 176 566 164 M566 164 C554 156 544 158 538 166 M566 164 C560 150 550 148 544 150 M566 164 C576 152 588 154 592 162 M566 164 C570 150 580 146 588 148" stroke="#5aa9a4" stroke-width="5"/>`, 'horizon', 'preserveAspectRatio="xMidYMax slice"');
  }

  /* ----- Garis lengkung halus melewati titik-titik persen (Catmull-Rom ke Bezier) ----- */
  function smooth(pts) {
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += ` C${r1(p1[0] + (p2[0] - p0[0]) / 6)} ${r1(p1[1] + (p2[1] - p0[1]) / 6)} ${r1(p2[0] - (p3[0] - p1[0]) / 6)} ${r1(p2[1] - (p3[1] - p1[1]) / 6)} ${p2[0]} ${p2[1]}`;
    }
    return d;
  }
  const trail = (pts, cls = '') => svg('0 0 100 100', `<path d="${smooth(pts)}" vector-effect="non-scaling-stroke"/>`, cls, 'preserveAspectRatio="none"');

  /* ----- Bukit bertingkat untuk halaman pulau: pantai di bawah, titik kumpul di puncak ----- */
  function hill(pts, tall = false) {
    const path = `<path d="${smooth(pts)}" stroke="#c99a4b" stroke-width="24" vector-effect="non-scaling-stroke"/><path d="${smooth(pts)}" stroke="${C.sand}" stroke-width="17" vector-effect="non-scaling-stroke"/>`;
    const land = tall
      ? `<path d="M0 100 V24 C14 13 30 4 50 1.5 C70 -1 88 8 100 18 V100 Z" fill="#a9dd97"/><path d="M0 100 V46 C22 37 40 40 58 35 C76 30 90 36 100 41 V100 Z" fill="#8bcf78"/>
         <path d="M0 100 V69 C26 62 44 67 64 62 C82 58 92 62 100 65 V100 Z" fill="${C.leaf}"/><path d="M0 100 V89 C24 86 48 90.5 70 88 C84 86.5 94 87.5 100 88.5 V100 Z" fill="${C.sand}"/>
         <path d="M0 100 V95.6 C22 94 44 97 66 95.4 C82 94.4 92 95 100 95.6 V100 Z" fill="#58c2d6"/>`
      : `<path d="M0 100 V88 C16 86 30 80 44 70 C58 60 68 42 82 28 C90 20 96 17 100 16 V100 Z" fill="#a9dd97"/><path d="M0 100 V91 C18 89 34 86 48 79 C62 72 74 58 86 49 C92 45 97 43 100 42 V100 Z" fill="#8bcf78"/>
         <path d="M12 100 C30 96 46 93 58 87 C72 80 84 74 100 70 V100 Z" fill="${C.leaf}"/><path d="M0 100 V89 C7 87 17 88 25 92.5 C31 96 36 98.5 40 100 Z" fill="${C.sand}"/>
         <path d="M0 100 V95.5 C6 94.4 14 95.6 21 98 L25 100 Z" fill="#58c2d6"/>`;
    return svg('0 0 100 100', land + path, `land-hill ${tall ? 'tall' : 'wide'}`, 'preserveAspectRatio="none"');
  }

  // Bendera untuk pulau yang sudah tuntas, warnanya sama dengan lis pulaunya.
  const doneFlag = (color, cls = '') => svg('0 0 60 70', `<path d="M10 66 V6" stroke="${C.ink}" stroke-width="8"/><path d="M10 66 V6" stroke="${C.wood}" stroke-width="3.4"/>
    <path d="M12 7 C24 1 34 13 54 6 L47 20 L54 34 C34 40 24 28 12 35 Z" fill="${color}" stroke="${C.ink}" stroke-width="3.6"/>`, cls);

  window.SiagaWorld = { boat, boatMini, cloud, horizon, trail, hill, flag: doneFlag, LIVERY };
})();
