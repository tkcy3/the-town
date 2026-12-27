// 子どものころ。むかし街の学校や園にいた子が、今の大人のだれかと同じ人になる。名前、性格、生まれた年が続き、結婚した人は旧姓でいる
(function (root) {
'use strict';
const yr = G => G.year || 2026, SP = { pupil: [6, 12], teen: [13, 15] }, FROM = 1975; let L = null, IX = null, h1 = null;
const key = (p, k) => p + '_' + (k || 0), idn = (p, k) => IX && IX.get(key(p, k)) || null, of = p => p ? idn(p.id, p.bk) : null;
// ---------- つなぐ ---------- 今の街の大人から順に、同じ年に生まれた、同じ性別の子とつなぐ。足りないぶんは、よそから来た人のまま
function build(G, h) { h1 = h; L = []; IX = new Map(); const E = G.E0, M = root.MIND, kid = { en: new Map(), pupil: new Map(), teen: new Map() }, put = (t, b, f, r) => { const k = b + '_' + f, m = kid[t]; if (!m.has(k)) m.set(k, []); m.get(k).push(r); };
  for (const p of E.slots) { if (p.kind !== 'pupil') continue; const t = p.kid ? 'pupil' : 'teen', [lo, hi] = SP[t], n = hi - lo + 1, b0 = 2026 - Math.max(lo, Math.min(hi, p.age)); for (let s = -1; b0 + s * n + hi >= FROM; s--) if (E.sn.has(p.id + '_' + s)) put(t, b0 + s * n, p.fe ? 1 : 0, { p, k: s, t, a: Math.max(FROM, b0 + s * n + lo), z: b0 + s * n + hi }); }
  G.E.enK.forEach((p, i) => { const hk = i < 17, n = hk ? 6 : 2, c = hk ? Math.floor(i / 3) + 2 : i < 26 ? 0 : 1; for (let s = -1; s > -26; s--) { const f0 = (Math.floor((2026 + c) / n) + s) * n - c, b = hk ? f0 : f0 - 4; if (f0 + n <= G.E.sanpo.y1) break; if (hk && i % 3 === 2 && c !== 6 && b < G.E.sanpo.y1) continue; put('en', b, p.fe ? 1 : 0, { p, k: s, t: 'en', a: Math.max(G.E.sanpo.y1, f0 + (hk ? 1 : 0)), z: b + 5 }); } });
  /* 今の大人。街に住んでいる人が先 */ const had = p => p.tl && p.tl.iv && p.tl.iv.some(v => v[0] < p.tl.born + 12) || p.haha || p.mae != null, here = p => p.home && p.home !== 'Z' && !p.yoso, wk = G.KK.waka, rank = p => p.tl && p.kind === 'home' ? 0 : p.kind === 'home' ? 1 : /^(near|reg|iryo)$/.test(p.kind) ? 2 : p.yk ? p.stay ? 3 : 6 : here(p) ? 4 : p.kind === 'teach' ? 5 : 7;
  const born = p => p.yk ? p.bn.y : p.tl ? p.tl.born : 2026 - p.age, l = G.people.filter(p => { if (p.kid || p.tod || p.kind === 'pupil' || p.kind === 'tour' || p.kind === 'visit' || p.kind === 'nyukyo' || p.kind === 'sai' || p.ys || p.vis || p.kind === 'oya' && !here(p) || !p.giv || p.kind === 'en') return false; if (p.yk) return p.ato == null && !p.haha && p.yk.y - 16 > 1961 && p.yk.y < 2024; if (p.yt || p.gone || had(p)) return false; if (!here(p) && p.kind !== 'teach') return false; const b = born(p); return b > 1960 && b < 2008; });
  for (const p of wk) if (p.ato != null && !p.haha) l.push(p); l.sort((a, b) => rank(a) - rank(b) || h(a.id, 61) - h(b.id, 61));
  const take = (t, b, f) => { const m = kid[t].get(b + '_' + f); return m && m.length ? m.shift() : null; }; /* 小学生と中学生の両方がいる人を先に */
  for (const p of l) { const b = born(p), f = p.fe || p.yk && p.yk.f ? 1 : 0, r = [take('pupil', b, f), take('teen', b, f)].filter(Boolean); if (!r.length) continue; const e = take('en', b, f); if (e) r.unshift(e); add(G, p, r, b, f); }
  /* 大人になって街を出た子も、園から中学まで同じ子 */ for (const t of ['pupil', 'teen']) for (const [k, m] of kid[t]) while (m.length) { const [b, f] = k.split('_').map(Number), r = [m.shift()], q = t === 'pupil' ? take('teen', b, f) : null, e = take('en', b, f); if (q) r.push(q); if (e) r.unshift(e); if (r.length > 1) add(G, null, r, b, f); }
  for (const o of L) for (const r of o.r) { if (r.t === 'ima') continue; if (r.t === 'en') r.p.osa = 1; else E.sn.set(r.p.id + '_' + r.k, [o.fam, o.giv, o.mind, o.look]); } }
function add(G, p, r, b, f) { const M = root.MIND, z = r[r.length - 1], q0 = z.t === 'en' ? null : G.E0.sn.get(z.p.id + '_' + z.k), o = { b, f, p, r, n: L.length }; if (p) { o.giv = p.giv; o.mind = p.mind; o.look = p.look == null ? h1(p.id, 9) * 4096 | 0 : p.look; o.fam = p.yk ? p.fam0 || p.fam : p.fam; if (!p.yk && f && p.kind === 'home') { if (p.kyu) o.fam = p.kyu; else if (typeof p.home === 'object' && G.people.some(q => q !== p && !q.gone && q.home === p.home && !q.fe && !q.kid && !q.tod && q.fam === p.fam && Math.abs(q.age - p.age) < 17)) { let i = 0, g = M.fam(p.id * 7 + 311); while ((g === p.fam || M.ng && M.ng.has(g + p.giv)) && i++ < 12) g = M.fam(p.id * 7 + 311 + i * 13); o.fam = o.kyu = g; } }
    o.bn = p.bn && p.bn.y === b ? p.bn : { y: b, m: 4 + (h1(p.id, 66) * 9 | 0), d: 1 + (h1(p.id, 67) * 28 | 0) }; r.push({ p, k: 0, t: 'ima', a: p.yk ? p.yk.y : 0, z: 9999 }); } else { [o.fam, o.giv, o.mind, o.look] = q0; o.bn = { y: b, m: 4 + (h1(z.p.id * 7 + z.k, 66) * 9 | 0), d: 1 + (h1(z.p.id * 7 + z.k, 67) * 28 | 0) }; }
  L.push(o); for (const e of r) IX.set(key(e.p.id, e.k), o); if (p && p.ato != null) { IX.set(key(p.ato, 0), o); r.push({ p: G.people[p.ato], k: 0, t: 'ima', a: p.atoY, z: 9999 }); } }
// 園の子の名前。お母さんも同じ苗字(en.js から)
const en = (p, k) => { const o = p.osa ? idn(p.id, k) : null; return o ? { fam: o.fam, giv: o.giv, name: o.fam + ' ' + o.giv, mind: o.mind, look: o.look } : null; }, linked = p => { const o = IX && of(p); return !!(o && o.p); };
// 結婚した人の旧姓
function set(G) { if (!L) return; for (const o of L) if (o.kyu && o.p) o.p.kyu = (o.p.bk || 0) ? '' : o.kyu; }
// ---------- その年の、同じ人 ----------
const alive = (r, y) => !r.p.gone && (r.p.bk || 0) === r.k && y >= r.a && y <= r.z;
function at(G, id, k) { const o = idn(id, k); if (!o) return null; const y = yr(G), l = o.r.filter(r => alive(r, y)); return l.length ? l[l.length - 1].p : null; }
const bn = p => { const o = of(p); return o && o.bn; }, lid = p => { const o = of(p); return o ? o.p ? o.p.id : 'o' + o.n : p.id; };
// 年表。子どものころの節目を足す
function life(G, p) { const o = of(p), F = root.FUSHI.lifeOf; if (!o) return F(G, p); p.bn = o.bn; if (o.l) return o.l; const K = root.KOYOMI, l = [], ev = (y, e, k) => { const n = y < FROM ? null : K.evs(y)[e]; if (n != null) l.push({ y, n, k }); }, has = (t, y) => o.r.some(r => r.t === t && y >= r.a && y <= r.z); if (has('en', o.b + 5)) ev(o.b + 6, 'esotsu', 'sotsuen'); if (has('pupil', o.b + 7)) ev(o.b + 7, 'nyu', 'sho'); if (has('teen', o.b + 13)) ev(o.b + 13, 'cnyu', 'chu');
  for (const e of o.la || []) if (!l.some(q => q.y === e.y && q.k === e.k)) l.push(e); return o.l = l.sort((a, b) => a.y - b.y || a.n - b.n); }
// 今の年表の控え。今の年のうちに
function fin(G) { if (!L || !root.KOYOMI) return; for (const o of L) if (o.p) { const p = o.p; o.w0 = p.w0 || 0; if (!p.yk) p.bn = o.bn; o.la = root.FUSHI.lifeOf(G, p).slice(); if (p.ato != null) o.la.push(...root.FUSHI.lifeOf(G, G.people[p.ato])); o.home = p.ato != null || !p.gone && !p.yoso && p.home !== 'Z' ? 1 : 0; } }
// ---------- 行き先 ---------- 子どものころの、会いやすい年。今の、その人
const near = (v, y) => y >= v[0] && y < v[1];
function mukashi(G, p) { const o = of(p); if (o) { const r = o.r.find(r => r.t === 'pupil') || o.r.find(r => r.t === 'teen') || o.r.find(r => r.t === 'en'); if (!r) return null; return Math.max(r.a, Math.min(r.z, r.t === 'pupil' ? o.b + 9 : r.t === 'teen' ? o.b + 14 : o.b + 4)); } const w = p.mae != null ? G.people[p.mae] : p; if (w.haha) return Math.max(FROM, w.bn.y + 9); if (p.tl && p.tl.iv && p.kind === 'home') { const b = p.tl.born; for (const a of [9, 10, 8, 11, 12, 7, 13, 14, 6, 5]) if (b + a >= FROM && p.tl.iv.some(v => near(v, b + a))) return b + a; } return null; }
/* その年に街にいるか。年齢のダイヤルの字の濃さと、行くまえの知らせに使う */
const yk = (G, p, y) => p.ato != null && y >= p.atoY ? iv(G.people[p.ato], y) : !(p.machi && y >= p.machi) && y >= (p.haha ? p.bn.y : p.yk.y - 1), iv = (p, y) => p.tl.iv.some(v => near(v, y));
function iru(G, p) { const o = of(p), y0 = yr(G); if (o) { const q = o.p; return y => o.r.some(r => r.t !== 'ima' && y >= r.a && y <= r.z) || !!q && (q.yk ? yk(G, q, y) : q.tl && q.tl.iv ? iv(q, y) : y >= (o.w0 || 1975)); } if (p.yk) return y => yk(G, p, y); if (p.mae != null) return y => iv(p, y) || y < p.ie.y && yk(G, G.people[p.mae], y); if (p.tl && p.tl.iv) return y => iv(p, y); const a = p.w0 || 1975, z = p.w1 || 9999; return y => y >= a && y < z; }
root.OSANA = { build, set, en, linked, at, of, idn, bn, lid, life, fin, mukashi, iru, list: () => L };
})(typeof window !== 'undefined' ? window : globalThis);
