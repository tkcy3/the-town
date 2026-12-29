// 部屋を涼しくする道具。クーラー(エアコン)と扇風機
/* もと: ルームエアコンのある世帯は1975年17.2%、1980年39.2%、1985年52.3%、1990年63.7%、1995年77.2%、2003年88.8%(総務省統計局 日本の長期統計系列 表20-7)。冷暖房用は1985年17.0%、1995年53.4%(同)。2003年からあとの割合、扇風機のある家の割合、色と形が変わる年は作りもの */
(function (root) {
'use strict';
const R = [[1975, .172], [1980, .392], [1985, .523], [1990, .637], [1995, .772], [2003, .888], [2026, .93]];
const li = y => { if (y <= R[0][0]) return R[0][1]; for (let i = 1; i < R.length; i++) if (y <= R[i][0]) return R[i - 1][1] + (R[i][1] - R[i - 1][1]) * (y - R[i - 1][0]) / (R[i][0] - R[i - 1][0]); return R[R.length - 1][1]; };
const hz = (a, b) => { let h = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; }, ban = u => u.f * 331 + Math.round(u.x);
const TATA = t => t === 'kotatsu' || t === 'tatami', MA = t => TATA(t) || t === 'living';
/* クーラーのある家は、年とともにふえる。どの部屋か(番号)。なければ -1 */ const kuu = (u, y) => hz(ban(u), 17) < li(y) ? u.h.z.findIndex(z => MA(z[0])) : -1;
/* 部屋の左からの場所 */ const kx = (z, y) => z[1] - (z[0] === 'tatami' || TATA(z[0]) && y < 1986 ? 27 : 14);
/* 扇風機。畳の部屋に、6月のなかばから9月の彼岸まで */ const natsu = G => { const K = root.KOYOMI; if (!G.wdOf) return false; const y = G.year || 2026, n = G.day - G.wdOf(y); return n >= K.no(y, 6, 15) && n <= K.no(y, 9, 22); };
const sen = u => hz(ban(u), 29) < .8 ? u.h.z.findIndex(z => TATA(z[0])) : -1;
// 部屋の絵にかく。x は部屋の左、q.r(左, 上からの段, 幅, 高さ, 色)
function kabe(q, y, x, z) { const a = x + kx(z, y); if (y < 1988) q.r(a, 1, 13, 4, '#a8845a').r(a, 1, 13, 1, '#c8a478').r(a + 1, 2, 11, 1, '#4a3a2c').r(a + 1, 4, 8, 1, '#5a4634').r(a + 10, 3, 2, 1, '#e8d8a8'); else if (y < 2005) q.r(a, 1, 12, 4, '#ece8dc').r(a, 1, 12, 1, '#ffffff').r(a + 1, 3, 10, 1, '#8a8a88').r(a, 4, 12, 1, '#c8c4b8'); else q.r(a, 1, 12, 3, '#fbfbf9').r(a, 3, 12, 1, '#c4c8ca').r(a + 9, 2, 1, 1, '#60d890'); }
function fan(q, y, x, tk, on) { const w = y < 1990, g = w ? '#8a9298' : '#c8ccd0', b = w ? '#4a9ac0' : y < 2008 ? '#a8d4e4' : '#e8ecee', c = w ? '#5a8a9a' : '#f0f0ec', k = on ? (tk >> 1) % 3 : 0;
  q.r(x + 2, 9, 4, 1, g).r(x + 2, 16, 4, 1, g).r(x, 11, 1, 4, g).r(x + 7, 11, 1, 4, g).r(x + 1, 10, 1, 1, g).r(x + 6, 10, 1, 1, g).r(x + 1, 15, 1, 1, g).r(x + 6, 15, 1, 1, g);
  if (k === 0) q.r(x + 3, 10, 2, 6, b).r(x + 1, 12, 6, 2, b); else if (k === 1) q.r(x + 2, 11, 2, 2, b).r(x + 4, 13, 2, 2, b).r(x + 4, 11, 2, 2, b).r(x + 2, 13, 2, 2, b); else q.r(x + 1, 12, 6, 2, b).r(x + 3, 11, 2, 4, b);
  q.r(x + 3, 12, 2, 2, w ? '#e8e4d8' : '#ffffff').r(x + 3, 17, 2, 4, c).r(x + 1, 21, 6, 2, c).r(x + 1, 22, 6, 1, w ? '#3a5a68' : '#c0c4c4').r(x + 5, 21, 1, 1, '#e05a4a'); }
/* 家の中の道具の形が変わる年。era.js の room と、上の kabe に合わせる */ const jidai = y => { let k = 0; for (const a of [1976, 1986, 1988, 1998, 2005, 2006, 2037]) if (y >= a) k++; return k; };
/* 扇風機の場所。家族の家では、すわる人のじゃまにならないように、すみへ */ const fx = h => h.id === 'fam' ? 0 : 17;
root.SUZU = { kuu, kx, natsu, sen, kabe, fan, jidai, fx };
})(typeof window !== 'undefined' ? window : globalThis);
