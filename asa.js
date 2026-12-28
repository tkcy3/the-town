// The Town of LIFE：朝の早い街。散歩、ジョギング、犬の散歩、早出の人。
// 根拠：大人の平日の起床は平均6:32（学研教育総合研究所の調査を引いた nippon.com）。朝7時半〜8時に働いている人は1995年14%→2015年20%（NHK放送文化研究所 国民生活時間調査を引いたプレジデントオンライン）
// 人の割合、出る時刻、年ごとの増え方は作りもの
(function (root) { 'use strict';
const h1 = (a, b) => { let x = Math.imul(a + 7919, 374761393) ^ Math.imul(b + 104729, 668265263); x = Math.imul(x ^ x >>> 13, 1274126177); return ((x ^ x >>> 16) >>> 0) / 4294967296; };
const BAD = /^(pupil|en|oya|nyukyo|iryo|kid|hotel|visit|sai|oma|teach)$/;
/* 朝に行ける所。家の場所ごとに、近い所から選ぶ */
function saki(G) { const o = { C: [], D: [] }, C = G.C || {}, M = G.MC || {}, ok = u => u && typeof u === 'object' && !u.gone && !u.rest && !(u.b && u.b.gone); if (ok(M.koen)) o.C.push(M.koen); const n = G.people.find(p => p.kind === 'near' && !p.gone && p.plan.some(e => e[1] && e[1].t === 'koen')); if (n) { const e = n.plan.find(e => e[1] && e[1].t === 'koen'); if (ok(e[1])) o.D.push(e[1]); } return o; }
function machi(p) { const u = p.home; return typeof u === 'object' && u && u.b ? u.b.town === 'C' ? 'C' : u.b.town === 'D' ? 'D' : '' : /^[WR]$/.test(u) ? 'C' : u === 'V' ? 'D' : ''; }
function after(G) { if (!G.wdOf || !root.FUSHI) return; const F = root.FUSHI.u, K = root.KOYOMI, y = G.year, n = G.day - G.wdOf(y), mo = K.at(y, n).m, off = K.off(y, n), S = saki(G), D = G.day, sh = mo > 10 || mo < 3 ? .4 : mo > 4 && mo < 9 ? -.25 : 0, jy = y < 1980 ? .012 : y < 2000 ? .03 : y < 2010 ? .05 : .075;
  for (const p of G.people) { if (p.asa) { if (p.asa.k === 'inu') p.dg = 0; p.asa = null; }
    if (p.gone || !p.plan || !p.plan.length || p.fz || p.kid || p.tod || p.keep || p.tug || p.rm || !(p.age > 17) || BAD.test(p.kind)) continue; const q = k => h1(p.id * 13 + k, D * 7 + 3), z = k => h1(p.id * 17 + k, 5), a = p.age;
    /* 散歩は毎朝の習慣。歩く人は決まっていて、雨の日は出ない */
    const m = machi(p), l = S[m]; if (l && l.length && (!G.wea || z(1) < .07) && q(1) < .85) { const v = z(1), k = v < .07 ? 'inu' : a > 57 && a < 88 ? v < .6 ? 'san' : '' : a < 58 ? v < .07 + jy ? 'jog' : v < .19 + jy ? 'san' : '' : ''; if (k) { const t = 5.05 + sh + (a > 57 ? .1 : .3) + z(2) * 1.25 + q(2) * .15, len = k === 'jog' ? .55 : .75 + z(3) * .35, u = l[p.id % l.length], H = p.home; if (t > 4.7 && F.inn(p, t - .1, t + len + .35)) { const at = p.plan.slice().sort((x, w) => x[0] - w[0]).filter(e => e[0] <= t).pop(), nemu = !at || /^sleep/.test(at[2] || ''); const e = H === 'V' || H === 'W' || H === 'R' ? [[t, u, k === 'jog' ? 'bench' : a > 57 && q(4) < .5 ? 'taiso' : 'bench', k === 'jog' ? 3 : 9]] : [[t, u, a > 57 && q(4) < .5 ? 'taiso' : 'bench', k === 'jog' ? 3 : 9]]; if (nemu && typeof H === 'object') e.unshift([Math.max(4.55, t - .3), H, 'tea']); F.ire(p, Math.max(4.52, t - .3), t + len, e, [t + len, H, typeof H === 'object' ? 'bf' : '']); p.asa = { k, a: t * 60, b: (t + len) * 60 + 75 }; if (k === 'inu') p.dg = 1; continue; } } }
    /* 早出の人。休みの日は、早めのおでかけ */
    if (G.ek && /^(gan|oms|sho)/.test(G.ek)) continue; const P = p.plan.slice().sort((x, w) => x[0] - w[0]), i = P.findIndex(e => e[0] > 4.6 && e[1] !== p.home); if (i < 0) continue; const e = P[i], hk = p.work && e[1] === p.work; if (off && hk || e[0] < 6.4 || e[0] > (off ? 11.6 : 8.9) || !(e[1] === 'Z' || hk) || p.home === e[1] && !hk) continue; if (z(5) >= (hk ? y < 2000 ? .1 : .15 : off ? .3 : y < 2000 ? .24 : .27)) continue; const t = hk ? 5.9 + z(6) * .7 : 5.15 + z(6) * 1.35, H = p.home; if (t > e[0] - .3) continue; const pl = P.filter((w, j) => j === i || w[0] < t - .55 || j > i); e[0] = t; if (hk) e[2] = 'desk'; if (typeof H === 'object') pl.push([Math.max(4.55, t - .5), H, 'bf']); p.plan = pl.sort((x, w) => x[0] - w[0]); p.asa = { k: 'haya', a: t * 60, b: t * 60 + 70 }; } }
/* いま、朝の用事で外を歩いているか */
const ima = (G, p) => { const s = p.asa; return s && G.min >= s.a - 2 && G.min < s.b && p.st > 1 ? s.k : ''; };
const hayai = (G, p) => p.asa && p.asa.k === 'jog' && p.st === 2 && ima(G, p) ? 1.75 : 1;
const say = (p, G, t) => { const k = ima(G, p); return k && k !== 'haya' && p.st === 2 ? t('asa.' + k) : ''; };
const asa = (G, p) => G.min >= p.asa.a - 3 && G.min < p.asa.b;
root.ASA = { asa, after, ima, hayai, say };
})(typeof window !== 'undefined' ? window : globalThis);
