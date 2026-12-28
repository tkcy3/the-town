// ゆうなぎ寺の墓地。本堂の右の、段になった斜面。お盆とお彼岸には、花と線香があがる
(function (root) {
'use strict';
const X0 = 252, DAN = [[0, 6], [13, 6], [26, 5]]; /* 段の高さと、墓石の数 */
const nth = G => G.wdOf ? G.day - G.wdOf(G.year || 2026) : -99;
/* 春分と秋分の日(国立天文台の計算式) */
const bun = (y, a) => { const K = root.KOYOMI, q = y - 1980, d = Math.floor((a ? 23.2488 : 20.8431) + .242194 * q - Math.floor(q / 4)); return K.no(y, a ? 9 : 3, d); };
const naka = (G, n) => { const y = G.year || 2026; return !!root.KOYOMI && (n === bun(y, 0) || n === bun(y, 1)); };
const mairi = G => { const n = nth(G), y = G.year || 2026, K = root.KOYOMI; if (n < 0 || !K) return 0; for (const a of [0, 1]) if (Math.abs(n - bun(y, a)) < 4) return 1; const o = n - K.no(y, 8, 13); return o > -2 && o < 4 ? 2 : 0; };
const tatsu = i => { const [d, k] = DAN[i % 3]; return [X0 + 5 + (i * 3 + (i / 3 | 0)) % k * 10, d - 1]; };
function haka(h, T) { const { G, L, box, tint, dk, tk } = h; if (L > 4) return; const B = (x, y, w, hh, c) => box(T.x + x, y, w, hh, dk(c)), sn = G.wea === 2, m = mairi(G);
  for (let j = 2; j >= 0; j--) { const [d, k] = DAN[j], w = 60 - (j > 1 ? 9 : 0); B(X0 - 2, d + 3, w, d + 3, sn ? '#dfe6ea' : '#9aa87c'); B(X0 - 2, d + 3, w, 1, sn ? '#f4f8fa' : '#b4bc90'); if (j && L < 3) for (let x = 0; x < w - 4; x += 7) { B(X0 - 1 + x + (j & 1) * 3, d + 1, 6, 4, '#8e8a80'); B(X0 - 1 + x + (j & 1) * 3, d - 4, 6, 4, '#98948a'); }
    if (L > 2) { B(X0, d + 13, w - 4, 10, '#9a9c9e'); continue; }
    for (let i = 0; i < k; i++) { const x = X0 + i * 10, t = (i * 5 + j * 3) % 4, c = ['#8e9498', '#7a8288', '#5e666e', '#9a9a96'][t], hi = 9 + (i * 7 + j) % 3; B(x, d + 5, 7, 2, '#8a8e90'); B(x + 1, d + 7, 5, 2, c); B(x + 2, d + 7 + hi, 3, hi, c); B(x + 2, d + 7 + hi, 1, hi, '#b4babe'); if (sn) B(x + 2, d + 8 + hi, 3, 1, '#ffffff'); /* 卒塔婆 */ if (t === 1 && i % 2) B(x + 6, d + 16, 1, 9, '#c8a878');
      const fl = m ? (i + j * 2) % 3 !== 2 : (i * 3 + j) % 7 === 0; if (fl && L === 1) { for (const o of [0, 6]) { if ((i + j) % 2 && o) continue; B(x + o, d + 9, 1, 3, '#4a8a4a'); B(x + o, d + 11, 1, 2, ['#f0d040', '#f4f4f4', '#c86ab8'][(i + j + o) % 3]); } if (m && G.min > 420 && G.min < 1080 && (i + j) % 2 === 0) for (let q = 0; q < 3; q++) tint(T.x + x + 3 + ((q + (tk >> 4)) % 2), d + 13 + q * 4 + (tk >> 2) % 4, 1, 3, root.ART.C('#e8e8e8'), .3 - q * .08); } } }
  /* 手おけの棚 */ if (L < 3) { B(X0 - 8, 14, 6, 1, '#7a5a3a'); B(X0 - 8, 13, 1, 10, '#7a5a3a'); B(X0 - 3, 13, 1, 10, '#7a5a3a'); B(X0 - 7, 18, 4, 3, '#c89a62'); } }
root.OTERA = { haka, tatsu, naka, mairi };
})(typeof window !== 'undefined' ? window : globalThis);
