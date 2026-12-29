// 学校の体操着と帽子。年度で変わる
// 根拠: 小学校と中学校の運動会の写真、広報誌、学校のブログを年ごとに数えた調査(note の K_Hara、1980〜2023年)。男女同じハーフパンツは1995年から見えはじめ、中学校では1997〜99年に多数、2001〜02年に9割、小学校では2002年に半ズボンと入れかわり、2010年に9割。
// 後ろに日よけの布がついた帽子は2000年代の後半から(ウィキペディア「紅白帽」)。赤と白のほかの色の帽子や組は、2010年と2019年の保護者の書きこみで「めずらしくない」、2024年に紅組白組をやめた学校の記事。この街で変わる年と、服の色は作りもの
(function (root) {
'use strict';
const A = root.ART, { C } = A, W = A.WEAR, Y = { onaji: 1998, nagai: 2002, tare: 2008, ao: 2021 }, SHIRO = C('#e6e8ec'), KON = C('#2a3a6a'), UE = C('#f6f6f2'), KUTSU = C('#e8e4dc');
/* 組の色。0が左がわ、1が右がわ */ const kumi = y => y < Y.ao ? ['#ffffff', '#e0443a'] : ['#f2c430', '#2f6fc8'];
const boshi = y => y < Y.tare ? 'capy' : 'capt';
/* 小学生の体の形。長いズボンは1ドット長いだけ */ const karada = (p, y, h) => A.addBody({ h, t: 'kid', l: y < Y.nagai ? 'kid' : 'kidh', pt: 0, sz: p.w.sz, gl: h === p.w.hd ? p.w.gl : 0, bd: 0 });
const sita = (p, y) => y < Y.onaji && !p.w.fe ? SHIRO : KON;
/* 着がえる時に作る。小学生は、外の体育だけ帽子をかぶる。中学生は、同じ形になってから学年の色 */
function ki(G, p) { const o = p.w.pe, y = root.GAKKO.nend(G), b = p.kid && p.in && p.in.t === 'yard' && p.act === 'taiso' ? 1 : 0, k = y * 2 + b; if (o.ki === k) return; const n = p.w.pe = Object.assign({}, o, { ki: k, t: UE, q0: o.q0 == null ? o.q : o.q0 }); n.q = n.x = p.kid || y < Y.onaji ? sita(p, y) : n.q0; if (p.kid) { n.k = KUTSU; n.b = n.b0 = karada(p, y, b ? boshi(y) : p.w.hd); n.y = b ? C(kumi(y)[p.id & 1]) : p.w.ac; } if (p.fit === 'pe') p.fit = ''; }
/* 運動会の日の服。red は右がわの組 */
function undo(p, red, y) { const c = C(kumi(y)[red ? 1 : 0]), b = karada(p, y, boshi(y)), q = sita(p, y); p.w.s_tai = { b, b0: b, t: C('#fbfbf8'), x: C('#fbfbf8'), q, k: C('#f4f4f0'), y: c, tie: c, hare: 1, uni: 1, bag: c }; return 's_tai'; }
root.TAISO = { Y, kumi, ki, undo, ao: y => y >= Y.ao };
})(typeof window !== 'undefined' ? window : globalThis);
