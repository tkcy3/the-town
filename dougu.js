// 仕事の道具。机の上の物が、年と会社で入れかわる。手書きと電話 → ワープロとFAX → みんなで使うパソコン → 一人一台 → 薄い画面 → ノートパソコン
/* 根拠（数字は、その年に持っている割合）：
   FAX 事業所の13%(1983)、29.6%(1985)、49.6%(1987)、74.5%(1991)、84.9%(1997)。ワープロ 6.7%(1985)、36.0%(1991)、42.2%(1997)。パソコン 10.3%(1985)、27.9%(1991)、47.3%(1998)。中央調査社「事業所機器リポート'98」、中央調査報508
   一人一台 「80%以上が使う」職場の約6割は1998年より後にそうなった(JILPT)。市区町村の職員は1台に4.6人(1998年度)、2.4人(2000)、1.7人(2001)。メールを使う会社 57.4%(1998)、88.2%(2000)。情報通信白書、通信利用動向調査
   薄い画面 2002年に国内で液晶463万台、ブラウン管173万台(前の年はほぼ同じ数。JEITA)。ノート 2000年度に出荷の半分をこえた(JEITA)が、会社で使うパソコンは2020年でもデスクトップが約55%(マイナビニュース 2020年4月)。仕事でFAXを使う人 43.7%(2022年度、CIAJ)
   会社ごとの早い遅いと年、市役所と職員室の年は作りもの */
