// 年末の大掃除。家、店、会社、学校が、それぞれの日に
// もと: 大掃除をした日は12月30日31.1%、29日29.3%、28日20.9%、大みそか12.7%(nippon.com が引いた調査)。した人は年により5割から7割(ダスキンの調査)。この街の割合と、会社、店、学校の日は作りもの
(function (root) {
'use strict';
const yr = G => G.year || 2026; let h1 = null; const r = (a, b) => h1(a * 11 + 3, b * 7 + 29);
const hi = G => { if (!G.wdOf) return null; const y = yr(G), n = G.day - G.wdOf(y), d = root.KOYOMI.at(y, n); return { y, n, m: d.m, d: d.d }; };
// 家の大掃除の日。まえに少しずつやる家もある。しない家は2割ほど
const DAY = [[.07, 23], [.14, 26], [.2, 27], [.37, 28], [.6, 29], [.84, 30], [.94, 31]], ieDay = (id, y) => { const q = r(id, y); if (r(id, y + 900) < .2) return 0; for (const [a, d] of DAY) if (q < a) return d; return 0; };
// 仕事納め。12月28日か、その前の最後の働く日
const osame = y => { const K = root.KOYOMI; let n = K.no(y, 12, 28); while (K.off(y, n)) n--; return n; };
const miseDay = (u, y) => 27 + (r(u.id, y + 50) * 4 | 0);
function after(G) { G.oso = 0; const t = hi(G), F = root.FUSHI.u; if (!t || t.m !== 12 || t.d < 20 || !h1) return; G.oso = 1; const at = (p, h) => { let e = p.plan[0]; for (const q of p.plan) if (q[0] <= h) e = q; return e; };
  /* 家。家にいる人みんなで。手の空く時間が長いほうにする */ const I = new Map(); for (const p of G.people) if (!p.gone && typeof p.home === 'object' && p.home.t === 'home' && p.age > 4 && !p.tod && F.ok(p) && !p.nyu) { if (!I.has(p.home)) I.set(p.home, []); I.get(p.home).push(p); }
  const yasu = root.KOYOMI.off(t.y, t.n) && !G.ek; for (const [u, l] of I) { if (ieDay(u.id, t.y) !== t.d) continue; let b = null; for (const s of [9.6, 10.1, 13.3, 14.2, 15]) { const g = l.filter(p => (F.inn(p, s, s + 1.6) || /* 休みの日は、出かけるまえに、みんなで */ yasu && !p.shop && !p.keep) && !/^sleep/.test(at(p, s)[2])); if (g.length && (!b || g.length > b.g.length)) b = { s: s + r(u.id, t.y + 7) * .3, g }; } if (!b) continue; const c = { ids: b.g.map(p => p.id) }; b.g.forEach((p, i) => { const k = i + (u.id & 3); F.ire(p, b.s, b.s + 1.5, [[b.s, u, 'oso' + (k % 3), 0, c], [b.s + .5, u, 'oso' + ((k + 1) % 3), 0, c], [b.s + 1, u, 'oso' + ((k + 2) % 3), 0, c]]); }); }
  /* 会社と市役所は、仕事納めの日の午後。部屋ごとに少しずらす */ if (t.n === osame(t.y)) for (const p of G.people) { if (p.gone || !p.plan.length) continue; const w = p.work || p.shop && p.shop.b && p.shop.b.kind === 'yaku' && p.shop; if (!w || w.t === 'server') continue; const a = (p.work ? 14.6 + (w.id % 5) * .3 : 17.0) + (p.id % 5) * .02, b = p.work ? a + 1.15 : 17.5; if (at(p, a)[1] !== w) continue; const z = at(p, b); if (z[1] !== w && p.work) continue; const pl = p.plan.filter(e => e[0] < a || e[0] > b); pl.push([a, w, 'oso']); if (p.work) pl.push([b, w, z[2]]); p.plan = pl.sort((x, q) => x[0] - q[0]); }
  /* 店。開けるまえの朝の仕度の時間に。24時間の店はしない */ const T = root.TOWN.T; for (const p of G.people) { const u = p.shop; if (p.gone || p.off || !u || !u.t || !T[u.t] || !p.plan.length || u.b.kind === 'yaku' || u.b.by || /^(conv|sento)$/.test(u.t) || miseDay(u, t.y) !== t.d) continue; const i = p.plan.findIndex(e => e[1] === u && e[2] === 'staff'); if (i < 0) continue; const s = p.plan[i][0], z = p.plan[i + 1] ? p.plan[i + 1][0] : 24; if (z - s < 2) continue; const o = T[u.t].open / 60, a = Math.min(s, Math.max(5, o - .95)); if (s > o + 1.2) continue; p.plan[i][0] = Math.min(s, a + (p.id % 4) * .04); p.plan[i][2] = 'oso'; p.plan.push([Math.max(o, a + .9), u, 'staff']); p.plan.sort((x, q) => x[0] - q[0]); } }
// 学校の大掃除。冬休みに入るまえの、最後の登校日の一つまえ
function gakko(G) { const t = hi(G); if (!t || t.m !== 12 || t.d < 15 || t.d > 24) return 0; const K = root.KOYOMI, ok = n => !K.off(t.y, n); let n = K.no(t.y, 12, 24); while (!ok(n)) n--; n--; while (!ok(n)) n--; return t.n === n ? 1 : 0; }
function say(p, G, t) { if (p.st !== 1 || !p.in) return ''; const u = p.in, a = p.act; if (/^oso\d$/.test(a)) return u.t === 'home' ? t('oso.i' + a[3]) : ''; if (a === 'oso') return t(p.work === u ? 'oso.k' + (p.id % 3) : u.b.kind === 'yaku' ? 'oso.y' : 'oso.m' + (p.id % 2)); if (a === 'souji' && u.t === 'klass' && gakko(G)) return t(p.pos >= 100 ? 'oso.gt' : 'oso.g' + (p.pos % 3)); return ''; }
const cyc = (a, k) => a[((k % a.length) + a.length) % a.length], spot = (u, p, k) => [Math.max(6, Math.min(u.w - 6, 12 + (p.id * 37 + (k >> 4) * 23) % Math.max(8, u.w - 24))), 0, cyc(p.id % 3 ? [11, 10, 11, 0] : [8, 6, 8, 6], k), (p.id + (k >> 4)) & 1, 0];
root.OSO = { after, gakko, say, spot, ieDay, osame, miseDay, init: h => { h1 = h; } };
})(typeof window !== 'undefined' ? window : globalThis);
