// 若い人の、時代の服と髪。長い上着と短い上着の男子、ゆるい靴下の高校生、20代の流行の服
/* 根拠: 制服の上着は、70年代は長く、80年代に短くなって、ももの太いズボンと合わせた。90年代のはじめに、きびしくなった校則とブレザーで急に減った(学生服の年表、学生服の店の聞き書き)。女子は足首までの長いスカートと短い上着、丸めた白い靴下(All About)。
   ゆるい白い靴下は1993〜98年ごろがさかりで、2000年代に紺の長い靴下へ。2021年ごろから、また売れるようになった(DIME)。茶髪と厚い底のブーツは1995年、明るい筋の髪と日焼けは1998年、2001年に落ちついた服、巻き髪は2005〜09年(流行の年表、J-CAST)。2010年代に減って、2019年ごろからまた出てきた。
   内巻きの髪は1980年から、80年代のなかばに少なくなった。前髪を立てた長い髪と体に合わせた服は1986年ごろから、細かい波の髪は80年代の後半から90年代の前半(花王、流行の年表)。
   この街での人数、色と柄、切りかわる細かい年、2013〜18年に見えなくなることは作りもの。髪と服を差しかえるだけで、人も予定も変えない。高校生は、靴下と髪の色と上着の丈だけ */
