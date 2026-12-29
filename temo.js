// 手もと。電車や駅で待つあいだに見ているもの。新聞、文庫本、マンガ、折りたたみの携帯、スマホと、年で入れかわる
/* もと: スマホの個人の保有は2018年64.7%、2020年69.3%、2021年74.3%、2024年80.5%(総務省 通信利用動向調査)。世帯では2012年末49.5%、2013年末62.6%。2017年に1都3県で電車で通う人の84.1%が車内でスマホやタブレットをさわる(マクロミル、複数回答)。2011年の車内で本を読む人は男性19.0%、女性10.6%(筑波大学の卒業研究)。
   年齢ごとの差、新聞とマンガと折りたたみの携帯の割合、歩きながら見る人の割合は作りもの */
(function (root) {
'use strict';
const C = root.ART.C; let h1 = null;
const li = (l, y) => { if (y <= l[0][0]) return l[0][1]; for (let i = 0; i < l.length - 1; i++) if (y <= l[i + 1][0]) return l[i][1] + (l[i + 1][1] - l[i][1]) * (y - l[i][0]) / (l[i + 1][0] - l[i][0]); return l[l.length - 1][1]; };
/* 持っている割合 */ const SM = [[[2017, 0], [2020, .2], [2026, .4]], [[2009, 0], [2011, .25], [2013, .75], [2015, .9], [2020, .97]], [[2009, 0], [2011, .12], [2013, .45], [2016, .72], [2020, .9], [2026, .95]], [[2011, 0], [2014, .15], [2018, .38], [2021, .58], [2026, .74]]], GA = [[1996, 0], [1999, .3], [2002, .7], [2006, .85], [2010, .8], [2014, .55], [2019, .25], [2024, .06]];
const SI = [[1975, .42], [1990, .38], [2002, .26], [2008, .17], [2013, .08], [2020, .03]], BU = [[1975, .17], [2008, .16], [2014, .1], [2020, .06]], /* ポケベル。数字が出る形は1987年、カナは1994年から、契約の山は1995、96年ごろ(総務省 情報通信白書 令和元年版)。持つ人の割合は作りもの */ BE = [[1987, .06], [1990, .22], [1994, .5], [1996, .6], [1998, .25], [2000, 0]], MA = [[1976, .1], [1985, .22], [1996, .22], [2005, .08], [2012, .02], [2016, 0]];
const sou = p => p.age < 13 ? 0 : p.age < 40 ? 1 : p.age < 62 ? 2 : 3;
/* ポケベルを持っている若い人 */ const bell = (p, y) => y > 1986 && y < 2000 && p.age > 14 && p.age < 31 && h1(p.id * 11 + 5, 77) < li(BE, y);
/* その人が、きょう手にしているもの。su スマホ ke 携帯(2000年から折りたたみ) be ポケベル si 新聞 bu 文庫本 ma マンガ */
function mono(G, p) { if (!p.age || p.age < 7 || p.mind === 'hon' || p.dg || !h1) return ''; if (p._teD === G.day && p._teY === G.year) return p._te; const y = G.year || 2026, s = sou(p), q = h1(p.id * 7 + 3, 611), r = h1(p.id * 5 + 1, G.day * 3 + 17), v = h1(p.id * 3 + 2, G.day + 41); let k = '';
  if (q < li(SM[s], y)) { if (r < .8) k = 'su'; } else if (s && s < 3 && q * .97 < li(GA, y) && r < (y < 2001 ? .3 : .5)) k = 'ke';
  else if (r < .6 && bell(p, y)) k = 'be';
  if (!k && s) { const a = p.age > 21 ? li(SI, y) * (p.fe ? .2 : 1) : 0, b = li(BU, y), c = p.age < 38 ? li(MA, y) * (p.fe ? .35 : 1) : 0; k = v < a ? 'si' : v < a + b ? 'bu' : v < a + b + c ? 'ma' : ''; } p._teD = G.day; p._teY = G.year; return p._te = k; }
/* いま見ているか。電車、ホーム、バス停、雨やどり、信号待ち、ひと休みの席。歩きながらは、スマホの人の一部だけ */
const YA = /^(hiru|bench|talk|kyukei|matsu|c_mado|machi|rest)$/;
function ima(G, p) { const s = p.st; if (p.kid && p.tug || p.gt > 0 || p.cha || p.hare && s !== 7) return ''; if (s === 7 || s === 6 || s === 11 || s === 12 || s === 13 || s === 16 || s === 17 || s === 2 && p.hold && !p.tug) return mono(G, p); if (s === 2) { if (p.tug || G.wea || p.id % 23) return ''; const k = mono(G, p); return k === 'su' ? k : ''; } if (s === 1 && p.in && YA.test(p.act || '') && !(p.in.t === 'klass' && G.year < 2010)) { const k = mono(G, p); return (p.id + (G.min / 9 | 0)) % 3 ? k : ''; } return ''; }
/* 新聞は両手で広げる */ const pose = (k, sit) => sit ? k === 'si' ? 6 : 8 : 10;
// x は体のまん中、y は足もと、d は向き(1 右 -1 左)
function draw(h, p, x, y, d, sit, k) { const { box, nf, tint } = h, kd = p.kid ? 4 : 0, Y = y + (sit ? 11 : k === 'ma' ? 12 : k === 'su' || k === 'ke' || k === 'be' ? 13 : 14) - kd, b = (a, q, w, hh, c) => box(d > 0 ? x + a : x - a - w + 1, Y + q, w, hh, c);
  if (k === 'su') { b(4, 0, 2, 3, C('#1c2028')); b(4, 0, 1, 2, C('#c4ecff')); if (nf && tint) tint(d > 0 ? x : x - 5, Y + 5, 6, 6, C('#bfe8ff'), .22); }
  else if (k === 'be') { b(4, 1, 3, 2, C(['#2a2a32', '#c84a6a', '#3a6a9a', '#e0c040'][p.id & 3])); b(4, 1, 2, 1, C('#b8d8a0')); }
  else if (k === 'ke' && p._teY < 2000) { b(4, 1, 2, 4, C(['#2a2a32', '#c0c4cc', '#3a4a7a'][p.id % 3])); b(4, 0, 2, 1, C('#b8d8a0')); b(5, 3, 1, 2, C('#8a9098')); }
  else if (k === 'ke') { const c = C(['#e8e8f0', '#d85a7a', '#3a5aa0', '#c8ccd4', '#2a2a32'][p.id % 5]); b(4, 1, 2, 2, C('#c4ecff')); b(5, 2, 1, 3, c); b(3, -1, 3, 1, c); }
  else if (k === 'si') { b(3, 3, 6, 7, C('#e4e0d4')); b(3, 3, 6, 1, C('#5a5a5a')); b(4, 1, 2, 1, C('#8a8a86')); b(4, -1, 4, 1, C('#a8a69e')); b(7, 1, 1, 1, C('#8a8a86')); b(6, 3, 1, 7, C('#c4c0b4')); }
  else if (k === 'bu') { b(4, 1, 3, 3, C('#f8f2e2')); b(4, -1, 3, 1, C(['#8a5a3a', '#3a6a5a', '#5a6a9a', '#a84a4a'][p.id & 3])); }
  else if (k === 'ma') { b(4, 2, 4, 4, C(['#f0c840', '#e86a5a', '#5ab0d8', '#f08ab0'][p.id & 3])); b(5, 1, 2, 2, C('#ffffff')); } }
/* 引いた画面では、手もとの小さな光だけ */ const chiisai = (h, p, x, y, d, k) => { if (k === 'su') h.box(d > 0 ? x + 2 : x - 4, y + 12 - (p.kid ? 4 : 0), 2, 2, C('#c4ecff')); else if (k === 'si') h.box(d > 0 ? x + 2 : x - 6, y + 14, 4, 4, C('#e4e0d4')); };
/* 家のソファやこたつで */ const ie = (G, p, a) => /^(tv|tea|read|movie|snack|rest)$/.test(a) && (G.year || 2026) > 2010 && (p.id * 3 + (G.min / 11 | 0)) % 5 < 3 && mono(G, p) === 'su';
const say = (p, G, t) => { const k = p.st !== 1 && p.st !== 2 || p.act === 'hiru' ? ima(G, p) : p.st === 2 && !p.hold ? ima(G, p) : ''; return k ? t('temo.' + k) : p.st > 1 && oto(G, p) ? t('temo.oto') : ''; };
/* 耳で音楽を聴いている人。1 頭にかけるヘッドホン 2 コードのあるイヤホン 3 コードのないイヤホン。持ち歩けるカセットの機械は1979年7月から。聴く人の割合と、形が変わる年は作りもの(コードのない形は、2020年12月に売れたイヤホンの25.8%。BCN調べ) */
const OT = [[1979, 0], [1981, .06], [1985, .16], [1995, .22], [2005, .27], [2015, .36], [2026, .46]], WL = [[2016, 0], [2018, .12], [2021, .5], [2026, .85]];
function oto(G, p) { const y = G.year || 2026; if (y < 1980 || !h1 || !p.age || p.age < 13 || p.age > 59 || p.kid || p.kind === 'hai' || p.kind === 'reg' || p.gt > 0 || p.tug || p.cha || p.hare || p.dg || /* 頭にヘッドホンの人には重ねない */ (root.ART.BODY[p.body] || {}).h === 'phone') return 0; const s = p.st; if (!(s === 7 || s === 6 || s === 2 || s === 11 || s === 12 || s === 13 || s === 16 || s === 17)) return 0;
  if (p._otD !== G.day || p._otY !== y) { p._otD = G.day; p._otY = y; p._ot2 = h1(p.id * 13 + 7, 901) < li(OT, y) * (p.age < 40 ? 1 : .4) && h1(p.id * 3 + 1, G.day + 77) < .75 ? y < 1989 && h1(p.id, 902) < (y < 1986 ? 1 : .5) ? 1 : h1(p.id, 903) < li(WL, y) ? 3 : 2 : 0; } return p._ot2; }
/* 耳のところ。y は絵の足もと、sit はすわった形の番号 */ function mimi(h, p, x, y, d, sit, k) { const Y = y + (sit ? 12 : 16), o = sit === 8 ? 1 : 0, b = (a, q, w, hh, c) => h.box(d > 0 ? x + a + o : x - a - o - w, Y + q, w, hh, C(c)); if (k === 1) { b(-1, 3, 2, 1, '#c8ccd4'); b(-2, 2, 1, 1, '#c8ccd4'); b(-2, 1, 2, 2, ['#e8703a', '#3a4a6a', '#d84a5a'][p.id % 3]); } else if (k === 2) { const c = (p._otY || 0) < 2002 ? '#c4c8d0' : '#ffffff'; b(-1, 0, 1, 1, c); b(-1, -1, 1, 3, c); } else b(-1, 1, 1, 2, '#ffffff'); }
/* いま、その場に立って見ている人。印をつけるのに使う */ const tomaru = (G, p) => p.st === 6 || p.st === 11 || p.st === 12 || p.st === 13 || p.st === 16 ? ima(G, p) : '';
root.TEMO = { oto, mimi, tomaru, bell, mono, ima, pose, draw, chiisai, ie, say, init: h => { h1 = h; } };
})(typeof window !== 'undefined' ? window : globalThis);
