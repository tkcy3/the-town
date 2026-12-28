// ゆうなぎ寺の墓地。本堂の右に、地面と同じ高さで一列。お盆とお彼岸には、花と線香があがる
(function (root) {
'use strict';
const X0 = 252, SP = 15, N = 4; /* 左のはし、墓石の間、墓石の数 */
const nth = G => G.wdOf ? G.day - G.wdOf(G.year || 2026) : -99;
/* 春分と秋分の日(国立天文台の計算式) */
const bun = (y, a) => { const K = root.KOYOMI, q = y - 1980, d = Math.floor((a ? 23.2488 : 20.8431) + .242194 * q - Math.floor(q / 4)); return K.no(y, a ? 9 : 3, d); };
const naka = (G, n) => { const y = G.year || 2026; return !!root.KOYOMI && (n === bun(y, 0) || n === bun(y, 1)); };
const mairi = G => { const n = nth(G), y = G.year || 2026, K = root.KOYOMI; if (n < 0 || !K) return 0; for (const a of [0, 1]) if (Math.abs(n - bun(y, a)) < 4) return 1; const o = n - K.no(y, 8, 13); return o > -2 && o < 4 ? 2 : 0; };
/* 立つ所。どの人も同じ地面で、お墓の左に立って右を向く。二人めは、すぐうしろ */
const tatsu = i => { const g = [1, 3, 0, 2][(i >> 1) % 4]; return [X0 + g * SP + (i & 1 ? -4 : 3), i & 1 ? 0 : -1]; };
function haka(h, T) { const { G, L, box, tint, dk, tk } = h; if (L > 4) return; const B = (x, y, w, hh, c) => box(T.x + x, y, w, hh, dk(c)), sn = G.wea === 2, m = mairi(G);
  /* うしろの生け垣と、敷石 */ B(X0 - 1, 11, 61, 9, sn ? '#e4ecee' : '#5f8a4c'); B(X0 - 1, 12, 61, 1, sn ? '#ffffff' : '#7aa660'); if (L < 3) { if (!sn) for (let i = 0; i < 60; i += 4) B(X0 + i, 9 - (i * 7) % 5, 2, 1, i & 4 ? '#4c7440' : '#76a25c'); } B(X0 - 1, 3, 61, 2, sn ? '#eef2f4' : '#b8b4a8');
  if (L > 2) { for (let i = 0; i < N; i++) B(X0 + 6 + i * SP, 20, 7, 18, '#868c90'); return; }
  for (let i = 0; i < N; i++) { const x = X0 + 6 + i * SP, c = [['#8e9498', '#b2b8bc'], ['#6c747c', '#8e969e'], ['#9a9a96', '#bcbcb6'], ['#565e66', '#78828a']][i], hi = 12 + (i * 5) % 3;
    /* 卒塔婆 */ if (i % 2) for (const o of [1, 4, 7]) { B(x + o, 23 + o % 2, 1, 12, '#d0b080'); if (L === 1) B(x + o, 20, 1, 4, '#6a5434'); }
    /* 二段の台と、墓石 */ B(x - 1, 5, 11, 3, '#a4a6a4'); B(x - 1, 5, 11, 1, '#c4c6c2'); B(x, 8, 9, 3, c[0]); B(x, 8, 9, 1, c[1]); B(x + 2, 8 + hi, 5, hi, c[0]); B(x + 2, 8 + hi, 5, 1, c[1]); B(x + 2, 8 + hi, 1, hi, c[1]); if (L === 1) for (let k = 0; k < 3; k++) B(x + 4, 5 + hi - k * 3, 1, 2, '#3a4046'); if (sn) B(x + 2, 9 + hi, 5, 1, '#ffffff');
    const fl = m > 0 || i === G.day % 5; if (fl && L === 1) { for (const o of [0, 8]) { B(x + o, 10, 1, 2, '#e8e8e4'); B(x + o, 13, 1, 3, '#4a8a4a'); B(x + o - (o ? 0 : 1), 15, 2, 2, ['#f0d040', '#f4f4f4', '#c86ab8', '#f08a9a'][(i + o / 8) % 4]); }
      if (m && G.min > 420 && G.min < 1080) { B(x + 4, 7, 1, 2, '#c84a3a'); for (let q = 0; q < 4; q++) tint(T.x + x + 4 + ((q + (tk >> 4)) % 2), 11 + q * 5 + (tk >> 2) % 5, 1, 3, root.ART.C('#f4f4f4'), .5 - q * .11); } } }
  /* 手おけの棚 */ B(X0 - 8, 14, 6, 1, '#7a5a3a'); B(X0 - 8, 13, 1, 10, '#7a5a3a'); B(X0 - 3, 13, 1, 10, '#7a5a3a'); B(X0 - 7, 18, 4, 3, '#c89a62'); B(X0 - 7, 7, 4, 3, '#c89a62'); }
root.OTERA = { haka, tatsu, naka, mairi };
})(typeof window !== 'undefined' ? window : globalThis);
