// The Town of LIFE：電車と地下鉄の、よその街の乗客。始発から乗っている。街で乗り降りする人とは別に、車内にだけいる
// 根拠：上大岡駅（この街の手本）の始発は上り5:01、下り5:20、平日6時台の下りは14本（駅探、Yahoo!路線情報、2026年）。朝のピークは7〜8時台
// 1両あたりの人数、年ごとの増え方、休みの日の割合は作りもの
(function (root) { 'use strict';
const h1 = (a, b) => { let x = Math.imul(a + 7919, 374761393) ^ Math.imul(b + 104729, 668265263); x = Math.imul(x ^ x >>> 13, 1274126177); return ((x ^ x >>> 16) >>> 0) / 4294967296; };
/* [時, 平日の1両, 休みの1両]。間はなめらかに */
const T = [[4.8, 5, 4], [5.3, 7, 5], [5.8, 10, 6], [6.3, 13, 7], [6.8, 17, 8], [7.3, 21, 9], [8.3, 22, 11], [8.9, 17, 12], [9.6, 10, 12], [11, 7, 12], [15, 8, 13], [16.5, 11, 14], [17.6, 16, 14], [19, 18, 13], [20.5, 14, 11], [22, 11, 9], [23.3, 9, 7], [24.6, 6, 5], [25.2, 4, 3]];
function kazu(G, m) { let h = m / 60; if (h < 4) h += 24; const off = root.KOYOMI.off(G.year, G.day - (G.wdOf ? G.wdOf(G.year) : 0)), c = off ? 2 : 1; let v = T[T.length - 1][c]; if (h <= T[0][0]) v = T[0][c]; else for (let i = 1; i < T.length; i++) if (h < T[i][0]) { const a = T[i - 1], b = T[i]; v = a[c] + (b[c] - a[c]) * (h - a[0]) / (b[0] - a[0]); break; }
  const y = G.year, d = root.KORO.td(G), f = y < 1983 ? .5 : y < 1991 ? .65 : y < 1999 ? .85 : 1, k = d >= 20200408 && d < 20200526 ? .3 : d >= 20200301 && d < 20211001 ? .65 : d >= 20211001 && d < 20230508 ? .8 : 1; return v * f * k; }
const SEKI = [29, 63, 97, 6, 41, 75, 35, 69], TATI = [15, 55, 89, 21, 49, 83, 32, 72, 11, 93, 38, 66, 26, 78, 44, 60];
/* 見た目は、街の大人の姿と服を借りる。名前や人生は持たない */
function sugata(G, n, id, sx, sit) { const P = G.people; let p = null; for (let i = 0; i < 40 && !p; i++) { const q = P[(n * 131 + i * 97) % P.length]; if (q.w && q.w.off && q.w.work && !q.kid && !q.tod && !q.main && q.age > 17 && q.age < 78) p = q; } if (!p) return null; const off = root.KOYOMI.off(G.year, G.day - (G.wdOf ? G.wdOf(G.year) : 0)), f = !off && p.age < 63 && !p.w.work.uni && h1(id, 3) < .75 ? 'work' : 'off';
  return Object.assign(Object.create(p), { id, sx, sit, fit: f, body: p.w[f].b, b0: p.w[f].b, st: 7, act: '', shop: null, in: null, to: 'Z', kid: 0, tug: null, hare: 0, gt: 0, cha: 0, hold: 0, mind: '', yoso: 1, _p: null, _o: null, _s: -1, _te: undefined, _teD: -1, _otD: -1 }); }
function make(G, seed, m, per) { const l = []; for (let c = 0; c < 4; c++) { const q = h1(seed * 5 + c, G.day), n = Math.min(23, Math.max(0, Math.round(per * (.75 + q * .5)))), s = h1(seed + c * 7, 5) * 8 | 0, w = h1(seed + c * 3, 9) * 16 | 0; for (let i = 0; i < n; i++) { const st = i >= 7, k = i - 7, x = st ? TATI[(k + w) % 16] : SEKI[(i + s) % 8], p = sugata(G, Math.floor(h1(seed * 41 + c * 29 + i, 7) * 99991), 700000 + (seed * 97 + c * 31 + i * 7) % 90000, c * 104 + x + (h1(seed + i, c) * 3 | 0) - 1, !st); if (p) l.push(p); } } return l; }
/* 上を走る電車。出てきたときに乗っていた人は、終わりまで同じ */
function densha(G, t) { const k = t.seed + '/' + G.day + '/' + G.year; if (!t._no || t._no.k !== k) { const a = (G.min - t.t * root.TOWN.MIN + 2880) % 1440, s = Math.round(a / 4) * 3 + t.i; t._no = { k, l: make(G, s, a, kazu(G, a)) }; } return t._no.l; }
const CH = new Map();
function chika(G, q) { const k = q.id + '/' + G.day + '/' + G.year; let l = CH.get(k); if (!l) { if (CH.size > 12) CH.clear(); l = make(G, Math.round(Math.abs(+q.id || 0) * 10) % 9973 + 11, G.min, kazu(G, G.min) * .8); CH.set(k, l); } return l; }
/* 街の人がいる所は、あけておく */ const aki = (t, p) => !t.pax.some(o => Math.abs(o.sx - p.sx) < 6);
/* 家やビルのうしろを走っていて、見えない所か */ const ura = (G, x, y) => G.blds.some(b => !b.gone && !b.hid && x >= b.x && x < b.x + b.wpx && y < b.top * 36);
/* 電車の窓を押したとき */ function osu(G, x, y) { const D = root.ROSEN.dy(G); if (ura(G, x, y)) return ''; for (const t of G.trains) { if (!t.on || x < t.x || x > t.x + G.TL || y < 48 - D || y > 84 - D) continue; if (densha(G, t).some(p => aki(t, p) && Math.abs(t.x + p.sx - x) < 9)) return G.min < 285 || G.min > 1020 ? 'yoru' : G.min < 570 && !root.KOYOMI.off(G.year, G.day - G.wdOf(G.year)) ? 'asa' : 'hiru'; } return ''; }
root.NORI = { kazu, densha, chika, aki, osu, ura };
})(typeof window !== 'undefined' ? window : globalThis);
