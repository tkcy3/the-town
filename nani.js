// 英語版だけの「What’s this?」。日本の暮らしの物、場所、行事に、1〜2文の説明をつける。日本語版では何もしない
// 言葉は NOTES。[ローマ字の名前, 説明]。年で変わる説明は {はじまる年: 文}。実在の地名、店名、商品名は書かない。確かめは tools/i18n.js
(function (root) {
'use strict';
const NOTES = {
  // ---------- 家の中 ----------
  kotatsu: ['Kotatsu', 'A low table with a heater underneath and a quilt over it. In winter the whole family gathers here, and getting up again is the hard part.'],
  futon: ['Futon', 'Bedding spread right on the tatami, the woven-straw floor. Fold it away in the morning and the bedroom is a living room again.'],
  shoji: ['Shoji', 'A sliding screen of thin wood and white paper. It lets soft daylight into the room.'],
  tokonoma: ['Tokonoma', 'An alcove kept for a hanging scroll and flowers. The seat closest to it is the place of honor.'],
  genkan: ['Genkan', 'The entrance, where shoes come off. “Tadaima,” I’m home, says the one coming in. “Okaeri,” welcome back, says the one inside.'],
  ofuro: ['Ofuro', 'The bath at home. You wash and rinse first, then soak, so the whole family can share the same hot water.'],
  hina: ['Hina dolls', 'Dolls in old court dress, set out before March 3 with a wish for daughters to grow up healthy and happy.'],
  koinobori: ['Koinobori', 'Carp streamers for Children’s Day, May 5. In an old legend a carp swims up a mighty river and becomes a dragon. Families hope for children just as strong.'],
  tanabata: ['Tanabata', 'Two stars, parted by the Milky Way, meet once a year on July 7. People write wishes on strips of paper and hang them on bamboo.'],
  mukaebi: ['Mukaebi', 'A small fire by the door, lit at Obon to show the family’s ancestors the way home. A few days later, another one sees them off.'],
  // ---------- 通り ----------
  shotengai: ['Shotengai', 'A street of small family shops, many with the family living upstairs. The arch reads “Hidamari Shopping Street.” Hidamari is a sunny spot.'],
  postbox: ['Maru-posuto', 'The round red mailbox. New ones have been square since 1970, but some of these are still repainted, loved and in use.'],
  akadenwa: ['Aka-denwa', 'A red public telephone, looked after by the shop. Ten yen buys three minutes in town, so people come with a stack of coins.'],
  midori: ['Phone booth', 'Green telephones take a prepaid card as well as coins, so nobody has to keep feeding in ten-yen pieces.'],
  jihanki: ['Jihanki', { 1975: 'A vending machine. They stand outside shops and in stations, ready day and night.', 1977: 'A vending machine. Many sell hot drinks right beside the cold ones, and a warm can is a small joy on a winter evening.' }],
  fumikiri: ['Fumikiri', 'A level crossing. The bell clangs, the bars come down, and everybody waits together for the train.'],
  akichi: ['Akichi', 'An empty lot with a pile of concrete pipes. Until something is built here, it belongs to the children.'],
  koban: ['Koban', 'A small neighborhood police post. People stop by to ask the way, or to hand in something they found.'],
  dote: ['Dote', 'A grassy riverbank. It keeps the river in its place, and gives the town somewhere to walk, picnic and watch the sun go down.'],
  dagashi: ['Dagashi-ya', 'A shop of tiny sweets and toys at prices a child can pay. Choosing takes far longer than eating.'],
  wagashi: ['Wagashi', 'Sweets of rice, sugar and bean paste, shaped to match the season. They go well with green tea.'],
  tofu: ['Tofu-ya', 'A shop that makes its own tofu, fresh each day. Customers bring a bowl from home to carry it back in.'],
  sozai: ['Sozai', 'Ready-made side dishes, sold by weight or by the piece. On a busy evening, dinner is half done here.'],
  ocha: ['Ocha', 'Green tea leaves, sold in packets and tins. Pour the hot water when a guest arrives, and the talk can begin.'],
  // ---------- 食べる、飲む ----------
  teishoku: ['Teishoku', 'A set meal on one tray: rice, miso soup, pickles and a main dish. It’s everyday food, and it fills you up.'],
  udon: ['Udon', 'Thick, soft wheat noodles in hot broth. Slurp away. Here, nobody minds the sound.'],
  yakitori: ['Yakitori', 'Bite-size chicken on skewers, turned over the coals. The usual question is “salt, or sweet soy sauce?”'],
  tonkatsu: ['Tonkatsu', 'A thick pork cutlet in crisp breadcrumbs, with rice, miso soup and a small mountain of shredded cabbage.'],
  curry: ['Kare raisu', 'Curry, the Japanese way: thick, gently spiced and poured over rice. Families cook it at home, and children cheer for it at school lunch.'],
  chuka: ['Machi-chuka', 'The neighborhood Chinese diner, cooking to local taste: ramen, fried rice, and dumplings from a hot pan.'],
  gyoza: ['Gyoza', 'Dumplings of meat and cabbage, fried until the bottoms are crisp. Take them home while they’re hot.'],
  gyudon: ['Gyudon', 'Thin slices of beef and onion, simmered in sweet soy sauce, on a bowl of rice. It arrives almost before you sit down.'],
  ramen: ['Ramen', 'Wheat noodles in a rich hot soup. People come alone, eat fast, and leave happy.'],
  sushi: ['Sushi-ya', 'At the counter, the chef makes each piece in front of you. Fingers are perfectly fine.'],
  oden: ['Oden', 'Radish, eggs and fish cakes, simmered for hours in a light broth. Best on a cold night, with a dab of mustard.'],
  yakiniku: ['Yakiniku', 'You grill small slices of meat at your own table. Somebody always ends up doing all the turning.'],
  soba: ['Tachigui soba', 'Buckwheat noodles, eaten standing up. The bowl comes quickly enough to catch the next train.'],
  izakaya: ['Izakaya', 'Part pub, part kitchen. Small plates go in the middle for everybody, and the evening often starts with “beer, for now.”'],
  snack: ['Sunakku', 'A “snack” is a tiny bar run by a “mama” who chats with everyone across the counter. Sooner or later, somebody sings.'],
  karaoke: ['Karaoke', 'A private room with a microphone, rented by the hour. You sing only for your friends. The word means “empty orchestra.”'],
  kissaten: ['Kissaten', 'An old-style coffee house. One cup, a soft seat, and nobody hurries you.'],
  manga: ['Manga kissa', 'A café with walls of comic books. You pay for the time, and read as many as you can.'],
  famiresu: ['Famiresu', 'A “family restaurant.” The menu has a bit of everything, so grandparents and small children can share a table.'],
  konbini: ['Konbini', 'A convenience store. Rice balls, hot snacks, socks, stamps, an umbrella when it rains: whatever you forgot, it’s here.'],
  kiosk: ['Station kiosk', 'Newspapers, gum and tea in a space the size of a closet. The clerk knows hundreds of prices, and often has a regular’s change ready.'],
  // ---------- 駅 ----------
  dengonban: ['Dengonban', 'The station message board. Before mobile phones, you chalked “Gone ahead, see you there” and trusted your friend to look.'],
  kaisatsu: ['Kaisatsu', { 1975: 'The ticket gate. The station staff clip every ticket by hand, one passenger after another.', 1992: 'The ticket gate. A paper ticket goes in here and pops up at the far end, ready for you to take.', 2001: 'The ticket gate. Touch your card to the light and keep walking. Paper tickets still work too.' }],
  // ---------- 銭湯 ----------
  sento: ['Sento', 'The neighborhood public bath. Everybody washes first, sitting on a low stool, then sinks into the big hot tub together.'],
  noren: ['Noren', 'The cloth in the doorway says “yu,” hot water. It’s hung out when the bath opens.'],
  bandai: ['Bandai', 'The raised seat by the entrance. From here the owner takes the money, sells soap, and keeps a quiet eye on everyone.'],
  mural: ['Penki-e', 'A mountain view painted across the bathhouse wall, so you can soak as if you were outdoors.'],
  entotsu: ['Entotsu', 'The bathhouse chimney. It rises above the roofs, so everyone can see where the bath is.'],
  // ---------- 神社と寺 ----------
  jinja: ['Jinja', 'A Shinto shrine, home to the gods of the neighborhood. Festivals, New Year, a small wish on the way home: it’s for all of them.'],
  torii: ['Torii', 'The gate to a shrine. Past it is sacred ground, so many people give a small bow before they walk through.'],
  komainu: ['Komainu', 'Stone lion-dogs that guard the shrine in pairs. Usually one has its mouth open and the other has it closed.'],
  saisen: ['Omairi', 'How to pray here: drop a coin in the box, bow twice, clap twice, make your wish, and bow once more.'],
  shimenawa: ['Shimenawa', 'A straw rope with folded white paper. It marks something sacred, like this old tree.'],
  otera: ['Otera', 'A Buddhist temple. Its bell, its garden and the family graves are part of the neighborhood’s year.'],
  jizo: ['Ojizo-san', 'A gentle guardian of children and travelers. The red bibs are gifts from people who come to pray.'],
  bonsho: ['Bonsho', 'The temple bell. On New Year’s Eve it rings 108 times, once for each of the worries that people are said to carry.'],
  ohaka: ['Ohaka-mairi', 'Family graves. In spring, at Obon and in autumn, people come to wash the stones and bring flowers and incense.'],
  // ---------- 行事 ----------
  hatsumode: ['Hatsumode', 'The first shrine or temple visit of the year. People stand in line to ask for health and good luck in the months ahead.'],
  kadomatsu: ['Kadomatsu', 'Pine and bamboo by the door, set out to welcome the gods of the New Year.'],
  osechi: ['Osechi', 'New Year dishes, each with a wish inside. Black beans are for working hard, and herring roe is for a big family.'],
  tako: ['Takoage', 'Flying kites is an old New Year’s game. All you need is a little wind and an open field.'],
  dondo: ['Dondo-yaki', 'In mid-January, New Year decorations are burned together. Rice cakes toasted over this fire are said to keep you well all year.'],
  seijin: ['Seijin-shiki', 'In January, towns hold a ceremony for those turning twenty. Many women wear furisode, a kimono with long, swinging sleeves.'],
  setsubun: ['Setsubun', 'The day before spring begins on the old calendar. People throw roasted beans and shout “Demons out! Good luck in!”'],
  valentine: ['Barentain', 'In Japan, it has long been girls and women who give chocolate today. Sometimes it means love, sometimes just thank you.'],
  whiteday: ['White Day', 'This one began in Japan. A month after Valentine’s Day, those who were given chocolate give something sweet in return.'],
  hanami: ['Hanami', 'A picnic under the cherry blossoms. The flowers won’t wait, so the whole town comes out at once.'],
  kohaku: ['Kohaku', 'Red and white side by side mean “congratulations.” The striped curtain comes out for graduations, first days and other happy occasions.'],
  gakunen: ['April start', 'In Japan the school year ends in March and begins in April, so goodbyes and first days both come around cherry blossom time.'],
  botan: ['Second button', 'After graduation, a girl might ask a boy for the second button of his uniform. They say it’s the one closest to his heart.'],
  randoseru: ['Randoseru', 'The sturdy school backpack. It’s made to last all six years of elementary school, so on day one it looks enormous.'],
  nyusha: ['Nyusha-shiki', 'Many companies welcome all their new graduates on the same day, around April 1, with speeches and brand-new suits.'],
  matsuri: ['Natsu-matsuri', 'The summer festival at the shrine. Many people come in yukata, a light cotton kimono, and stay for the dancing.'],
  yatai: ['Yatai', 'Food stalls that appear for festivals and vanish when they’re over. Half the fun is walking past all of them first.'],
  yagura: ['Bon-odori', 'A drum plays from the tower, and everybody dances around it in a circle. Copy the person in front and you’re in.'],
  chochin: ['Chochin', 'Lanterns of paper over thin rings. They fold flat, so they’re easy to put away until the next festival.'],
  obon: ['Obon', 'Midsummer days when the family’s ancestors are said to come home. Relatives travel back too, and the house is full again.'],
  keiro: ['Keiro no hi', 'A holiday to thank older people and wish them many more years. Children sing, and families stop by.'],
  tsukimi: ['Tsukimi', 'Moon viewing in autumn, with round white dumplings and pampas grass. In Japan, the marks on the moon are a rabbit making rice cakes.'],
  undokai: ['Undokai', 'School sports day. Red team against white: races, ball tosses, tug of war, and families cheering from their picnic sheets.'],
  shichigosan: ['Shichi-Go-San', 'Seven, five, three. At these ages, children dress up and visit the shrine. The long candy they carry home is a wish for a long life.'],
  xmas: ['Kurisumasu', 'Christmas Eve here is for sweethearts and children. The star of the table is a sponge cake with cream and strawberries.'],
  bonenkai: ['Bonenkai', 'A “forget-the-year party.” People from work eat, drink and let go of whatever went wrong since January.'],
  kagami: ['Kagami-biraki', 'Opening a sake barrel with wooden mallets, all together, to bring good fortune. Then everybody shares what’s inside.'],
  shinzen: ['Shinto wedding', 'The couple sip sake from three cups, three times each. With that, they are husband and wife.'],
  chapel: ['Chapel wedding', 'Many couples choose a chapel for the dress, the music and the walk down the aisle, whatever their own faith may be.'],
  oosoji: ['Oosoji', 'The big clean at the end of the year. Every corner gets scrubbed, so the New Year can start fresh.'],
  // ---------- 毎日 ----------
  taiso: ['Rajio taiso', 'A few minutes of exercises to a piano tune on the radio. Almost everyone in Japan grew up knowing the moves.'],
  kyushoku: ['Kyushoku', 'School lunch is eaten in the classroom. The children serve it themselves, and everybody has the same menu.'],
  soji: ['Soji', 'Pupils clean their own school: floors, blackboards, hallways and all. It’s simply part of the school day.'],
  bento: ['Bento', 'A lunch packed in a box: rice, a few small dishes, and usually something that makes you smile when you lift the lid.'],
  nabe: ['Nabe', 'One pot in the middle, and everybody eats from it. At the end, noodles or rice go into what’s left of the broth.'],
  shime: ['Shime', 'The bowl that closes the night. After drinks, quite a few people find room for ramen.'],
};
// 場所の札に出す説明。部屋の種類と番号、なければ種類だけ
const PLACE = { mise3: 'dagashi', mise7: 'tofu', mise15: 'gyoza', mise16: 'chuka', mise18: 'wagashi', mise21: 'gyudon', shop17: 'sozai', shop18: 'ocha', food1: 'udon', food2: 'yakitori', food3: 'curry', food5: 'chuka', food6: 'tonkatsu', food8: 'teishoku', ramen0: 'ramen', ramen1: 'sushi', izak4: 'oden', izak5: 'yakiniku', izak: 'izakaya', bar2: 'snack', kara: 'karaoke', cafe0: 'kissaten', cafe3: 'manga', rest2: 'famiresu', conv: 'konbini', koban: 'koban', dote: 'dote', sento: 'sento', jinja: 'jinja', otera: 'otera', ekai: 'kaisatsu', ebai: 'kiosk', chapel: 'chapel' };
// 見つけた場面と、行事の札に出す説明
const SCENE = { fam: 'kotatsu', bon: 'yagura', fes: 'matsuri', hatsu: 'hatsumode', kane: 'bonsho', tako: 'tako', dondo: 'dondo', mame: 'setsubun', shichi: 'shichigosan', moon: 'tsukimi', hanami: 'hanami', hanami2: 'hanami', kagami: 'kagami', valen: 'valentine', nyusha: 'nyusha', seijin: 'seijin', shinzen: 'shinzen', chapel: 'chapel', nyu: 'randoseru', csotsu: 'botan', sotsu: 'gakunen', dagashi: 'dagashi', sento: 'sento', asa: 'taiso', radio: 'taiso', kyu: 'kyushoku', toban: 'kyushoku', souji: 'soji', obento: 'bento', desk: 'bento', nabe: 'nabe', osechi: 'osechi', oso: 'oosoji', osoK: 'oosoji', izak: 'izakaya', nomi: 'izakaya', shime: 'shime', ramen: 'ramen', niku: 'yakiniku', kara: 'karaoke', konbini: 'konbini' };
const EV = { hatsu: 'hatsumode', seijin: 'seijin', dondo: 'dondo', setsu: 'setsubun', valen: 'valentine', white: 'whiteday', hina: 'hina', hanami: 'hanami', sotsu: 'gakunen', ksotsu: 'gakunen', nyu: 'randoseru', cnyu: 'gakunen', knyu: 'gakunen', csotsu: 'botan', nyusha: 'nyusha', kodo: 'koinobori', tana: 'tanabata', natsu: 'matsuri', obon: 'obon', keiro: 'keiro', tsukimi: 'tsukimi', undo: 'undokai', shichi: 'shichigosan', xmas: 'xmas', bonen: 'bonenkai', joya: 'bonsho', shinzen: 'shinzen', chapel: 'chapel' };
// 画面のボタンと遊び方の言葉
const UI = { b: 'What’s this?', off: 'Hide the marks', none: 'Nothing to explain right here. Try a street, a home or the shrine.', how: ['What’s this?', 'Tap the “?” at the top right and small marks appear on things you may not know. Tap a mark to read about it. Tapping the thing itself works too'] };

const yr = G => G.year || root.ERA.Y0, FH = 36, HW = () => root.HOME.HW;
/* ゲームの字では「’」「“」が全角の幅になるので、出すときはまっすぐな記号に */ const sq = s => s.replace(/[‘’]/g, "'").replace(/[“”]/g, '"'); UI.b = sq(UI.b); UI.none = sq(UI.none); UI.how = UI.how.map(sq);
const text = (id, y) => { const n = NOTES[id]; if (!n) return null; let s = n[1]; if (typeof s === 'object') { let b = ''; for (const k in s) if (+k <= y) b = s[k]; s = b; } return s ? [sq(n[0]), sq(s)] : null; };
const place = u => u && !u.units && (PLACE[u.t + u.v] || PLACE[u.t]) || '';
// ---------- 街にある物 ---------- いま映っている範囲にある、説明のある物。[番号, 左, 上, 幅, 高さ, 大事さ]。上は地面からの高さで、絵を描くときの box と同じ
function list(G, x0, x1, y0, y1) {
  const y = yr(G), m = G.min, k = G.ek, o = G.C, K = root.KOYOMI, n = G.wdOf ? G.day - G.wdOf(y) : -99, D = (a, b) => K.no(y, a, b), out = [], vis = (x, w) => x + w > x0 && x < x1;
  const add = (id, x, Y, w, h, p) => { const cx = x + w / 2, cy = Y - h / 2; if (cx > x0 && cx < x1 && cy > y0 && cy < y1) out.push([id, x, Y, w, h, p || 1, ie]); }; let ie = 0;
  // 部屋と店
  for (const u of G.units) { const b = u.b; if (u.gone || b.gone || b.hid || !vis(u.x, u.w)) continue; const Y = (u.f - 1) * FH + 28;
    if (u.t === 'home') { if (!u.h || u.aki || u.rest || Y < y0 || Y - 24 > y1) continue; ie = 1; const S = root.HOME.style(u), A = (id, a, q, w, h, p) => add(id, u.x + (S.m ? HW() - a - w : a), Y - q, w, h, p);
      u.h.z.forEach((z, i) => { const a = S.zx[i], w = z[1], t = z[0]; if (t === 'door') A('genkan', a + 2, 6, w - 4, 17); else if (t === 'futon') A('futon', a + 2, 15, w - 5, 8); else if (t === 'bath') A('ofuro', a + 12, 11, w - 18, 9); else if (t === 'kotatsu' || t === 'tatami') { const v = (S.v + i * 5) % 3; if (v === 0) A('shoji', a + 4, 2, 16, 13); if (v === 2) A('tokonoma', a + 4, 2, 15, 14); } });
      if (u.h.id === 'fam' || u.h.id === 'old' || u.h.ko) A('kotatsu', S.zx[1] + (u.h.id === 'fam' ? 24 : 26) + 3, 15, 22, 8, 2); ie = 0; continue; }
    if (u.t === 'sento') { if (u._s !== 'shut') { add('bandai', u.x + 1, 18, 17, 13, 2); add('mural', u.x + 160, 26, 50, 13, 2); } continue; }
    if (/^(jinja|otera|dote|ekai|ebai)$/.test(u.t)) continue; const id = place(u); if (id) add(id, u.x + u.w / 2 - 14, u.t === 'chapel' ? 60 : Y - 2, 28, 20); }
  // 商店街
  if (o && !o.gone && vis(o.gate - 40, o.apart.x + 700 - o.gate)) { const H = o.houses;
    add('shotengai', o.gate + 6, 90, 120, 22, 2); if (y < 1995) add('akadenwa', H[0].x + 58, 18, 11, 8, 2); if (y >= 1983 && y < 2016) add('midori', o.gate + 142, 36, 17, 32); add('postbox', o.sento.x - 32, 21, 9, 19, 2);
    for (const b of H) if (!b.gone && !b.hid && b.kind === 'house' && b.hue % 4 === 0 && 144 - b.shopw * 8 - 10 > 24) add('jihanki', b.x + b.shopw * 8 + 14, 24, 13, 20);
    if (!o.sento.gone && !o.sento.hid) { add('entotsu', o.sento.x + 212, o.sento.top * FH + 60, 12, 46); if (m >= 895 && m < 1410) add('noren', o.sento.x + 93, 30, 38, 17, 2); }
    if (y < 1987) add('akichi', o.eki.x + 60, 30, 48, 30);
    if (k === 'joya' || k === 'hatsu') for (const b of H) if (!b.gone) add('kadomatsu', b.x - 2, 27, 8, 27, 3); }
  for (const x of root.ROSEN.cross(G)) add('fumikiri', x - 19, 46, 38, 42);
  // 駅。地上にあるあいだと、高架の下
  for (const id in G.st) { const s = G.st[id]; if (!s.open || !vis(s.x - 100, s.x1 - s.x + 200)) continue; if (root.ROSEN.dy(G)) { const x = s.x + (s.stair[0] > s.x ? s.x1 - s.x + 2 : -88); add('dengonban', x + 3, 28, 19, 15, 2); add('kaisatsu', x + 28, 28, 30, 26, 2); add('kiosk', s.x + 60, G.ply + 28, 34, 26); continue; }
    const kg = s.naka ? s.stair[1] > s.stair[0] ? 2 : 4 : -1, dg = kg === 2 ? 4 : 2, E = root.EKI.Y; for (let g = 1; g * 58 < s.x1 - s.x; g++) { const x = s.x + g * 58; if (g === kg) continue; if (g === 1 || g === 5) add('kaisatsu', x + 13, 26, 36, 24, 2); else if (g === 3) { if (y < 2010) add('kiosk', x + 10, 31, 42, 28); } else if (g > 6) { if (y < 2008) add('soba', x, 34, 38, 26); } else if (y < E.den && g === dg) add('dengonban', x + 26, 29, 27, 20, 2); else if (g < 6 || y < E.ev) add('jihanki', x + 32, 20, 11, 18); } }
  // 神社
  if (o && vis(o.jinja.x, o.jinja.w)) { const a = o.jinja.x; add('torii', a + 28, 69, 47, 24, 2); if (k !== 'natsu' && k !== 'shichi' && k !== 'setsu') add('komainu', a + 233, 29, 12, 26); add('saisen', a + 284, 38, 36, 30, 2); add('shimenawa', a + 375, 27, 11, 9, 2);
    if (k === 'natsu') { add('yatai', a + 90, 32, 40, 24, 3); add('yagura', a + 152, 55, 41, 30, 3); add('chochin', a + 200, 58, 54, 12, 3); } if (k === 'joya' || k === 'hatsu') { add('yatai', a + 114, 32, 40, 24, 3); add('chochin', a + 150, 54, 60, 10, 3); add('kadomatsu', a + 256, 27, 8, 27, 3); }
    if (k === 'shichi') add('shichigosan', a + 90, 44, 10, 30, 3); if (k === 'dondo' && m > 420) add('dondo', a + 146, 58, 40, 50, 3);
    if (k === 'setsu' && m >= 940 && m <= 1086) { const p = o.jinja.seats.map(i => i && G.people[i - 1]).find(p => p && p.act === 'oni'); if (p && p.hx) add('setsubun', p.hx - 6, 34, 13, 30, 3); } }
  if (o && vis(o.otera.x, o.otera.w + 80)) { const a = o.otera.x; add('jizo', a + 60, 14, 26, 11, 2); add('bonsho', a + 105, 40, 19, 17, 2); add('ohaka', a + 258, 30, 54, 25); if (k === 'tsukimi') add('tsukimi', a + 62, 29, 34, 14, 3); }
  // 学校と川の土手
  if (o && /^(sotsu|nyu)$/.test(k) || k === 'seijin' && !root.HOTEL.shikiOn(y)) { const b = o.hall; if (b && !b.gone) add('kohaku', b.x + 60, 44, 120, 13, 3); }
  if (o && k === 'undo' && o.yard && m > 430 && m < 1000) add('undokai', o.yard.x + 130, 86, 60, 12, 3);
  if (k === 'hanami' && G.DT) add('hanami', G.DT.u.x + 140, 28, 50, 14, 3);
  // 季節の飾り。描く所は saiji.js と fushi.js
  const SJ = root.SAIJI; if (n >= D(7, 1) && n <= D(7, 7)) { const T = G.E.tei; for (const x of [T.x + 46, T.x + 330, T.x - 620]) add('tanabata', x - 8, 60, 30, 34, 3); for (const e of G.E.niwa) if (!e.gone) add('tanabata', e.x + 50, 48, 28, 28, 3); }
  if (n >= D(4, 21) && n <= D(5, 5) && m > 380 && m < 1110 && SJ.boy) for (const [u] of SJ.boy(G)) { const b = u.b; if (b.kind === 'mansion' || b.kind === 'apart') add('koinobori', u.x + 118, u.f * FH - 6, 14, 12, 3); else add('koinobori', b.x + (b.kind === 'villa' ? -12 : 10), (b.kind === 'villa' ? 104 : b.top * FH + 52) - 2, 28, 26, 3); }
  if (n >= D(2, 20) && n <= D(3, 3) && SJ.girl) for (const [u] of SJ.girl(G)) add('hina', u.x + (root.HOME.doorX(u) > u.w / 2 ? 6 : u.w - 27), (u.f - 1) * FH + 26, 21, 21, 3);
  const ob = n - D(8, 13); if ((ob === 0 || ob === 3) && m > 1095 && m < 1180) for (const b of G.blds) if (!b.gone && (b.kind === 'villa' || b.kind === 'house' && b.id % 2 || b.kind === 'koya')) add('mukaebi', b.x + b.wpx - 20, 12, 13, 12, 3);
  return out; }
// 押した所にある物。小さい物も、指の太さ(r)まで広げてみる。いちばん近い物を返す
function at(G, x, y, r0) { let b = null, d = 1e9; for (const e of list(G, x - 90, x + 90, y - 70, y + 70)) { if (PL.has(e[0])) continue; const r = e[6] ? 5 : r0; const dx = Math.max(e[1] - x, 0, x - e[1] - e[3]), dy = Math.max(e[2] - e[4] - y, 0, y - e[2]); if (dx > Math.max(0, r - e[3] / 2) || dy > Math.max(0, r - e[4] / 2)) continue; const q = Math.hypot(e[1] + e[3] / 2 - x, e[2] - e[4] / 2 - y); if (q < d) { d = q; b = e; } } return b; }
/* 店や部屋の説明は、押したときに show で出すので、物としては選ばない */ const PL = new Set(Object.values(PLACE).filter(k => !/^(kaisatsu|kiosk)$/.test(k)));

// ---------- 画面 ---------- 右上の「?」、街の上の印、上に出る説明の札。追いかけている人や時間には、さわらない
function make(X) { const T = root.TEXT; if (!T || T.lang !== 'en') return null; const { G, V, $, view, store, busy } = X, doc = root.document, el = (t, id, c) => { const e = doc.createElement(t); if (id) e.id = id; if (c) e.className = c; return e; };
  const b = el('button', 'nani-b'), i = el('i'), s = el('span'), box = el('div', 'nani'), card = el('div', 'nani-c'), h = el('b'), p = el('p'); i.textContent = '?'; s.textContent = UI.b; b.append(i, s); b.setAttribute('aria-label', UI.b); b.setAttribute('aria-pressed', 'false'); card.append(h, p); card.setAttribute('role', 'status'); card.hidden = true; box.hidden = true; doc.body.append(box, card, b); if (store.get().nani) b.className = 'sm'; T.TABLE.en.how.splice(3, 0, UI.how);
  let on = false, first = false, tm = 0, raf = 0, marks = [], cur = null, last = 0;
  const close = () => { if (card.hidden && !cur) return; card.hidden = true; clearTimeout(tm); if (cur) { cur = null; mark(); } }, open = (id, sy, keep) => { const q = text(id, yr(G)); if (!q) return false; h.textContent = q[0]; p.textContent = q[1]; card.hidden = false; /* 押した物が札にかくれるときは、物の下に出す */ const r = card.getBoundingClientRect(); card.style.top = ''; if (sy != null && sy < r.bottom + 22) card.style.top = Math.round(sy + 26) + 'px'; clearTimeout(tm); if (!keep) tm = setTimeout(close, 6000 + q[1].length * 70); return true; };
  const mark = () => { for (const e of marks) e.el.className = e === cur ? 'on' : ''; };
  // 印。同じ物は、映っている中で1つだけ。前から出ている印を先に残して、ちらつかせない。指で押せるよう、間をあける
  const pick = () => { const v = view(), l = v.ok ? list(G, v.x + 14 * v.s, v.x + (v.W - 14) * v.s, v.y + (v.bot + 4) * v.s, v.y + (v.H - v.top) * v.s) : [], mid = v.x + v.W / 2 * v.s, S = (a, c) => c[5] - a[5] || Math.abs(a[1] + a[3] / 2 - mid) - Math.abs(c[1] + c[3] / 2 - mid), was = marks, got = [], pos = e => [(e[1] + e[3] / 2 - v.x) / v.s, v.H - (e[2] - e[4] / 2 - v.y) / v.s], ok = e => { if (got.some(g => g.e[0] === e[0])) return; const [x, y] = pos(e); if (got.length > 13 || got.some(g => Math.abs(g.x - x) < 34 && Math.abs(g.y - y) < 34)) return; const o = was.find(w => w.e[0] === e[0]); got.push({ e, x, y, el: o && !o.used ? (o.used = 1, o.el) : null }); };
    l.sort(S); for (const w of was) { const e = l.find(e => e[0] === w.e[0] && Math.abs(e[1] - w.e[1]) < 14 && Math.abs(e[2] - w.e[2]) < 14); if (e) ok(e); } l.forEach(ok); for (const w of was) if (!w.used) w.el.remove(); for (const g of got) if (!g.el) { const q = g.el = el('button'); q.type = 'button'; q.textContent = '?'; box.appendChild(q); } for (const g of got) { g.el.setAttribute('aria-label', NOTES[g.e[0]][0]); g.el.onclick = ev => { ev.stopPropagation(); if (cur === g) { close(); return; } cur = g; open(g.e[0], g.y, 1); mark(); }; } const c = cur && got.find(g => g.e[0] === cur.e[0]); if (cur && !c) { cur = null; tm = setTimeout(close, 5000); } else cur = c || null; marks = got; mark(); put(v); if (first) { first = false; if (!got.length && v.ok) { h.textContent = ''; p.textContent = UI.none; card.style.top = ''; card.hidden = false; clearTimeout(tm); tm = setTimeout(close, 3600); } } };
  const put = v => { for (const g of marks) { g.x = (g.e[1] + g.e[3] / 2 - v.x) / v.s; g.y = v.H - (g.e[2] - g.e[4] / 2 - v.y) / v.s; g.el.style.transform = 'translate(' + g.x.toFixed(1) + 'px,' + g.y.toFixed(1) + 'px)'; } };
  const step = t => { if (!on) return; raf = root.requestAnimationFrame(step); if (doc.hidden) return; const v = view(); box.hidden = !v.ok; if (t - last > 450 || t < last) { last = t; pick(); } else if (v.x !== step.x || v.y !== step.y || v.s !== step.s) put(v); step.x = v.x; step.y = v.y; step.s = v.s; };
  const set = z => { if (on === z) return; on = z; b.setAttribute('aria-pressed', z ? 'true' : 'false'); b.setAttribute('aria-label', z ? UI.off : UI.b); box.hidden = !z; close(); if (z) { if (b.className !== 'sm') { b.className = 'sm'; store.set({ nani: 1 }); } last = -1e9; first = true; raf = root.requestAnimationFrame(step); } else { root.cancelAnimationFrame(raf); for (const g of marks) g.el.remove(); marks = []; } };
  card.onclick = close; b.onclick = e => { e.stopPropagation(); set(!on); };
  /* 街の物を押した。人が近くにいるとき、まだ見つけていない場面のある部屋では、何もしない。true を返したら、ほかの動きはなし。家の中の物は、家の札もいっしょに出す(追いかけているときは、外れないように説明だけ) */
  const tap = (x, y, fol) => { const v = view(); if (!v.ok || busy(x, y)) { close(); return false; } const e = at(G, x, y, 13 * v.s); if (!e) { close(); return false; } if (!open(e[0], v.H - (e[2] - v.y) / v.s)) return false; cur = marks.find(g => g.e[0] === e[0]) || null; mark(); return !e[6] || !!fol; };
  /* 場所、場面、行事。下の札と同時に、上に説明を出す。y は、その場所の高さ */
  const show = (id, y) => { if (!id) return; cur = null; mark(); const v = view(); open(id, y == null || !v.ok ? null : v.H - (y + 14 - v.y) / v.s); };
  return { tap, show, place, scene: id => SCENE[id] || '', ev: id => EV[id] || '', close, set, get on() { return on; }, get marks() { return marks; } }; }
root.NANI = { NOTES, PLACE, SCENE, EV, UI, text, place, list, at, make };
})(typeof window !== 'undefined' ? window : globalThis);
