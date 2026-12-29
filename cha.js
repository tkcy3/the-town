// 自転車。通勤で駅まで、買い物、保育園の送り迎え、高校生の通学、遊びに行く子ども、見回りのおまわりさん
// もと: 横浜の中学校には自転車通学を禁止していた学校がある(庄戸中学校 平成23年の手紙)。電動は1993年11月に3県で、1994年4月に全国で発売(国立科学博物館)。幼児二人を乗せる自転車の基準は2009年7月(ヤマハ発動機)。
// 駅前の放置自転車は昭和56年の約98万台がいちばん多く、令和7年は約1.7万台(荒川区、国土交通省)。だれがどのくらい乗るか、置き場ができる年、ヘルメットの年は作りもの
(function (root) {
'use strict';
const A = root.ART, { C } = A, yr = G => G.year || 2026; let h1 = null; const r = (a, b) => h1(a * 13 + 11, b * 7 + 41);
const RACK = 1988, DEN = 1994, FUTARI = 2009, MET = 2008;
const near = (l, y) => { let i = 0; while (i < l.length - 2 && y > l[i + 1][0]) i++; const [a, b] = [l[i], l[i + 1]], f = Math.max(0, Math.min(1, (y - a[0]) / (b[0] - a[0]))); return a[1] + (b[1] - a[1]) * f; };
// 乗る人か。暮らし方で割合がちがう
function motsu(G, p) { if (p.kind === 'oma') return p.act === 'k_junkai' || p.cha ? 1 : 0; const y = yr(G), a = p.age || 30; if (p.tod || a < 8 || a > 78 || p.dg) return 0; const q = r(p.id, p.bk || 0);
  if (p.kind === 'oya') return q < (y < 1995 ? .45 : .6) ? 1 : 0; if (p.yk) return q < .42 ? 1 : 0; if (p.kl && p.kl.v > 3) return q < .7 ? 1 : 0; if (p.kid) return q < .6 ? 1 : 0; if (a > 64) return q < .28 ? 1 : 0; return q < .4 ? 1 : 0; }
// 学校へは、小学生も中学生も歩き。中学生が、たまに一人だけこっそり乗ってくる
const GK = u => u && u.b && (u.b.kind === 'school' || u.b.kind === 'hall'), koso = (G, p) => p.kl && p.kl.v > 3 && !p.kid && G.CU && (() => { if (G._koD !== G.day) { G._koD = G.day; const l = G.people.filter(q => q.kl && q.kl.v > 3 && !q.gone && !q.kid && q.home === 'V'); G._ko = l.length && r(G.day, 5) < .4 ? l[r(G.day, 6) * l.length | 0].id : -1; } return G._ko === p.id; })();
const X = (G, o) => typeof o === 'object' ? o.x : G.OUT[o] ? G.OUT[o][0] : null, ie = (p, o) => o === p.home || typeof o === 'string' && /^(oya|en)$/.test(p.kind) && o !== 'Z' || typeof o === 'object' && o && o.t === 'home';
// 道順が決まったとき。1=駅まで乗る 2=駅から乗る 3=ずっと乗る 4=うしろに乗せてもらう子
function kimeru(G, p, to, L, from) { p.cha = 0; p.cf = p.st && p.b >= 0 ? p.b : -1; if (G.wea || !L.length || p.asa && G.min >= p.asa.a - 4 && G.min < p.asa.b && p.asa.k !== 'haya' || L.some(l => l.k === 'U' || l.k === 'H' || l.k === 'M') || p.tug || p.hare || p.cer || p.gone) return;
  if (p.kind === 'en' && p.oya && !p.bus && p.en && p.en.v < 3 && (from === 'V' || to === 'V') && !L.some(l => l.k === 'T') && noseru(G, p.oya)) { p.cha = 4; return; }
  const c = G.cur(p)[4]; if (c && c.ids && c.ids.length > 1 || !motsu(G, p)) return; if (p.kind === 'oma') { if (p.act === 'k_junkai' || from && from.t !== 'koban' && to && to.t === 'koban') p.cha = 3; return; }
  if (p.kind === 'oya' && !(noseru(G, p) && (from === 'V' || to === 'V'))) return; const gd = !G.weekend() && !root.KYU.nagai(G); if (gd && (p.kind === 'pupil' && p.kid || p.kl && p.kl.v > 3 && !p.kid && !koso(G, p))) return; if (/^(sensei|sanpo|tako|kane)$/.test(p.act)) return;
  const T = L.some(l => l.k === 'T'), k = p.yk && root.GAKKO.stage(G, p) === 'kou'; if ((GK(to) || GK(from)) && p.kind !== 'oya') { const u = GK(to) ? to : from; if (p.kid && !(u.t === 'yard' && (G.weekend() || root.KYU.nagai(G)))) return; if (p.kind === 'teach' || p.kind === 'ksen') return; }
  if (!T) { const a = p.x, b = X(G, to); if (b == null || Math.abs(a - b) < (k ? 260 : 620)) return; if (!ie(p, to) && !ie(p, from) && Math.abs(a - b) < 1200) return; p.cha = 3; return; }
  /* 電車に乗る人は、家と駅のあいだだけ */ if (p.kid) return; const up = L.find(l => l.k === 'S' && l.up), dn = L.filter(l => l.k === 'S' && !l.up).pop(); if (up && ie(p, from) && Math.abs(G.st[up.s].stair[0] - p.x) > 420) p.cha = 1; else if (dn && ie(p, to) && Math.abs(G.st[dn.s].stair[0] - (X(G, to) || 0)) > 420) p.cha = 2; }
const noseru = (G, o) => o.kind === 'oya' && !o.gone && o.en1 && o.en1.v < 3 && motsu(G, o);
const inB = (G, p, i) => { const b = i >= 0 && G.blds[i]; return b && p.x > b.x - 3 && p.x < b.x + b.wpx + 3; };
// いま、またがっているか
function on(G, p) { if (!p.cha || p.st !== 2 || p.y > 3 || !p.legs.length) return false; const l = p.legs[0].k; if (l === 'R' || p.cha !== 3 && p.cha !== 4) { const T = p.legs.some(l => l.k === 'T'); if (p.cha === 1 ? !T : p.cha === 2 ? T : true) return false; } if (inB(G, p, p.b) || inB(G, p, p.cf)) return false; if (p.kl && p.kl.v > 3 && !p.kid && G.CU) { const c = G.CU, a = c.yard.x - 90, z = c.hb.x + 300; if (p.x > a && p.x < z) return false; } return true; }
const fast = (G, p) => p.cha === 4 ? on(G, p.oya) || p.oya.st !== 2 ? 1.6 : 1 : p.kind === 'oya' ? 1.6 : p.kid ? 1.6 : 1.8;
// うしろに乗っている子は、親といっしょに描く
const kakure = (G, p) => p.cha === 4 && p.oya && on(G, p.oya) && Math.abs(p.oya.x - p.x) < 90;
// ---------- 絵 ---------- 車輪、わく、かご。x はまん中、Y は地面の高さ
const COL = ['#c83a4a', '#3a6a9a', '#e8e4d8', '#4a7a5a', '#8a8f98', '#2a3a5a', '#d8a8b0', '#a87a3a'];
function kata(G, p) { const y = yr(G), q = r(p.id, 77), den = y >= DEN && !p.kid && q < (p.kind === 'oya' ? near([[1994, .04], [2009, .3], [2026, .85]], y) : p.yk ? near([[1994, 0], [2015, .02], [2026, .12]], y) : near([[1994, .02], [2026, .38]], y)); return { c: p.kind === 'oma' ? '#f4f4f0' : COL[(p.id * 5 + (p.bk || 0)) % 8], den, ko: p.kid ? 1 : 0, kago: p.kind === 'oma' ? 0 : p.kid ? 0 : 1, noru: p.kind === 'oya' ? 1 : 0 }; }
function chari(box, dk, x, Y, d, k, ph) { const K = dk('#22262c'), c = dk(k.c), S = dk('#98a0a8'), w = k.ko ? 11 : 13, X = (o, n) => d > 0 ? x - (w >> 1) + o : x + (w >> 1) - o - n + 1, R = k.ko ? 4 : 5; for (const o of [0, w - R]) { box(X(o + 1, R - 2), Y + R, R - 2, 1, K); box(X(o + 1, R - 2), Y + 1, R - 2, 1, K); box(X(o, 1), Y + R - 1, 1, R - 2, K); box(X(o + R - 1, 1), Y + R - 1, 1, R - 2, K); const a = ((ph || 0) / 3 | 0) & 1; box(X(o + 1 + a, 1), Y + 2 + a, 1, 1, S); }
  box(X(3, w - 6), Y + R, w - 6, 1, c); box(X(4, 1), Y + R + 3, 1, 3, c); box(X(3, 3), Y + R + 4, 3, 1, K); box(X(w - 4, 1), Y + R + 4, 1, 5, c); box(X(w - 5, 3), Y + R + 5, 3, 1, K); if (k.kago) { box(X(w - 3, 4), Y + R + 4, 4, 3, S); box(X(w - 3, 4), Y + R + 4, 4, 1, dk('#6a727a')); } if (k.den) box(X(4, 2), Y + R + 2, 2, 3, dk('#3a3e46')); if (k.noru) { box(X(-3, 5), Y + R + 4, 5, 4, dk('#4a4e58')); box(X(-3, 1), Y + R + 6, 1, 5, dk('#4a4e58')); } }
// 走っている人。put は人を描く手
function noru(h) { const { G, L, box, dk, p, x, y, put, SPR, b, pal, tk } = h, k = kata(G, p), Y = Math.round(y), X0 = Math.round(x), d = p.dir > 0 ? 1 : -1; if (p.cha === 4) { if (!kakure(G, p)) put(SPR[b][(p.ph / 5 | 0) & 1 ? 2 : 3][d > 0 ? 0 : 1], pal(p), x, y); return; }
  chari(box, dk, X0, Y, d, k, p.ph); const f = (p.ph / 7 | 0) & 1; put(SPR[b][f ? 6 : 8][d > 0 ? 0 : 1], pal(p), x - d, y + (k.ko ? 4 : 5)); if (p.bag && k.kago) { const a = d > 0 ? X0 + 4 : X0 - 7; box(a, Y + 12, 4, 3, dk('#f4f0e4')); box(a + 1, Y + 13, 1, 2, dk('#5aa050')); }
  const met = yr(G) > 2022 && r(p.id, 88) < (p.kid ? .5 : .2) || p.kind === 'oma' && 0; if (met) box(X0 - d - 2, Y + (p.kid ? 18 : 21), 5, 2, dk(p.kid ? '#3a7ad0' : '#e8e8e4'));
  if (k.noru) { const e = p.ko && p.ko.cha === 4 && p.ko.st === 2 && kakure(G, p.ko) ? p.ko : null; if (e) { const a = X0 - d * 8; put(SPR[e.b0][6][d > 0 ? 0 : 1], pal(e), a, y + 7); if (yr(G) >= MET) box(a - 2, Y + 21, 5, 2, dk('#f0c040')); } } }
// ---------- とめてある自転車 ----------
// 駅前。勤めや学校の時間に多い。置き場ができるまで、歩道にあふれる
const houchi = y => near([[1970, 10], [1975, 16], [1981, 26], [1990, 20], [2000, 12], [2010, 6], [2017, 3], [2026, 1]], y), okiba = y => y < RACK ? 0 : near([[1988, 5], [2000, 8], [2026, 9]], y);
function eki(G) { const y = yr(G), o = [[G.st.C, 10886, G.st.C.x + 340], [G.st.D, G.st.D.naka ? G.st.D.x1 + 8 : G.st.D.x + 128, G.st.D.x + 330]]; return o.filter(([s]) => s.open).map(([s, x, z]) => ({ x, z, w: 150, y, n: s.naka ? s.x : 0 })); }
function tome(G) { const k = G.day + '/' + yr(G) + '/' + Math.floor(G.min / 2) + (G.wea || 0); if (tome.k === k && tome.G === G) return tome.l; const l = []; const m = G.min, we = G.weekend(), hr = m < 330 ? .25 : m < 480 ? .3 + (m - 330) / 150 * .7 : m < 1050 ? 1 : m < 1320 ? 1 - (m - 1050) / 270 * .7 : .28, f = hr * (we ? .5 : 1) * (G.wea ? .55 : 1), y = yr(G);
  for (const e of eki(G)) { const a = Math.round(okiba(y) * Math.min(1, f + .1)), b = Math.round(houchi(y) * f); for (let i = 0; i < a; i++) l.push([e.x + 5 + i * 6, 5, i, 1]); const x0 = e.z, w = e.w; for (let i = 0; i < b; i++) l.push([/* 高架の駅では、改札と階段、駅員室のまえをあけて、広告の壁のところに */ e.n ? e.n + (i & 1 || y >= 2008 ? 122 : 356) + i * 44 / Math.max(1, b) + r(i, 3) * 4 : x0 + (i * w / Math.max(1, b)) + r(i, 3) * 4, 3 + (i % 3) * 2 - 2, i + 40, r(i, G.day) < .06 ? 2 : 0]); }
  /* 出かけた先と、家のまえ */ const n = new Map(); for (const p of G.people) { if (p.gone || p.st !== 1 || !p.in || G.wea || !motsu(G, p) || p.kind === 'oma' || p.in.ek || p.kl && p.kl.v > 3) continue; const u = p.in, home = u === p.home; if (home ? u.b.kind !== 'villa' : !nottekita(G, p)) continue; const b = u.b, g = u.f > 0 && /^(yard|koen|jido|jinja|dote|sanpo|park)$/.test(u.t) ? u : b, i = n.get(g) || 0; if (i > (b.by === 1 && g === b ? 2 : 6)) continue; n.set(g, i + 1); const x = g === u ? u.x + 12 + i * 8 : b.n === '高校' ? b.x - 18 - i * 7 : b.by === 1 ? b.x - 10 - i * 5 : home ? b.x - 22 - i * 9 : b.x + b.wpx + 6 + i * 6; l.push([x, 4, p, 0]); } tome.k = k; tome.G = G; return tome.l = l; }
// その場所へ、自転車で来たか。道のりと暮らし方だけで決まる
function nottekita(G, p) { const e = G.cur(p); if (e && e[4] && e[4].ids && e[4].ids.length > 1 || p.kind === 'oya' || p.tug || p.hare || p.cer || typeof e[1] !== 'object') return false; const u = p.in, a = X(G, p.home); if (a == null || GK(u) && u.t !== 'yard' && !(p.yk && root.GAKKO.stage(G, p) === 'kou')) return false; if (GK(u) && p.kid && !(G.weekend() || root.KYU.nagai(G)) || p.kind === 'teach' || p.kind === 'ksen') return false; const d = Math.abs(a - u.x); if (p.yk && GK(u)) return d > 260; const t = typeof p.home === 'object' ? p.home.b.town : G.OUT[p.home][1]; return t === u.b.town && d > 620; }
function outside(h) { const { G, L, box, dk, vis, nf, tint } = h, y = yr(G); if (L > 3) return; if (okiba(y)) for (const e of eki(G)) if (vis(e.x - 4, 40, 110, 50)) { /* 屋根つきの置き場 */ const R = dk(y < 2010 ? '#8ab0a8' : '#a8b4bc'); box(e.x - 2, 32, 58, 2, R); box(e.x - 2, 30, 58, 1, dk('#6a7a80')); for (const o of [0, 27, 53]) box(e.x + o, 29, 1, 26, dk('#8a949c')); if (L < 3) for (let i = 0; i < 9; i++) box(e.x + 3 + i * 6, 5, 1, 5, dk('#a8b0b8')); if (nf && L === 1) tint(e.x - 2, 30, 58, 26, C('#fff0c8'), .14); }
  for (const [x, Y, p, w] of tome(G)) { if (!vis(x - 12, 24, 26, 26)) continue; const o = typeof p === 'object', k = o ? kata(G, p) : { c: COL[p * 3 % 8], den: y >= DEN && r(p, 9) < near([[1994, 0], [2026, .3]], y), kago: p % 4 ? 1 : 0, ko: 0, noru: 0 }; if (w === 1) tate(box, dk, Math.round(x), Y, k); else if (w === 2) taore(box, dk, Math.round(x), Y, k); else if (L > 1) box(x - 6, Y + 6, 13, 3, dk(k.c)); else chari(box, dk, Math.round(x), Y, (o ? p.id : p) & 1 ? 1 : -1, k, 0); } }
// 置き場に、うしろ向きで立っている
function tate(box, dk, x, Y, k) { const K = dk('#22262c'); box(x, Y + 7, 1, 7, K); box(x, Y + 11, 1, 5, dk(k.c)); box(x - 1, Y + 12, 3, 1, K); if (k.kago) box(x - 1, Y + 15, 3, 3, dk('#98a0a8')); else box(x - 1, Y + 14, 3, 1, dk('#98a0a8')); }
function taore(box, dk, x, Y, k) { const K = dk('#22262c'); box(x - 6, Y + 2, 5, 1, K); box(x + 2, Y + 2, 5, 1, K); box(x - 4, Y + 3, 9, 1, dk(k.c)); box(x + 4, Y + 4, 3, 1, dk('#98a0a8')); }
// ---------- 言葉 ----------
const say = (p, G, t, to) => on(G, p) && p.kind !== 'oma' ? t(p.cha === 4 ? 'cha.ushiro' : p.kind === 'oya' && p.ko && p.ko.cha === 4 && p.ko.st === 2 ? 'cha.oya' : p.kl && p.kl.v > 3 && !p.kid && !G.weekend() && !root.KYU.nagai(G) && G.min < 960 ? 'cha.koso' : 'cha.noru', { to }) : '';
// 送り迎えを自転車でする家は、坂の上から来る
const okuri = (G, o) => !G.wea && o.home !== 'W' && noseru(G, o) ? 'V' : '';
root.CHA = { okuri, kimeru, on, fast, kakure, noru, outside, say, motsu, init: h => { h1 = h; } };
})(typeof window !== 'undefined' ? window : globalThis);