(function (root) {
'use strict';
const A = root.ART, { C, mix } = A, yr = G => G.year || 2026, cyc = (l, k) => l[((k % l.length) + l.length) % l.length];
const hz = (a, b) => { let h = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); h = Math.imul(h ^ h >>> 15, 1911520717); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const HADE = { // 20代の、流行の服。[髪型, 形, 下, 柄, [上着の色], 差し色, [下の色], くつの色, 髪のかげ, 髪の色, 焼け]
  uchi: { h: 'uchi', o: [['slim', 'skirt', 4, 'f4c8d0', 'fafaf4', 'e8a0b0', 'f4f2ea', ''], ['slim', 'dress', 13, 'a8cce8', 'fafaf4', 'a8cce8', 'f4f2ea', ''], ['slim', 'long', 1, 'f0ece0', 'd86a7a', 'c85a6a', 'f4f2ea', '']], y: '4a3426' },
  wan: { h: 'wan', o: [['plain', 'skirt', 21, 'd83048', 'f0c850', 'd83048', '1a1418', ''], ['plain', 'skirt', 21, '2848b8', 'f0c850', '2848b8', '1a1418', ''], ['plain', 'skirt', 21, '24222c', 'f0c850', '24222c', 'a02838', '']], y: '46342c' },
  sobu: { h: 'sobu', o: [['plain', 'skirt', 21, 'e8e0d0', 'd8a848', 'e8e0d0', '6a4428', ''], ['plain', 'wide', 21, '3a8a78', 'f0c850', '2a2a34', '1a1418', '']], y: '6a4a36' },
  cha: { h: 'shag', o: [['slim', 'boot', 13, 'f4f2ec', 'f4f2ec', 'b89468', 'f0ece2', 'c8c0b0'], ['slim', 'boot', 0, '6a4a34', '6a4a34', 'd8c4a0', '5a3a26', '2a1c14'], ['slim', 'boot', 1, 'e8d8b8', '8a6a48', '3a3036', '2a2226', '6a5a50']], y: '7a4c28', c: ['9a6236', '8a5530', 'a86e3c'], s: .16 },
  mesh: { h: 'mesh', o: [['slim', 'boot', 2, 'f08a3a', 'fff0c0', 'f4f0e4', 'f4f0e8', 'b8a888'], ['slim', 'boot', 2, 'f060a0', 'ffd8e8', '4a7ac0', 'f4f0e8', 'b8a888'], ['slim', 'boot', 4, '40b8c0', 'fff4c0', 'f8d860', 'f4f0e8', 'b8a888']], y: 'f0dcae', c: ['b87a3e', 'c08a48'], s: .34 },
  ane: { h: 'shag', o: [['slim', 'hem', 13, 'f4f0ea', 'f4f0ea', '5a78a8', 'c8a070', ''], ['slim', 'skirt', 12, 'f0b8c4', 'fafaf4', 'e8dcc8', 'c8a070', ''], ['slim', 'hem', 4, 'c8b498', 'fafaf4', '3a5a8a', '6a4428', '']], y: 'a8763e', c: ['c08a50', 'c89658', 'b07a44'] },
  maki: { h: 'maki', o: [['slim', 'boot', 13, '26222c', 'f4f0ea', '26222c', '4a3020', '2a1c14'], ['slim', 'boot', 3, 'f4a8c0', 'fff4f8', 'f4a8c0', 'f4ece4', 'c8a888'], ['slim', 'boot', 12, 'f6f2ea', 'd8a850', 'e8d8c0', '9a6a40', '5a3a22']], y: 'b07838', c: ['d8a658', 'd09a50', 'c08844'] },
  rei: { h: 'rei', o: [['stan', 'wide', 12, '2a2a30', 'f0f0ea', '9a9484', '1a1a1e', ''], ['slim', 'ruzm', 13, 'f4f2ee', 'f4f2ee', '4a4a56', '1a1a1e', ''], ['stan', 'wide', 4, 'b8a8d8', 'fafaf4', '3a4a6a', 'f0f0ea', '']], y: 'e8b0c0', c: ['b89a78', 'a88460', 'c4a888'] } };
/* 年ごとの、その年らしい服と、20代の女の人のうちの割合 */
const DAN = y => y < 1980 ? null : y < 1984 ? ['uchi', .24] : y < 1987 ? null : y < 1993 ? ['wan', .24] : y < 1995 ? null : y < 1998 ? ['cha', .22] : y < 2001 ? ['mesh', .22] : y < 2005 ? ['ane', .22] : y < 2011 ? ['maki', .22] : y < 2013 ? ['maki', .12] : y < 2019 ? null : ['rei', y < 2021 ? .1 : .16];
/* 同じ人は、生まれた年と番号で決まる。学校や年が変わっても、急に別の好みにならない */ const kuji = (G, p, k) => hz(p.id * 7 + yr(G) - p.age, k);
/* 高校に入った年ごとの割合。1991年に入った人から、制服がブレザーになって消える */ const YAN = n => n < 1983 ? .5 : n < 1986 ? .36 : n < 1988 ? .22 : n < 1991 ? .17 : 0, waru = (G, p) => p.yk && kuji(G, p, 77) < YAN(p.yk.y), GYA = n => n < 1991 ? 0 : n < 1999 ? .6 : n < 2008 ? .36 : n < 2019 ? 0 : .36;
/* 長い上着の人か。70年代はみんな長く、80年代のうちに短くなる */ const nagai = n => n[0] < 1980 || n[1] < (n[0] < 1983 ? .5 : n[0] < 1987 ? .25 : 0);
const Cs = h => C('#' + h), set = (w, b, b0, c, o) => Object.assign({ b, b0, t: Cs(c[0]), x: Cs(c[1]), q: Cs(c[2]), k: Cs(c[3]), y: Cs(c[4]), tie: C('#f4f2ea'), bag: w.bag }, o), B = (w, h, t, l, pt, it, gl) => A.addBody({ h, t, l, it, pt, sz: w.sz, gl: gl ? w.gl : 0, bd: 0 });
/* 不良の姿。n は [高校に入った年, 0から1の数] */
function furyo(w, fe, id, n) { const o = { uni: 1, hare: 1, wr: 1, k0: 'kou', bag: C('#6a4a2e') }; if (fe) { const h = id % 3 ? 'long' : 'half'; return set(w, B(w, h, 'stan', 'kaka', 13, 'case'), B(w, h, 'stan', 'kaka', 13), ['26305a', 'f4f4f0', '1e2648', '1a1412', 'c83a3a'], o); } const L = nagai(n), b = L ? B(w, 'rize', 'coat', 'wide', 20) : B(w, 'rize', 'tan', 'bon', 20); return set(w, b, b, ['17181f', cyc(['c83a3a', 'f4f2ea', '6a4a9a'], id), '1c1d26', '16100e', 'd8b048'], o); }
/* 高校生。靴下と髪の色と、上に着るカーディガンだけ */
function koko(p, w, y) { const n = p.yk.y, rei = n > 2018, l = n < 1999 || rei ? 'ruz' : 'hai', h = y < 1995 ? w.hd : 'shag', c = y < 1995 ? '' : rei ? '5a3a28' : '8a5a34', o = { k0: 'kou', b: B(w, h, 'slim', l, 13, 'back', 1), b0: B(w, h, 'slim', l, 13, 0, 1), hc: c ? Cs(c) : 0, hh: c ? Cs(rei ? '46301f' : '6a4226') : 0 }; if (n < 2008 && p.id % 3 < 2) { o.t = Cs(cyc(['e8d4a8', 'f0ead8', 'c8a878'], p.id)); o.sl = C('#d8c498'); } return Object.assign({}, w.kou, o); }
/* 20代の人の、休みの日と行き帰りの服 */
function otona(p, w, d) { const H = HADE[d[0]], o = H.o[hz(p.id, 83) * H.o.length | 0], h = d[0] === 'wan' && hz(p.id, 84) < .4 ? 'sobu' : H.h; return set(w, B(w, h, o[0], o[1], o[2], p.id % 3 ? undefined : 'sho', 1), B(w, h, o[0], o[1], o[2], 0, 1), [o[3], o[4], o[5], o[6], o[7] || o[6]], { k0: 'off', hh: Cs(H.y), hc: H.c ? Cs(cyc(H.c, p.id)) : 0, ht: H.s || 0, bag: Cs(cyc(['c87a90', '3a2a24', 'd8b070', 'f0ece4'], p.id)) }); }
function make(G, p) { const w = p.w, y = yr(G); if (p.yk && root.GAKKO.stage(G, p) === 'kou') return waru(G, p) ? furyo(w, p.yk.f, p.id, [p.yk.y, hz(p.id, 43)]) : p.yk.f && w.kou && y > 1992 && (p.yk.y < 2019 || y > 2020) && kuji(G, p, 78) < GYA(p.yk.y) ? koko(p, w, y) : null; const d = DAN(y); return d && p.age > 18 && p.age < 30 && !p.main && !p.old && (p.fe != null ? p.fe : w.fe) && w.off && !(p.yk && root.GAKKO.stage(G, p) === 'chu') && kuji(G, p, 78) < d[1] ? otona(p, w, d) : null; }
const KI = /^(waka2|visit|reg|home|near|staff)$/;
/* 服を選ぶ前に、今日の姿を決める。もとの服の名前にもどしておき、あとで差しかえる */
function mae(G, p) { const w = p.w; if (!w || p.kid || !KI.test(p.kind)) return; if (w.hyd !== G.day) { w.hyd = G.day; const y = yr(G), k = y * 1000 + p.age * 4 + (p.yk ? root.GAKKO.nend(G) - y + 1 : 0); if (w.hyk !== k) { w.hyk = k; if (p.fit === 'hay') p.fit = ''; const h = w.hay = make(G, p) || 0; w.hc = h && h.hc || 0; w.ht = h && h.ht || 0; w.hh = h && h.hh || 0; p._s = -1; } } if (p.fit === 'hay') p.fit = w.hay.k0; }
function ato(p) { const w = p.w, h = w && w.hay; if (!h) return; if (p.fit === h.k0) { if (p.body === h.b && p.b0 === h.b0) p.fit = 'hay'; else A.WEAR.put(p, 'hay'); } }
/* 一日の始まりに、まだ街に来ていない人の姿も決めておく。さがす画面の顔と、来たときの姿がそろう */ function asa(G) { for (const p of G.people) if (!p.gone && p.w) { mae(G, p); ato(p); } }
/* 年が変わったら、いったん元の服へ。街の外で暮らす人に、前の年の姿が残らないように */ function kesu(G) { const y = yr(G); if (G.hyy === y) return; G.hyy = y; for (const p of G.people) { const w = p.w; if (!w || !w.hay) continue; if (p.fit === 'hay') { p.fit = ''; A.WEAR.put(p, 'off'); } w.hay = w.hc = w.ht = w.hh = 0; w.hyd = w.hyk = -1; p._s = -1; } }
/* ゲームセンターにいる不良。学校の服の名前で返す */ const gs = (G, p) => p.yk && p.w.hay && p.w.hay.wr ? 'kou' : '';
root.HAYARI = { set: kesu, asa, mae, ato, gs, waru, furyo, DAN, HADE, nagai };
})(typeof window !== 'undefined' ? window : globalThis);