(function (root) {
'use strict';
const A = root.ART, { C, mix, P, RH, shelf } = A, WH = C('#ffffff'), BL = C('#0a0c18'), NO = 9999;
const h = (n, k) => { let a = k * 7919 + 17; for (const c of n) a = Math.imul(a ^ c.charCodeAt(0), 16777619) >>> 0; return a >>> 7; };
// ---------- 年の表 ---------- [ワープロ, みんなのパソコン, 一人一台, 薄い画面, ノート, FAXが来る, FAXがなくなる]
const HAYA = /ゲームス|ドット|ネット|デザイン|投資|証券|総研|ひらめき|設計|建築|動画|はじめ|ロケット|どこでも|ロボット/, OSO = /まるふく|こだま|法律|信用金庫|協同|新聞|ひょうたん|会計/;
const T = [[1985, 1989, 1996, 2001, 2012, 1985, 2014], [1986, 1993, 1999, 2003, 2018, 1986, 2022], [1987, 1995, 2001, 2006, 2021, 1987, NO]];
const YAKU = [1985, 1995, 2001, 2006, 2021, 1986, NO], KYO = [1988, 1999, NO, NO, 2009, NO, NO], hyo = {};
const hy = n => hyo[n] || (hyo[n] = (k => T[k].map((y, i) => y === NO ? y : y + (i === 5 ? 0 : h(n, i) % 3 - 1)))(HAYA.test(n) ? 0 : OSO.test(n) ? 2 : 1));
const two = n => /ゲームス|ドット|投資|証券|総研|ひらめき/.test(n); /* 画面を二つ使う会社は、ノートにしない */
const dan = (l, y) => { let s = 0; for (let i = 0; i < 5; i++) if (y >= l[i]) s = i + 1; return s; };
let Y = 1975; /* いまの年度 */
const OF = /^(office|open|exec|server)$/, of = u => u.t === 'jimu' || u.t === 'mado' ? YAKU : u.t === 'staffr' ? KYO : hy(u.kn);
const st = u => { let s = dan(of(u), Y); if (u.kn) { if (s < 3 && /証券/.test(u.kn)) s = 3; if (s > 4 && two(u.kn)) s = 4; } return s; }, fax = u => { const l = of(u); return Y >= l[5] && Y < l[6]; };
const kuro = () => Y < 1984, tachi = () => Y >= 2012; /* 立って使う机 */
const key = u => OF.test(u.t) && u.b.town === 'A' ? u.aki || !u.kn ? '' : 'd' + st(u) + (fax(u) ? 'f' : '') + (tachi() ? 't' : '') : /^(jimu|mado|staffr)$/.test(u.t) ? 'd' + st(u) + (fax(u) ? 'f' : '') + (kuro() ? 'k' : '') : u.t === 'meet' && u.b.town === 'A' ? Y < 2003 ? 'd0' : 'd1' : '';
/* 年度が変わったら、変わった部屋だけ描きなおす */ function set(G, y) { Y = y; for (const u of G.units) { const k = key(u); if (u.dgk !== k) { if (u.dgk != null) G.dirty.add(u); u.dgk = k; } } }
// ---------- 席にある道具 ---------- k=机の種類、v=柄の番号、s=左右(0か1)
function mochi(u, k, v, s) { const a = st(u); if (k === 'D') return a < 3 ? 'dai' : 'cad'; if (k === 'N') return 'lab'; if (k === 'W') return 'nui'; if (k === 'Y') return 'mokei'; if (k === 'F' || k === 'Z' || k === 'T') return a > 4 ? 'noteH' : 'hiroge'; if (k === 'Q') return s ? '' : a < 4 ? 'tan' : 'lcd'; if (k === 'B') return a < 4 ? 'juwaP' : 'juwa';
  if (k === 'H') return a < 3 ? 'kami' : ['pc', 'lcd', 'note'][a - 3]; if (a > 2) return ['pc', 'lcd', 'note'][a - 3]; return (k === 'P' ? (v + s) % 2 : v % 2) && a ? a > 1 ? 'pc' : 'wapro' : 'kami'; }
// ---------- 絵 ---------- x,y は机の上の左下。幅5
const kami = (q, x, y, v) => { const n = 2 + v % 2; q.r(x, y - n, 5, n, '#f4f0e0').r(x, y - n + 1, 5, 1, '#cfc8b0'); if (v % 3) q.r(x + 1, y - n - 1, 2, 1, '#5a6068').p(x + 3, y - n - 1, '#c84a3a'); };
const wapro = (q, x, y) => q.r(x, y - 5, 5, 4, '#e6e1cf').r(x + 1, y - 4, 3, 2, '#1e3a2a').r(x + 1, y - 4, 2, 1, '#7af09a').r(x + 1, y - 6, 3, 1, '#ffffff').r(x, y - 1, 5, 1, '#a8a28e');
const crt = (q, x, y, v, cad) => { q.r(x, y - 5, 5, 4, '#dcd5bd').r(x + 4, y - 4, 1, 3, '#b4ac92').r(x + 1, y - 4, 3, 2, cad ? '#16305c' : '#2f6aa8').p(x + 1 + v % 3, y - 4, '#eaf4ff').r(x, y - 1, 5, 1, '#a59d84'); if (cad) q.r(x + 1, y - 3, 3, 1, '#8ad0f0'); };
const lcd = (q, x, y, v, cad) => { q.r(x, y - 5, 5, 4, '#30363e').r(x + 1, y - 4, 3, 2, cad ? '#1c3c70' : '#7ac0dc').p(x + 2, y - 1, '#666666'); if (cad) q.p(x + 1, y - 4, '#ffffff').r(x + 2, y - 3, 2, 1, '#8ad0f0'); };
const note = (q, x, y, v, s) => { /* 横から見た、開いたノートパソコン */ const a = s ? x + 1 : x; q.r(a, y - 1, 4, 1, '#8a939c').r(s ? a : a + 3, y - 4, 1, 3, '#58b8ec').r(s ? a - 1 : a + 4, y - 4, 1, 3, '#4a525c'); };
const TW = (q, x, y, v) => q.r(x - 1, y - 5, 4, 4, '#181c26').r(x, y - 4, 2, 2, v % 2 ? '#70e0c0' : '#80a8ff').r(x + 3, y - 5, 4, 4, '#181c26').r(x + 4, y - 4, 2, 2, v % 3 ? '#ff90b0' : '#ffe080').p(x + 1, y - 1, '#666666').p(x + 5, y - 1, '#666666');
const den = (q, x, y) => kuro() ? q.r(x, y - 2, 3, 2, '#22262c').r(x - 1, y - 3, 5, 1, '#22262c').p(x + 1, y - 2, '#e8e8e0') : q.r(x, y - 2, 3, 2, '#e4dfcc').r(x, y - 3, 1, 2, '#6a7078').p(x + 2, y - 2, '#6a7078').p(x + 2, y - 1, '#5ab070');
const faxS = (q, x, y) => /* 台にのせて、机の物より高く */ q.r(x, y - 2, 5, 2, '#7c8890').r(x, y - 6, 5, 4, '#dcdace').r(x, y - 3, 5, 1, '#a09e92').r(x, y - 7, 2, 1, '#2c3238').p(x + 1, y - 5, '#40b070').r(x + 3, y - 5, 1, 1, '#4a5a68').r(x + 2, y - 8, 3, 2, '#ffffff'), faxL = (q, x) => q.r(x + 1, 16, 8, 7, '#9aa4a8').r(x + 2, 18, 6, 1, '#6a767c').r(x, 15, 10, 1, '#c4ccd0').r(x, 11, 10, 4, '#eceae2').r(x, 14, 10, 1, '#b0b0a4').r(x, 10, 3, 2, '#3a4048').r(x + 5, 12, 3, 1, '#4a5a68').p(x + 8, 12, '#40b070').r(x + 4, 9, 5, 2, '#ffffff').r(x + 5, 9, 3, 1, '#c8ccd0');
const put = (q, d, x, y, v, s) => { if (d === 'kami') kami(q, x, y, v); else if (d === 'wapro') wapro(q, x, y); else if (d === 'pc' || d === 'tan' || d === 'juwaP') crt(q, x, y, v); else if (d === 'cad') (Y < 2004 ? crt : lcd)(q, x, y, v, 1); else if (d === 'note') note(q, x, y, v, s); else lcd(q, x, y, v); };
/* 机の種類ごとに、上にのせる物。desk は offices.js が先に描く */
function nose(q, u, k, x, v, fx) { const a = st(u), t2 = u.kn && two(u.kn) && a > 3, m = s => mochi(u, k, v, s);
  if (k === 'P') { put(q, m(0), x + 9, 15, v, 0); put(q, m(1), x + 19, 15, v + 1, 1); if (fx) faxS(q, x + 14, 15); else if (a < 5) den(q, x + 15, 15); else if (v % 2) q.r(x + 16, 13, 1, 2, '#5ab05a').p(x + 15, 12, '#5ab05a').p(x + 17, 12, '#6ac06a'); }
  else if (k === 'R' || k === 'S') { const y = k === 'S' && tachi() ? 12 : 15; if (t2) TW(q, x + 11, y, v); else { const d = m(0); put(q, d, x + 10, y, v, 0); if (fx) faxS(q, x + 15, y); else if (a < 5 && v % 2 || d === 'wapro') den(q, x + 16, y); } }
  else if (k === 'H') { put(q, m(0), x + 9, 14, v, 1); if (a < 5) den(q, x + 4, 14); else q.r(x + 3, 12, 4, 2, '#f4f0e0'); } else if (k === 'B') put(q, m(0), x + 10, 15, v, 0); else if (k === 'Q') put(q, m(0), x + 13, 13, v, 0); else if (k === 'D' && a > 2) { put(q, 'cad', x + 11, 15, v, 0); q.r(x + 17, 14, 4, 1, '#f8f6ec').r(x + 18, 13, 3, 1, '#a8c8f0'); }
  else if (k === 'T') { if (a > 4) note(q, x + 16, 15, v, 0); else q.r(x + 15, 14, 5, 1, '#fbf8ec').p(x + 17, 13, '#c84a3a'); } }
/* 役員の机 */ const yakuin = (q, u) => { const a = st(u); if (a < 3) { kami(q, 33, 14, 1); den(q, 39, 14); } else { put(q, ['pc', 'lcd', 'note'][a - 3], 33, 14, 1, 0); } };
/* 昔の電算室。大きな箱と、回る磁気テープ */ const densan = u => u.t === 'server' && Y < 1999; function densanE(q) { q.r(2, 2, 43, 21, '#c8ccc0').r(2, 2, 43, 1, '#eef0e6'); for (let i = 0; i < 3; i++) { const x = 3 + i * 14; q.r(x, 3, 13, 20, '#dcdccc').r(x + 12, 3, 1, 20, '#a4a698').r(x + 1, 5, 10, 8, '#2c3438').r(x + 1, 15, 10, 1, '#4a6a9a').r(x + 1, 17, 10, 5, '#c0c2b2'); for (const o of [2, 7]) q.r(x + o, 6, 3, 3, '#d8b070').p(x + o + 1, 7, '#2c3438'); q.r(x + 4, 10, 4, 2, '#8a9298'); } }
/* 市役所の事務室。絵の土台は machi.js と同じ */ function jimu(u) { const w = u.w, n = u.v > 1, q = P(w, RH), a = st(u), f = fax(u); q.r(0, 0, w, RH, n ? '#f4f4ee' : '#dedccc').r(0, 17, w, 6, n ? '#d4d0c0' : '#b8b4a0').r(0, RH - 1, w, 1, '#7a7668'); A.win(q, 6, 3, w - 40, 7);
  for (let i = 0; i < 4; i++) { const x = 5 + i * 21, d = seki(u, i); q.r(x, 15, 18, 2, n ? '#e8dcc0' : '#9aa49c').r(x, 15, 18, 1, n ? '#f8f0dc' : '#b8c2ba').r(x + 1, 17, 5, 6, n ? '#c8b898' : '#7e8a82').r(x + 16, 17, 1, 6, '#6a7470'); put(q, d, x + 2, 15, i + u.v, 0); if (a < 4) kami(q, x + 12, 15, i + 1 + u.v); if (i % 2 === u.v % 2) den(q, x + 8, 15); }
  if (f) { shelf(q, w - 11, 3, 10, 20, u.v + 3); faxL(q, w - 22); } else shelf(q, w - 22, 3, 20, 20, u.v + 3); return q; }
/* 市役所の席の道具。ワープロは部屋に一台、パソコンもはじめは一台 */ const seki = (u, i) => { const a = st(u); return a > 2 ? ['pc', 'lcd', 'note'][a - 3] : a && i === (u.v % 2 ? 0 : 1) ? a > 1 ? 'pc' : 'wapro' : 'kami'; };
/* 市役所の窓口 */ function mado(u) { const q = A.ROOM.mado(u.w, u.v); if (!u.v && Y >= 1988) for (let i = 0; i < 3; i++) (Y < 2006 ? crt : lcd)(q, 45 + i * 26, 14, i); return q; }
/* 職員室。いまの絵の画面を消して、その年の道具を置く */ function shokuin(u) { const q = A.ROOM.staffr(u.w, u.v), a = st(u); for (let i = 0; i < 3; i++) { const x = 10 + i * 29; q.r(x + 13, 12, 6, 3, '#ece8dc'); put(q, a > 4 ? 'note' : a && i === 1 ? a > 1 ? 'pc' : 'wapro' : 'kami', x + 13, 15, i, 0); } return q; }
const art = u => u.t === 'jimu' ? jimu(u) : u.t === 'mado' ? mado(u) : u.t === 'staffr' ? shokuin(u) : null;
/* 部屋に一台のFAX。棚や鉢植えの所に置く。置く所がなければ、机のまん中 */ function faxAt(u, p) { if (u.fxp && u.fxp[0] === p) return u.fxp[1]; let i = p.mods.findIndex(m => /^[COXKLV]$/.test(m[0]) || m[0] === 'A' || m[0] === 'M' || m[0] === 'U'), r = i < 0 ? null : [i, 1]; if (!r) { i = p.mods.findIndex(m => m[0] === 'P'); if (i < 0) i = p.mods.findIndex(m => m[0] === 'R' || m[0] === 'S'); if (i >= 0) r = [i, 0]; } u.fxp = [p, r]; return r; }
const faxI = (u, p) => fax(u) ? faxAt(u, p) : null;
// ---------- 動く所 ---------- FAXの紙と、磁気テープ
function fx(u, r, tk) { if (densan(u)) { const m = root.OFFICE.plan(u).m, r0 = r; if (m) r = (x, y, w, h, c) => r0(u.w - x - w, y, w, h, c); for (let i = 0; i < 3; i++) for (const o of [2, 7]) { const a = (tk >> 1) + i * 3 + o & 3; r(3 + i * 14 + o + (a === 1 || a === 2 ? 2 : 0), 6 + (a > 1 ? 2 : 0), 1, 1, C('#8a6a3a')); } if (tk >> 3 & 1) r(6, 15, 2, 1, C('#f0a040')); return true; }
  if (u.here < 1 || !(u.t === 'office' || u.t === 'open' || u.t === 'jimu') || !u.dgk || !u.dgk.includes('f')) return false; const a = (tk + u.x * 3) % 700; if (a > 150) return false; const k = Math.min(2, a >> 5); let x, y, w; if (u.t === 'jimu') { x = u.w - 18; y = 9; w = 5; } else { const p = root.OFFICE.plan(u), i = faxAt(u, p); if (!i) return false; const m = p.mods[i[0]], X = m[1]; x = i[1] ? X + 4 : X + (m[0] === 'P' ? 16 : 17); y = i[1] ? 9 : m[0] === 'S' && tachi() ? 4 : 7; w = i[1] ? 5 : 3; if (p.m) x = u.w - x - w; } r(x, y - k, w, k + 1, WH); if (k > 1) r(x + 1, y - k + 1, w - 2, 1, C('#8a94a0')); return false; }
// ---------- 言葉 ---------- いる席の道具に合わせる
function say(u, p, G) { if (u.t !== 'jimu' && u.t !== 'office' && u.t !== 'open') return ''; const t = root.TEXT.t; let d = ''; if (u.t === 'jimu') d = seki(u, (p.pos % 100) % 4); else { const l = root.OFFICE.plan(u).seats, s = l[p.pos >= 100 ? l.length - 1 : p.pos % l.length]; if (!s || !s[5]) return ''; d = mochi(u, s[5], s[6], s[7]); }
  if (!d) return ''; const q = (p.id * 7 + G.day * 3 + (G.min / 50 | 0)) % 3; if (d === 'kami' && q === 2 && u.dgk && u.dgk.includes('f')) d = 'fax'; if (d === 'pc' && st(u) < 3) d = 'pcM'; if ((d === 'pc' || d === 'lcd') && q === 2 && Y >= 1999) d = 'mail'; if (d === 'note' && q === 2 && Y >= 2020) d = 'kaigi'; if (d === 'tan') d = 'mado'; if (d === 'juwaP') d = 'juwa'; return t('dou.' + d + (/^(kami|wapro|pc|lcd|note)$/.test(d) ? q % 2 : '')); }
/* 立って使う机がなかったころと、製図台がなくなったあとは、いすに座る */ const SIT = [6, 8, 6, 6, 8, 7, 6, 8, 6, 9], ps = (u, s) => s[5] === 'S' && !tachi() || s[5] === 'D' && st(u) > 2 ? SIT : s[2];
// ---------- 「これ、なに？」の印 ---------- [番号, 左, 部屋の上からの段, 幅, 高さ]
const NA = { kami: 'tegaki', wapro: 'wapro', pc: 'pasokon', cad: '', lcd: 'usugata', note: 'notepc' };
function mono(u) { const o = [], a = st(u); if (densan(u)) return [['densan', 4, 3, 40, 20]]; if (u.t === 'jimu') { const w = u.w; for (let i = 0; i < 4; i++) { const d = NA[seki(u, i)]; if (d) o.push([d, 6 + i * 21, 9, 6, 7]); } o.push(['jimuden', 13 + (u.v % 2) * 21, 11, 5, 5]); if (fax(u)) o.push(['fax', w - 22, 8, 10, 8]); return o; }
  if (u.t !== 'office' && u.t !== 'open' || u.aki) return o; const p = root.OFFICE.plan(u), f = faxI(u, p); p.mods.forEach(([k, X, v0], i) => { const v = v0 + p.v, A = (id, x, y, w, hh) => { if (id) o.push([id, p.m ? u.w - x - w : x, y, w, hh]); }; if (f && f[0] === i) A('fax', f[1] ? X : X + (k === 'P' ? 14 : 15), f[1] ? 9 : 7, f[1] ? 10 : 5, f[1] ? 14 : 8); if (f && f[0] === i && f[1]) return; if (k === 'P') { A(NA[mochi(u, k, v, 0)], X + 8, 9, 7, 7); A(NA[mochi(u, k, v, 1)], X + 18, 9, 7, 7); if (a < 5 && !(f && f[0] === i)) A('jimuden', X + 14, 11, 5, 5); } else if (k === 'R' || k === 'S') A(NA[mochi(u, k, v, 0)], X + 9, 9, 7, 7); else if (k === 'D' && a < 3) A('seizudai', X + 9, 8, 14, 9); }); return o; }
root.DOUGU = { y: () => Y, set, key, art, nose, fx, say, ps, mono, faxI, faxL, yakuin, densan, densanE, tachi, st, hy, YAKU, KYO };
})(typeof window !== 'undefined' ? window : globalThis);
