// 「これ、なに？」(英語版は What’s this?)。昔からの暮らしの物、場所、行事に、1〜3文の説明をつける。ボタン、印、札、出る物は、日本語版と英語版でまったく同じ。ちがうのは文だけ
// 言葉は NOTES(英語)と JA(日本語)。[名前, 説明]。年で変わるものは {はじまる年: 文}。実在の地名、店名、商品名は書かない。確かめは tools/i18n.js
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
  tv: ['Terebi', { 1975: 'The family television, a deep wooden box on legs. To change the channel you get up and turn a dial, so the youngest usually gets the job.', 1986: 'The family television, still a deep and heavy box. The picture is made inside a big glass tube.' }],
  eakon: [{ 1975: 'Kura', 1993: 'Eakon' }, { 1975: 'A “cooler,” an air conditioner. Most homes don’t have one yet; even in 1980 it’s only four in ten. On hot days it’s nice to have a friend who does.', 1985: 'About half of all homes have one now. Most can only cool, not heat, so everybody calls it a “cooler.”', 1993: 'It cools in summer and heats in winter, so the name has changed to “eakon,” short for air conditioner. By 1995 three homes in four had one.', 2011: 'In the summer of 2011 electricity was short, and everybody took care not to use too much. The advice was to set the room at 28°C.', 2020: 'On very hot days people are now told not to hold back, but to switch it on. By 2020 over nine in ten public school classrooms had one, too.' }],
  bideo: ['Video deck', { 1975: 'It records TV shows on tape. Set the timer, and you can watch tonight’s show tomorrow. In 1980 only about one home in forty has one.', 1985: 'A show you want to keep? Snap the little tab off the tape, and nobody can record over it. By 1988 half of all homes had one.', 1995: 'Recorded tapes fill the shelf like books. Finding the good part takes patience and the fast-forward button. In 1995 three homes in four had one.', 2003: 'Recorders that use discs are taking over, and the tapes come out less and less. The last maker in Japan stopped building tape decks in 2016.' }],
  nisou: ['Twin-tub washer', 'One tub washes, the smaller one spins. You lift the wet clothes across by hand. Around 1993, half of all homes had an automatic one instead.'],
  zenji: ['Automatic washer', 'Press a button and it washes, rinses and spins by itself. One home in three had one in 1983, and four in five by 2000.'],
  drum: ['Drum washer', 'The clothes tumble around behind a round window. Many of these dry them, too, so nothing has to be hung outside.'],
  senpuki: ['Senpuki', { 1975: 'An electric fan. Say “aaah” into it and your voice comes back all wobbly. Every child tries it, every summer.', 1995: 'Homes with an air conditioner still bring out the fan. It carries the cool air into every corner.', 2011: 'It uses very little power, so in the summer of 2011 everybody wanted one. In May of that year, shops sold over four times as many as the year before.' }],
  denwa: [{ 1975: 'Kuro-denwa', 1986: 'Push-phone' }, { 1975: 'The black family telephone. Put a finger in the dial and turn it once for each digit. Until 1985 a home’s first telephone was rented, not bought.', 1986: 'Buttons instead of a dial, but still one telephone, on one cord, for the whole family. Everybody hears when a friend calls.' }],
  hina: ['Hina dolls', 'Dolls in layered court robes, set out before March 3 with a wish for daughters to grow up healthy and happy.'],
  koinobori: ['Koinobori', 'Carp streamers for Children’s Day, May 5. A carp can swim up a strong river, and families hope their children will grow up just as tough.'],
  tanabata: ['Tanabata', 'Two stars, parted by the Milky Way, meet once a year on July 7. People write wishes on strips of paper and hang them on bamboo.'],
  mukaebi: ['Mukaebi', 'A small fire by the door, lit at Obon to show the family’s ancestors the way home. A few days later, another one sees them off.'],
  // ---------- 通り ----------
  shotengai: ['Shotengai', 'A street of small family shops, many with the family living upstairs. The arch reads “Hidamari Shopping Street.” Hidamari is a sunny spot.'],
  antenna: ['Antena', 'A television antenna, shaped a little like a fish bone. It has to point the right way, or the picture goes fuzzy.'],
  postbox: ['Maru-posuto', 'The round red mailbox. New ones are square, but some of these are still repainted, loved and in use.'],
  akadenwa: ['Aka-denwa', 'A red public telephone, looked after by the shop. Ten yen buys three minutes in town, so people come with a stack of coins.'],
  shinbun: ['Newspaper', { 1975: 'On a crowded train, people fold it into a long, narrow strip, so that it doesn’t touch the person next to them.', 2010: 'More people read the news on a phone now. In a 2014 survey, one commuter in four in their 60s read a paper on the train, and one in fifty in their 20s.' }],
  zasshi: ['Manga magazine', { 1975: 'As thick as a phone book, with many stories in one. Grown-ups in suits read them on the train, too.', 1994: 'Manga magazines sell more than ever. At the end of 1994, one issue of the biggest weekly passed 6.5 million copies.', 2003: 'The magazines sell a little less each year. On the train, more and more eyes are on a phone instead.' }],
  oto: [{ 1975: 'Headphones', 1989: 'Earphones' }, { 1975: 'Your own music, anywhere you walk. In the pocket is a small cassette player, a kind that first went on sale in 1979.', 1989: 'Small enough to sit in the ear. The player in the bag changes from cassettes to CDs, and then to little discs called MDs.', 2002: 'Hundreds of songs now fit in a player the size of a card case. No more choosing which discs to carry.', 2012: 'The music comes from a phone now. The cord gets tangled in the pocket, every time.', 2018: 'More and more have no cord at all. At the end of 2020, one in four earphones sold was this kind. Dropping one on the platform is scary.' }],
  pokeberu: ['Poke-beru', { 1987: 'A pager. Call it, and the digits you press appear on the screen. Friends read them as words: 0840 sounds like “ohayo,” good morning.', 1994: 'A pager, now with letters too. People tap out messages on the buttons of a pay phone, very fast. The number 14106 reads as “I love you.”' }],
  keitai: ['Keitai', { 1996: 'A telephone you can carry. Pull out the little antenna to talk. Half the fun is choosing a tune for the ring and letting your friends hear it.', 2000: 'It folds shut with a snap. Thumbs fly over the keys, and a friend you made by e-mail is a “meru-tomo.” Now there’s a camera in it, too.', 2010: 'As smartphones spread, phones with buttons got a nickname, “gara-kei.” Some people can type on them without looking.' }],
  sumaho: ['Sumaho', { 2009: 'A telephone you work by touching the screen. Map, camera and music, all in one. A picture you take of yourself is a “jidori.”', 2020: 'Used more for videos and shopping than for calls. When something spreads overnight, people say it “bazuru,” from the English “buzz.”' }],
  kuruma: ['Kuruma', { 1975: 'The windows wind down by hand, with a little crank. More families buy a car every year, and by 1990 there was more than one per home.', 1986: 'More and more windows open at the touch of a button. People record their favorite songs on a cassette and go for a drive.', 1996: 'Tall minivans are popular, with room for the whole family. A screen on the dashboard shows the way, so the big map book stays home.', 2008: 'Many of these are “kei,” a class of small, light cars with yellow number plates. They’re tall, so there’s more room inside than you’d think.', 2018: 'SUVs are everywhere now. Since 2021, newly designed cars have had to come with brakes that act by themselves.' }],
  taxi: ['Takushi', { 1975: 'Don’t touch the back door. The driver opens and closes it for you with a lever. Visitors are always surprised.', 1987: 'Business is booming, and late at night a free taxi is hard to find. Some people wave a 10,000-yen note to stop one. Later this time was called “the bubble.”', 1992: 'Raise your hand and it stops. The driver opens the back door for you, so there’s no need to touch it.', 2018: 'New taxis are taller, with a low floor, so it’s easy to climb in with big bags. Many people call one with their phone.' }],
  midori: ['Phone booth', 'Green telephones take a prepaid card as well as coins, so nobody has to keep feeding in ten-yen pieces.'],
  jihanki: ['Jihanki', { 1975: 'A vending machine. They stand outside shops and in stations, ready day and night.', 1977: 'A vending machine. Many sell hot drinks right beside the cold ones, and a warm can is a small joy on a winter evening.' }],
  fumikiri: ['Fumikiri', 'A level crossing. The bell clangs, the bars come down, and everybody waits together for the train.'],
  akichi: ['Akichi', 'An empty lot with a pile of concrete pipes. Until something is built here, it belongs to the children.'],
  koban: ['Koban', 'A small neighborhood police post. People stop by to ask the way, or to hand in something they found.'],
  dote: ['Dote', 'A grassy riverbank. It keeps the river in its place, and gives the town somewhere to walk, picnic and watch the sun go down.'],
  tokoya: ['Tokoya', 'The barbershop. As in many countries, the red, white and blue stripes tell you where to find one.'],
  dagashi: ['Dagashi-ya', 'A shop of tiny sweets and toys at prices a child can pay. Choosing takes far longer than eating.'],
  record: ['Record-ya', 'The record shop. People come to look through the sleeves, one by one, and go home with a song.'],
  video: ['Rental video', 'Movies on tape, borrowed for a night or two. Good manners means winding the tape back to the beginning before you return it.'],
  hako: ['Hako-buranko', 'A box swing. Children sit face to face and rock together. It was heavy and people got hurt, so in the 2000s most parks took theirs away.'],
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
  kissaten: ['Kissaten', 'A quiet coffee house. One cup, a soft seat, and nobody hurries you.'],
  manga: ['Manga kissa', 'A café with walls of comic books. You pay for the time, and read as many as you can.'],
  famiresu: ['Famiresu', 'A “family restaurant.” The menu has a bit of everything, so grandparents and small children can share a table.'],
  konbini: ['Konbini', 'A convenience store. Rice balls, hot snacks, socks, stamps, an umbrella when it rains: whatever you forgot, it’s here.'],
  kiosk: ['Station kiosk', 'Newspapers, gum and tea in a space the size of a closet. The clerk knows hundreds of prices, and often has a regular’s change ready.'],
  // 年ごとに流行った甘いもの
  am1: ['Taiyaki', 'A fish-shaped cake full of sweet bean paste. A song about one, from a children’s TV show, became a giant hit, and the cake became a star too.'],
  am2: ['Crepe', 'A thin pancake rolled around whipped cream and fruit, to eat while you walk. That was “naui,” the slang of the day for right up to the minute.'],
  am3: ['Nata de coco', 'Chewy white cubes made from coconut water. Hardly anyone here had bitten into anything like it, so everybody had to try it once.'],
  am4: ['Waffle', 'Baked in a checkered iron with bits of sugar in the dough. Crisp outside, chewy inside, and the smell of butter stops people in their tracks.'],
  am5: ['Egg tart', 'Warm egg custard baked in flaky pastry. The dark spots on top are the best part. A year later, the line was already much shorter.'],
  am6: ['Melon-pan', 'A round, sweet bun under a crisp cookie crust, best straight from the oven. Often the name is all the melon there is.'],
  am7: ['White taiyaki', 'Taiyaki with a white, chewy skin. The star of 1976 came back in a new color, and the line came back with it.'],
  am8: ['Popcorn', 'Caramel, cheese and many more flavors to choose from. A snack for the movies became something to stand in line for.'],
  am9: ['Kakigori', 'Ice shaved as fine as snow, under thick fruit syrup. It used to be a summer treat, but more and more shops serve it all year.'],
  am10: ['Bubble tea', { 2018: 'Sweet milk tea with chewy black pearls, sipped through a fat straw. People even made it a verb: “tapiru,” to go out for tapioca.', 2020: 'The long line of last year is gone. With fewer people going out, one tapioca shop after another closed.' }],
  am11: ['Nama donut', '“Nama” means raw, but these are properly fried. The word just tells you how light and soft they are, almost melting in the mouth.'],
  am12: ['Açaí bowl', 'Small purple berries, crushed and chilled, under a pile of fruit. You eat it with a spoon, and some people call it breakfast.'],
  am13: ['Choco mochi', 'Soft mochi around green nut cream and thin, crackly strands of pastry. Chewy and crunchy arrive together.'],
  keki: ['Cake shop', { 1991: 'Italian food was the fashion, nicknamed “itameshi.” Tiramisu, with its coffee and cheese, became the cake everybody asked for.', 2000: 'People began to say “patissier” for a pastry chef and “depachika” for the food halls under department stores. Sweets were everywhere.', 2007: 'Roll cakes, macarons, warm cheese tarts. Almost every year brings a new favorite.', 2021: 'Buns bursting with cream, and sandwiches cut to show off the fruit. A pretty cut side even got a name, “moe-dan.”' }],
  kissa: ['Kissaten', { 1975: 'A coffee shop for long talks over cake, and a handy place to meet. “Ocha shiyo,” let’s have tea, means let’s go in here.', 2010: 'The years when people lined up for fluffy pancakes. More and more of them took a picture before the first bite.', 2019: 'Firm custard pudding and bright green cream soda. Young people took pictures, showed them around, and lines began to form.' }],
  // ---------- 駅 ----------
  dengonban: ['Dengonban', 'The station message board. Before mobile phones, you chalked “Gone ahead, see you there” and trusted your friend to look.'],
  kaisatsu: ['Kaisatsu', { 1975: 'The ticket gate. The station staff clip every ticket by hand, one passenger after another.', 1992: 'The ticket gate. A paper ticket goes in here and pops up at the far end, ready for you to take.', 2001: 'The ticket gate. Touch your card to the light and keep walking. Paper tickets still work too.' }],
  haizara: ['Platform ashtray', 'Smoking on the platform was ordinary while you waited. From around 2003, stations began to take the ashtrays away.'],
  patapata: ['Pata-pata', 'The departure board. Little flaps flip over with a clatter, and everybody looks up. “Pata-pata” is the sound they make.'],
  // ---------- 銭湯 ----------
  sento: ['Sento', 'The neighborhood public bath. Everybody washes first, sitting on a low stool, then sinks into the big hot tub together.'],
  noren: ['Noren', 'The cloth in the doorway says “yu,” hot water. It’s hung out when the bath opens.'],
  bandai: ['Bandai', 'The raised seat by the entrance. From here the owner takes the money, sells soap, and keeps a quiet eye on everyone.'],
  gyunyu: ['Milk after the bath', 'Cold milk in glass bottles. Many people say it never tastes better than right after a long, hot bath.'],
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
  tako: ['Takoage', 'Flying kites is a New Year’s game. All you need is a little wind and an open field.'],
  dondo: ['Dondo-yaki', 'In mid-January, New Year decorations are burned together. Rice cakes toasted over this fire are said to keep you well all year.'],
  seijin: ['Seijin-shiki', 'In January, towns hold a ceremony for those turning twenty. Many women wear furisode, a kimono with long, swinging sleeves.'],
  setsubun: ['Setsubun', 'The day before spring begins on the traditional calendar. People throw roasted beans and shout “Demons out! Good luck in!”'],
  valentine: ['Barentain', 'In Japan, girls and women are the ones who give chocolate today. Sometimes it means love, sometimes just thank you.'],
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
  undokai: ['Undokai', { 1975: 'School sports day. Red team against white: races, ball tosses, tug of war, and families cheering from their picnic sheets.', 2021: 'School sports day. Some schools now use blue, yellow or class colors in place of red and white, and the day often ends by noon.' }],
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
  // ---------- 会社の机 ---------- 絵と年は dougu.js
  tegaki: ['Paperwork', 'Every document is written by hand and every sum is done on a calculator. To fix a mistake, you cross it out and press your seal beside it.'],
  wapro: ['Wapuro', 'Short for “word processor,” a machine that only types and prints. Good handwriting or bad, everyone’s letters come out neat.'],
  fax: ['Fax', { 1975: 'Sends a sheet of paper down the telephone line. Some people phone right afterwards to ask if it arrived.', 2010: 'E-mail is everywhere, yet orders still arrive by fax. In a survey for 2022, about four in ten people used it at work.' }],
  pasokon: ['Pasokon', { 1975: 'The personal computer. At first a room has only one or two, so people take turns. The screen is a glass tube, deep and heavy.', 1999: 'One computer for each person is becoming normal, and news that came by phone or fax now comes by e-mail.' }],
  usugata: ['Flat screen', 'No more glass tube, so there is room on the desk again. Around 2001 these began to take over from the deep, heavy screens.'],
  notepc: ['Nōto pasokon', { 1975: 'A laptop, a “notebook computer.” Fold it up and carry it along to the meeting.', 2020: 'The same laptop works at the office and at home, and meetings can happen on its screen.' }],
  jimuden: ['Office phone', { 1975: 'A black dial telephone shared by the whole room. Whoever answers asks who the call is for, then goes to fetch them.', 1984: 'Press a button to pass a call to another desk. Picking up quickly and giving the company’s name is often a newcomer’s first job.' }],
  seizudai: ['Drafting table', 'A big tilted board. Plans are drawn on paper with a ruler and pencil. Later this work moved to the computer screen.'],
  densan: ['Densan-shitsu', 'The computer room. Big cabinets stand in a row, and the turning reels of tape hold the company’s figures.'],
  // ---------- 遊ぶところ ----------
  gesen: ['Game center', { 1975: 'Coins in, eyes down: many games are built into tables. People called it a hangout for rebels, and from 1985 it could no longer stay open into the small hours.', 1986: 'A machine that grabs plush toys has moved in by the door. Now girls and families stop by too, and the place feels brighter.', 1995: 'High school girls line up to have their photos made into stickers. A few steps away, two strangers battle it out on screen.', 2004: 'Claw machines take up more and more of the floor. For games on a screen, people can now stay home, or use the phone in their pocket.', 2020: 'More than half of what arcades earn now comes from claw machines and other prize games. A whole wall is given to capsule toys.' }],
  tsukue: ['Table game', 'A video game built into a table. After a huge craze in 1978 they were everywhere, even in coffee houses, with a cup beside the screen.'],
  crane: ['Crane game', 'Steer the claw, drop it, and hope. These appeared in 1985. The prize slips away at the last moment, so you reach for one more coin.'],
  seal: ['Photo stickers', { 1995: 'Squeeze in with friends, smile, and out comes a sheet of tiny photo stickers. New in 1995. People swap them and fill whole notebooks.', 2010: 'Take the photo, then write and draw all over it. The machine makes your eyes bigger, too. You can also send the picture to your phone.' }],
  capsule: ['Capsule toys', { 1975: 'Put in a coin, turn the handle, and a toy drops out in a plastic ball. You never know which one until you open it.', 2019: 'Not only for children: plenty of grown-ups collect these. Since around 2019, there have been whole shops with nothing but capsule machines.' }],
  juen: ['10-yen game', 'Flick your ten-yen coin from one side to the other, past the holes, up to the goal. Winners get a ticket to trade for sweets.'],
  tsuppari: ['Tsuppari', 'Hair piled high in front, jackets too long or too short, trousers far too wide. It was the look of teenage rebels in the early 1980s.'],
  buffet: [{ 1975: 'Hotel meals', 1995: 'Baikingu' }, { 1975: 'Each guest is served a full meal on a tray. In the 1990s, more and more hotels will let people help themselves instead.', 1995: 'Take what you like, as much as you like. Only Japan calls a buffet “Viking.” The trick is not to fill your plate at the first table.', 2020: 'From 2020, many hotels put the food out in small covered portions, one for each person, instead of big shared dishes.', 2023: 'The big dishes are back. At many hotels, a cook also makes eggs to order right in front of you, and people line up for them.' }],
  // ---------- 食べ物の配達とキッチンカー ---------- 絵と年は haitatsu.js
  demae: ['Demae', { 1975: 'A restaurant sends your meal on its own dishes, in a metal carrying box. Leave the empty bowls outside your door and someone comes back for them.', 2005: 'A restaurant’s own delivery. Springs on the back of the motorbike keep the soup from spilling. Far fewer places still do this.' }],
  pizahai: ['Pizza delivery', { 1975: 'Phone the shop and a hot pizza comes to your door. From around 1988, new delivery shops opened one after another.', 1991: 'Phone the shop and a hot pizza comes to your door. Look for the three-wheeled bike with a roof to keep the rain off.' }],
  pizaya: ['Pizza shop', 'There are no tables here. Orders are taken, baked and carried out to homes. You can also pick up your pizza at the window.'],
  ryorihai: ['Meal delivery', { 1975: 'People who signed up on a phone app carry meals from many different restaurants. In Japan this began in 2016.', 2020: 'With people staying home, these riders suddenly multiplied in 2020. “Okihai,” leaving the meal at your door without meeting, spread then too.' }],
  kitchin: ['Kitchin kā', { 1975: 'A shop on wheels, cooking right inside the van. “Kitchen car” is a phrase made in Japan. It parks near offices at lunchtime.', 2012: 'A shop on wheels, cooking right inside the van. In big cities their number about doubled in ten years, and now parks get them too.' }],
};
// 日本語版の説明。昔の暮らしを知らない今の子に向けて、書き下ろしたもの(英語の訳ではない)。番号と、出る物は英語とまったく同じ
const JA = {
  // ---------- 家の中 ----------
  kotatsu: ['こたつ', '冬の夜は、家族みんなが、ここに足を入れてテレビを見る。一度入ると、あたたかくて、なかなか出られない。'],
  futon: ['ふとん', '夜だけしいて、朝はたたんで押し入れへ。だから同じ部屋が、昼は居間、夜は寝る部屋になる。'],
  shoji: ['しょうじ', '木のわくに和紙をはった戸。昼の光を、やわらかくして部屋に入れる。やぶれたら、紙だけをはりかえる。'],
  tokonoma: ['床の間（とこのま）', 'かけ軸や花をかざる場所。ここにいちばん近い席が「上座（かみざ）」で、大事なお客さんにすすめる。'],
  genkan: ['玄関', 'くつをぬぐ所。出かける人は「行ってきます」、帰った人は「ただいま」。ぬいだくつは、つま先を外に向けてそろえる。'],
  ofuro: ['お風呂', '先に体を洗ってから、湯ぶねに入る。だから、家族みんなが、同じお湯で順番にあたたまれる。'],
  tv: [{ 1975: 'ブラウン管テレビ', 1986: '箱のようなテレビ' }, { 1975: '木の箱に、足がついている。番組をかえるときは、ここまで来てつまみを回す。だから「チャンネルを回す」という。', 1986: '中に大きなガラスの管が入っていて、それで絵をうつす。だから箱のように分厚くて、とても重い。' }],
  eakon: [{ 1975: 'クーラー', 1993: 'エアコン' }, { 1975: '部屋を冷やす機械。まだ、ない家のほうが多い。1980年でも、10軒に4軒くらい。友だちの家にあると、なかなか帰りたくない。', 1985: '半分の家につくようになった。冷やすだけで、あたためられないものが多い。だから、みんな「クーラー」とよぶ。', 1993: '冷やすのも、あたためるのも、これ一台。だから「エアコン」。1995年には、4軒のうち3軒にあった。', 2011: '2011年の夏は、電気が足りなくならないように、みんなで使い方に気をつけた。部屋は28度、がめやす。', 2020: '暑い日は、がまんしないで使おう、とよびかけられる。公立の小中学校の教室も、2020年には、9割をこえてエアコンつき。' }],
  bideo: ['ビデオデッキ', { 1975: 'テレビ番組を、テープに録画する機械。時計を合わせておけば、留守でも録れる。1980年には、まだ40軒に1軒くらい。', 1985: '消したくない番組は、テープのつめを折っておく。すると、上から録画できない。1988年には、半分の家にあった。', 1995: '録画したテープが、本のように棚にならぶ。見たい所は、早送りで探す。1995年には、4軒に3軒くらいの家にあった。', 2003: '円盤などに録画する機械がふえて、テープの出番がへっていく。日本の会社が作るのをやめたのは、2016年。' }],
  nisou: ['二槽式の洗たく機', '大きいほうで洗い、小さいほうでしぼる。ぬれた服は、手でとなりへ移す。半分の家が全自動になったのは、1993年ごろ。'],
  zenji: ['全自動の洗たく機', 'ボタンを押すと、洗って、すすいで、しぼるまで、ひとりでに進む。1983年には3軒に1軒、2000年には5軒に4軒くらい。'],
  drum: ['ドラム式の洗たく機', '丸い窓の中で、服が上から下へ落ちながら回る。かわかすところまで、これ一台でできる物が多い。'],
  senpuki: ['扇風機', { 1975: '羽根に向かって「あー」と言うと、声がふるえて、ちがう人みたいに聞こえる。首をふる向きに合わせて、体も動く。', 1995: 'エアコンのある家でも、しまわない。冷たい空気を、部屋のすみまで運んでくれる。二つを、いっしょに使う。', 2011: '2011年の夏は、電気をあまり使わないので大人気。5月に売れた数は、前の年の4倍をこえた。羽根の見えないものも出てきた。' }],
  denwa: [{ 1975: '黒電話', 1986: 'プッシュホン' }, { 1975: '穴に指を入れて、番号の数だけ回す。電話機は借りるもので、好きな電話を自分で買えるようになったのは1985年から。', 1986: '回すかわりに、ボタンを押す電話。家に一台で、線もつながっているので、友だちとの話は家族に聞こえてしまう。' }],
  hina: ['ひな人形', '女の子が元気に育つように、と願ってかざる。箱から出して、お祭りがすんだら、またしまう。会えるのは、一年に少しの間だけ。'],
  koinobori: ['こいのぼり', '子どもがたくましく育つように、と願ってあげる。庭のないマンションでは、ベランダにつける小さなものを選ぶ家もある。'],
  tanabata: ['七夕', '天の川をはさんだ二つの星が、年に一度だけ会える日。願いごとを短冊（たんざく）に書いて、笹（ささ）にかざる。'],
  mukaebi: ['迎え火', 'お盆に帰ってくるご先祖さまが、道に迷わないようにたく小さな火。数日後、こんどは「送り火」で見送る。'],
  // ---------- 通り ----------
  shotengai: ['商店街', '魚は魚屋、肉は肉屋、本は本屋。一軒ずつ回って買いものをする。店の二階に、その家の人が住んでいることも多い。'],
  antenna: ['屋根のアンテナ', 'テレビの電波を受けとる、魚の骨のような形。電波の来るほうへ向けて立てる。向きがずれると、画面が乱れた。'],
  postbox: ['丸いポスト', '新しいポストは、四角い形。丸いポストは少しずつへったが、赤いペンキをぬり直して、大切に使っている所もある。'],
  akadenwa: ['赤電話', 'お店の前の公衆電話。近くなら、10円で3分話せる。長く話したい人は、10円玉をたくさん用意した。'],
  shinbun: ['電車で読む新聞', { 1975: 'こんだ電車では、たてに細長く折って読む。となりの人に、ぶつからないようにするため。', 2010: 'スマホで読む人がふえた。2014年の調べでは、通勤電車で新聞を読む人は、60代で4人に1人、20代で50人に1人くらい。' }],
  zasshi: ['マンガの雑誌', { 1975: '電話帳のように分厚い本に、いろいろなマンガがつまっている。スーツを着た大人も、電車で読む。', 1994: 'マンガの雑誌が、いちばん売れたころ。1994年の終わりには、一つの号で650万部をこえた週刊誌もあった。', 2003: '雑誌の売れる数が、少しずつへっていく。電車の中で見るものは、ケータイの画面にかわっていった。' }],
  oto: [{ 1975: 'ヘッドホン', 1989: 'イヤホン' }, { 1975: '歩きながら、自分だけの音楽が聴ける。ポケットには、カセットテープの小さな機械。1979年に売り出された。', 1989: '耳の中に入る小ささ。かばんの中の機械は、カセットからCDへ、それからMDという小さな円盤へと、かわっていく。', 2002: '名刺入れくらいの機械に、何百もの曲が入るようになった。どのCDを持っていくか、もう、なやまなくていい。', 2012: '音楽は、スマホから聴く。ポケットの中で、コードがいつのまにか、からまっている。', 2018: 'コードのないものがふえた。2020年の終わりには、売れたイヤホンの4つに1つがこの形。駅で落とすと、あわてる。' }],
  pokeberu: ['ポケベル', { 1987: '電話をかけてもらうと、画面に数字が出る小さな機械。「0840」は「おはよう」、「4649」は「よろしく」。みんなで読み方を考えた。', 1994: '数字のほかに、カタカナも送れるようになった。公衆電話のボタンを、すばやく押してメッセージを打つ。「14106」は「あいしてる」。' }],
  keitai: ['携帯電話', { 1996: '持って歩ける電話。小さなアンテナをのばして話す。呼び出し音を好きな曲に変えて、友だちに聞かせるのが楽しい。', 2000: '二つに折りたたむ電話。パカッと開いて、親指でメールを打つ。メールで知り合った友だちは「メル友」。カメラもつくようになった。', 2010: 'スマホがふえて、ボタンのついた携帯は「ガラケー」とよばれるようになった。画面を見ないで文字を打てる人もいる。' }],
  sumaho: ['スマホ', { 2009: '画面を指でさわって使う電話。地図も、カメラも、音楽も、これ一台。自分で自分の写真をとるのが「自撮り（じどり）」。', 2020: '電話よりも、動画や買いものに使うことが多い。話題がいっきに広まることは「バズる」。歩きながら見るのは、あぶない。' }],
  kuruma: ['車', { 1975: '窓は、取っ手をくるくる回して開ける。車を持つ家は、年ごとにふえていく。1990年には、一軒に一台をこえた。', 1986: '窓が、ボタン一つで開く車がふえた。好きな曲をカセットテープに入れて、ドライブに行く。', 1996: '家族みんなで乗れる、背の高い「ミニバン」がふえた。地図の本のかわりに「カーナビ」が道を教えてくれる。', 2008: '「軽（けい）」とよばれる、小さな車がふえた。黄色いナンバーが目印。背が高いので、中は見た目より広い。', 2018: '車体の高い「SUV」がふえた。ぶつかりそうなときに止まる「自動ブレーキ」は、2021年から、新しい型の車につく決まり。' }],
  taxi: ['タクシー', { 1975: '後ろのドアは、運転手さんが手元のレバーで開けてくれる。自分では開けない。外国から来た人は、びっくりする。', 1987: '景気がよくて、夜おそくは、なかなかつかまらない。1万円札をふって止める人もいた。この時代は、あとで「バブル」とよばれた。', 1992: '手をあげると止まってくれる。後ろのドアは、運転手さんが開けてくれるので、さわらなくていい。', 2018: '背が高くて床の低い、新しい形の車がふえた。大きな荷物があっても乗りやすい。道で待たずに、スマホで呼ぶ人もふえた。' }],
  midori: ['電話ボックス', '緑の電話は、10円玉のほかに「テレホンカード」でもかけられる。スマホのないころ、外からの連絡はここから。'],
  jihanki: ['自動販売機', { 1975: 'お金を入れると、飲みものが出てくる機械。お店が閉まったあとでも買えるのが、うれしいところ。', 1977: '一台で、あたたかい缶も冷たい缶も買える。この機械が世に出たのは1976年。冬の帰り道の、小さな楽しみになった。' }],
  fumikiri: ['踏切（ふみきり）', '線路と道が交わる所。電車が多いと、なかなか開かない。線路を高い所に上げれば、いらなくなる。'],
  akichi: ['空き地と土管（どかん）', '土管は、下水道などの工事に使うもの。空き地に置いてあるあいだ、子どもたちの遊び場になった。'],
  koban: ['交番', '道をきいたり、落としものを届けたり。名前は「交代で番をする」から。外国にも、日本の交番を手本にした国がある。'],
  dote: ['土手（どて）', '川の水があふれないように、土を高くもり上げた所。見晴らしがいいので、散歩や夕すずみの場所にもなる。'],
  tokoya: ['床屋さん', '赤と白と青のしま模様が、くるくる回っていたら、開いている合図。外国でも、このしま模様は床屋さんの目印。'],
  dagashi: ['だがし屋さん', '子どもが、10円玉をにぎって行く店。くじつきのおかしは、当たるとうれしい。迷う時間も、楽しみのうち。'],
  record: ['レコード屋さん', '黒い円盤（えんばん）のみぞを、針でなぞると音が出る。裏の曲を聞くときは、手でひっくり返す。'],
  video: ['レンタルビデオ', '見たい映画を、テープで借りてくる店。見終わったら、最初まで巻きもどしてから返すのが、思いやりだった。'],
  hako: ['箱ブランコ', '向かい合って乗る、箱の形のブランコ。重くて、はさまれるけがが続いた。2000年代に、多くの公園からなくなった。'],
  wagashi: ['和菓子屋さん', '米や小麦、あんこで、季節の花や葉の形を作る。食べる前に、まず見て楽しむおかし。'],
  tofu: ['豆腐屋さん', 'その日に作った豆腐を、水に入れて売る。パックに入っていないので、鍋やボウルを家から持って買いに行った。'],
  sozai: ['おそうざい屋さん', 'コロッケや煮物を、ほしい分だけ買える。いそがしい日は、夕ごはんの半分が、ここでできあがる。'],
  ocha: ['お茶屋さん', 'お茶の葉を売る店。ペットボトルのお茶が出る前、お茶は家で、急須（きゅうす）でいれて飲むものだった。'],
  // ---------- 食べる、飲む ----------
  teishoku: ['定食', 'ごはん、みそしる、おかず、つけもの。おぼんの上に、一食分がそろっている。毎日食べても、あきない味。'],
  udon: ['うどん', '小麦粉で作る、太くてやわらかいめん。つゆは、東の地方では色が濃く、西の地方ではうすい所が多い。'],
  yakitori: ['焼きとり', '小さく切ったとり肉を、くしにさして焼く。一本ずつ、食べたいだけたのむ。味は「塩」か「たれ」。'],
  tonkatsu: ['とんかつ', '「とん」は、ぶた肉のこと。「かつ」が「勝つ」と同じ音なので、試験や試合の前に食べる人もいる。'],
  curry: ['カレーライス', '家の夕ごはんでも、給食でも、大人気。とろりとしたカレーを、ごはんにかける。次の日のほうがおいしい、という人も多い。'],
  chuka: ['町中華', '中国の料理を、日本の人の好みに合わせて出す、近所の店。ラーメン、チャーハン、焼きたてのギョーザ。'],
  gyoza: ['ギョーザ', '中国では、ゆでて食べることが多い。日本では、底をパリッと焼いて、ごはんといっしょに食べるのが人気。'],
  gyudon: ['牛丼', 'あまからく煮た牛肉と玉ねぎを、ごはんにのせる。たのむと、すぐに出てくる。しるを多めにしてほしいときは「つゆだく」。'],
  ramen: ['ラーメン', 'しょうゆ、みそ、塩、とんこつ。店によって、スープもめんもちがう。気に入った一杯のために、行列にならぶ人もいる。'],
  sushi: ['おすし', 'カウンターの前で、一つずつにぎってもらう。手で食べてもいい。「時価（じか）」とあれば、ねだんは、その日しだい。'],
  oden: ['おでん', 'だいこん、卵、ちくわを、弱い火で長く煮る。時間がたつほど、味がしみる。からしを少しつけるのが、おすすめ。'],
  yakiniku: ['焼肉屋さん', '自分で焼いて食べる。けむりで、服ににおいがつくのが困りごと。1980年に、けむりを吸いこむ機械ができて、入りやすくなった。'],
  soba: ['立ち食いそば', 'いすはない。電車を待つ短い時間に、立ったまま食べて出発する。いそぐ人のための、駅のごはん。'],
  izakaya: ['居酒屋', 'お酒と料理を、みんなで分けて食べる店。すわると出てくる小さなおかずは「お通し」。「とりあえずビール」が合言葉。'],
  snack: ['スナック', 'おかしではなく、小さな飲み屋さん。お店の人を「ママ」とよぶ。夜がふけると、だれかが歌いだす。'],
  karaoke: ['カラオケ', '「からっぽ」と「オーケストラ」を合わせた言葉。部屋を借りて歌う形が広まったのは、1980年代の半ばから。'],
  kissaten: ['喫茶店（きっさてん）', '「喫茶」は、お茶を飲むという意味。コーヒー一杯で本を読んだり、人を待ったり。ゆっくりするための店。'],
  manga: ['まんが喫茶', '時間でお金をはらって、本棚のまんがを読む店。スマホで読めるようになる前は、何冊もかかえて席へ運んだ。'],
  famiresu: ['ファミレス', '小さい子からお年寄りまで、好きなものを選べる店。1992年ごろから「ドリンクバー」ができて、おしゃべりが長くなった。'],
  konbini: ['コンビニ', '「便利」という意味の英語から。おにぎり、コピー、宅配便、電気代の支払い。できることが、どんどんふえていった。'],
  kiosk: ['駅の売店', 'せまい店に、何百種類もの品もの。店の人はねだんを覚えていて、おつりを用意して待っていることもあった。'],
  // 年ごとに流行った甘いもの
  am1: ['たい焼き', '甘いあんこのつまった、魚の形の焼き菓子。子ども番組から生まれたたい焼きの歌が大ヒットして、街でも人気者になった。'],
  am2: ['クレープ', 'うすい生地で、生クリームや果物をくるりと巻く。歩きながら食べるのが「ナウい」。今ふうだ、という意味の、このころの言葉。'],
  am3: ['ナタデココ', 'ココナッツの汁をかためた、白くて四角いデザート。コリコリした歯ごたえがめずらしくて、みんな一度は食べてみた。'],
  am4: ['ワッフル', 'つぶつぶの砂糖を生地にまぜて、あみ目の型で焼く。外はカリッ、中はもちっ。バターのにおいに、足が止まる。'],
  am5: ['エッグタルト', 'さくさくの皮に、たまごのクリームを流して焼いたお菓子。表のこげ目が、おいしいしるし。次の年には、もう列が短くなった。'],
  am6: ['メロンパン', 'ビスケットの生地をかぶせて焼いた、丸くて甘いパン。焼きたては、外がサクサク。メロンが入っていないことも多い。'],
  am7: ['白いたい焼き', '皮が白くて、もちもちのたい焼き。1976年に人気者だったたい焼きが、色を変えてもどってきて、また行列を作った。'],
  am8: ['ポップコーン', 'キャラメルやチーズなど、たくさんの味から選ぶ。映画館のおやつが、列にならんで買うものになった。'],
  am9: ['かき氷', 'うすく、ふわふわにけずった氷に、果物の濃いシロップ。夏だけでなく、一年じゅう出す店もふえた。'],
  am10: ['タピオカ', { 2018: '甘いミルクティーに、もちもちの黒い玉。太いストローで飲む。飲みに行くことを「タピる」と言った。', 2020: '去年まで長かった列が、うそのように短い。外に出る人がへって、タピオカの店は次々に閉まっていった。' }],
  am11: ['生ドーナツ', '「生」といっても、ちゃんと揚げてある。口の中でとけるように軽い、やわらかいドーナツ。'],
  am12: ['アサイーボウル', 'むらさき色の小さな実をつぶして冷たくし、果物をたっぷりのせたもの。スプーンで食べる。朝ごはんにする人もいる。'],
  am13: ['チョコもち', 'やわらかいもちの中に、緑のナッツのクリームと、細くてぱりぱりの生地。もちもちとザクザクが、いっしょに来る。'],
  keki: ['ケーキ屋さん', { 1991: 'イタリア料理を「イタめし」と呼んで楽しんだころ。コーヒーとチーズのケーキ、ティラミスが、いちばん人気になった。', 2000: 'お菓子を作る人を「パティシエ」、デパートの地下の食べもの売り場を「デパ地下」と呼ぶように。甘いものが大人気。', 2007: 'ロールケーキ、マカロン、焼きたてのチーズタルト。毎年のように、新しい人気者があらわれる。', 2021: 'クリームをはさんだマリトッツォや、果物の切り口を見せるサンド。きれいな切り口は「萌え断」と呼ばれた。' }],
  kissa: ['喫茶店', { 1975: 'コーヒーとケーキで、長いおしゃべり。待ち合わせにも使う。「お茶しよう」は、ここへ行こう、という意味。', 2010: 'ふわふわのパンケーキに、列ができたころ。食べる前に、まず写真をとる人がふえてきた。', 2019: '固めのプリンやクリームソーダ。若い人が写真をとって見せ合い、あちこちの店で、列ができるようになった。' }],
  // ---------- 駅 ----------
  dengonban: ['伝言板', 'スマホのないころ、待ち合わせで会えないと「先に行く」とチョークで書いた。読んでもらえるかは、運しだい。'],
  kaisatsu: ['改札', { 1975: '駅員さんが、切符を一枚ずつ、はさみで切る。切りあとの形は駅ごとに決まっていて、ずるを防ぐのに役立った。', 1992: '切符を入れると、先のほうから出てくる。駅員さんがはさみでしていた仕事を、機械がするようになった。', 2001: 'カードをさわるだけで通れる。それまでは、毎回、切符や定期券を機械に通していた。' }],
  haizara: ['ホームの灰皿', '駅のホームで、たばこを吸えた時代。けむりを吸わされる人を守る法律ができて、2003年ごろから、なくなっていった。'],
  patapata: ['パタパタの案内板', '文字の書かれた板がめくれて、次の電車を知らせる。「パタパタ」という音で、みんなが顔を上げた。'],
  // ---------- 銭湯 ----------
  sento: ['銭湯（せんとう）', 'みんなで入る、街のお風呂。湯ぶねは、家のお風呂よりずっと広い。家にお風呂がある人がふえて、銭湯はへっていった。'],
  noren: ['のれん', '「ゆ」は、お湯のこと。外に出ていれば「開いています」、しまってあれば「おしまい」の合図になる。'],
  bandai: ['番台', 'お金を受けとり、せっけんも売る席。高いのは、具合の悪い人がいないか、中を見わたすためでもある。'],
  gyunyu: ['湯上がりの牛乳', 'びんに入った、冷たい牛乳。お風呂で熱くなった体に、しみわたる。腰に手を当てて、一気に飲む人もいる。'],
  mural: ['壁の絵', 'ペンキでかいた、大きな山や水辺。お湯につかると、外にいる気分になる。この絵をかける人は、今では数えるほどしかいない。'],
  entotsu: ['えんとつ', 'お湯をわかすけむりを、屋根より高い所へ出す。遠くからでも、お風呂屋さんの場所がすぐに分かった。'],
  // ---------- 神社と寺 ----------
  jinja: ['神社', 'その土地の神さまをまつる場所。初もうで、七五三、夏祭り。街の人が、一年に何度も集まる。'],
  torii: ['鳥居（とりい）', 'ここから先は神さまの場所、というしるしの門。通る前に、軽くおじぎをする人が多い。'],
  komainu: ['狛犬（こまいぬ）', '口を開けたほうが「あ」、閉じたほうが「うん」。息がぴったり合うことを「あうんの呼吸」という。'],
  saisen: ['おまいり', 'おさい銭を入れて、二回おじぎ、二回手をたたいて願いごと、もう一回おじぎ。多くの神社で、このやり方。'],
  shimenawa: ['しめなわ', 'わらのつなに、白い紙をたらしたもの。古い大きな木など、大切にまつる物のしるし。'],
  otera: ['お寺', '仏さまをまつる場所。鳥居があれば神社、お墓や大きな鐘があれば、たいていはお寺。'],
  jizo: ['おじぞうさん', '子どもや旅人を守ってくれるといわれる。赤いよだれかけは、おまいりの人が、願いをこめてかけたもの。'],
  bonsho: ['お寺の鐘', '大みそかの夜につくのが「除夜の鐘」。108回つくお寺が多い。人のなやみの数だといわれる。'],
  ohaka: ['お墓まいり', '春と秋のお彼岸（ひがん）と、お盆に行く人が多い。墓石を洗って、花とお線香をそなえる。'],
  // ---------- 行事 ----------
  hatsumode: ['初もうで', '年が明けて、はじめてのおまいり。「よい一年になりますように」と願う。大みそかの夜は、一晩じゅう走る電車もある。'],
  kadomatsu: ['門松（かどまつ）', 'お正月の神さまをむかえるためのかざり。松は、冬でも緑の葉が落ちない木。'],
  osechi: ['おせち料理', '一つずつに願いがある。黒豆は「まめに働けるように」。数の子は、卵がたくさんあるので「子どもにめぐまれるように」。'],
  tako: ['たこあげ', 'お正月の遊び。風と、広い場所がいる。電線の多い街では、場所さがしがいちばんむずかしい。'],
  dondo: ['どんど焼き', 'お正月のかざりを集めて燃やす行事。この火で焼いたもちを食べると、一年元気でいられるといわれる。'],
  seijin: ['成人式', '二十歳になる人を祝う式。2022年から、法律では18歳でおとなになった。それでも、式は二十歳でする街が多い。'],
  setsubun: ['節分（せつぶん）', '「季節を分ける」という意味で、こよみの上で春が始まる、前の日。豆をまいて、悪いものを追いはらう。'],
  valentine: ['バレンタイン', 'チョコをおくる日。好きな人には「本命」、お世話になった人には「義理チョコ」。あとから「友チョコ」という言葉もできた。'],
  whiteday: ['ホワイトデー', 'チョコのお返しをする日。これは、日本で生まれた。だから、知らない国の人も多い。'],
  hanami: ['お花見', '桜がいちばんきれいなのは、ほんの数日。だから、街じゅうの人が、同じ日に集まってくる。'],
  kohaku: ['紅白の幕', '赤と白がならぶのは、おめでたいしるし。卒業式や入学式など、お祝いの日にはる。'],
  gakunen: ['4月はじまり', '学校は4月に始まって、3月に終わる。だから、別れの日も、はじめての日も、桜の季節にやってくる。外国では、9月に始まる国も多い。'],
  botan: ['第二ボタン', '卒業式の日、好きな人の制服の、上から二番目のボタンをもらう。心臓にいちばん近いから、といわれる。'],
  randoseru: ['ランドセル', '六年間使えるように、じょうぶにできている。色は黒と赤がほとんどだったが、2001年ごろから、いろいろな色が増えた。'],
  nyusha: ['入社式', '春に学校を出た人たちが、4月1日ごろ、いっせいに会社に入る。街に、新しいスーツの人が増える日。'],
  matsuri: ['夏祭り', '神社のお祭り。ゆかたを着て、げたをはいて、暗くなるころに出かける。おどる人も、屋台をまわる人もいる。'],
  yatai: ['屋台', 'お祭りの日だけあらわれる店。おこづかいを何に使うか、まずは、ひと回りしてから決める。'],
  yagura: ['盆おどり', 'お盆に帰ってきたご先祖さまのための、おどりといわれる。前の人のまねをすれば、だれでも輪に入れる。'],
  chochin: ['ちょうちん', '細い輪の骨に、紙をはった明かり。ぺたんとたためるので、しまうときに場所をとらない。'],
  obon: ['お盆', 'ご先祖さまが、家に帰ってくるとされる数日。はなれて暮らす家族も帰ってきて、家がにぎやかになる。'],
  keiro: ['敬老の日', 'お年寄りに「ありがとう」を伝える日。2002年までは、毎年9月15日。2003年から、9月の三回目の月曜日になった。'],
  tsukimi: ['お月見', '秋の月をながめて、だんごとススキをかざる。月のもようを、日本では「もちをつくウサギ」に見立てる。'],
  undokai: ['運動会', { 1975: '赤と白の帽子で二つの組に分かれて、かけっこ、玉入れ、つなひき。お昼は、家族とお弁当。', 2021: '赤と白ではなく、青や黄色、クラスの色で分かれる学校もある。午前中で終わって、お昼は家で食べる学校がふえた。' }],
  shichigosan: ['七五三', '三歳、五歳、七歳の子が、晴れ着でおまいりする。長い「ちとせあめ」の「ちとせ」は、千年のこと。長生きの願いがこもっている。'],
  xmas: ['クリスマス', '白いクリームに赤いいちごのケーキは、日本ならでは。1980年代からは、恋人とすごす日、ともいわれるようになった。'],
  bonenkai: ['忘年会', '字のとおり、一年の苦労を忘れるための会。仕事の仲間と食べて、飲んで、新しい年をむかえる。'],
  kagami: ['鏡開き', 'お酒のたるのふたを、木づちで割る。でも「割る」は縁起（えんぎ）が悪いので「開く」という。丸いふたを「鏡」とよぶ。'],
  shinzen: ['神前式', '神さまの前で、夫婦になる約束をする。三つのさかずきで、お酒を三回ずつ飲む。これを「三三九度（さんさんくど）」という。'],
  chapel: ['チャペルの式', 'キリスト教の人でなくても、ここで式をあげる人は多い。2000年代には、神社の式よりずっと多くなった。'],
  oosoji: ['大そうじ', '一年のよごれを落として、新しい年をむかえる。窓も、台所も、ふだんは見ないふりの所も、この日は、みんなでみがく。'],
  // ---------- 毎日 ----------
  taiso: ['ラジオ体操', '夏休みの朝、ねむい目をこすって集まる。カードに、はんこを押してもらう。ラジオから流れる曲は、みんな知っている。'],
  kyushoku: ['給食', '1976年から、ごはんの日ができて、だんだんふえていった。くばるのも、かたづけるのも、当番の子の仕事。'],
  soji: ['学校のそうじ', 'ほうきとぞうきんで、自分たちの教室を、自分たちできれいにする。外国の人には、めずらしがられることが多い。'],
  bento: ['お弁当', '朝作って、昼に食べる。だから、さめてもおいしいおかずが選ばれる。ふたを開けるときが、いちばんの楽しみ。'],
  nabe: ['鍋', '一つの鍋を、みんなでかこむ。具を食べ終わったら、味のしみたしるに、ごはんやめんを入れて最後まで食べる。'],
  shime: ['しめのラーメン', 'お酒を飲んだ帰りに、最後に食べる一杯。「これで、おしまい」にするので「しめ」という。'],
  // ---------- 会社の机 ----------
  tegaki: ['手書きの書類', '会社の書類は、どれも手で書いた。計算は電卓で。書きまちがえたら、線を引いて直し、はんこを押した。'],
  wapro: ['ワープロ', '文章を打って、印刷するための機械。「ワードプロセッサー」を短くした名前。字が苦手な人も、きれいな書類が作れるようになった。'],
  fax: ['FAX', { 1975: '紙に書いた物を、電話の線でそのまま送る機械。送ったあとで「届きましたか」と電話をかける人もいた。', 2010: 'メールが広まっても、注文書などはFAXという会社がある。2022年度の調査でも、10人に4人ほどが仕事で使っていた。' }],
  pasokon: ['パソコン', { 1975: 'はじめは、部屋に一台か二台。使いたい人が順番を待った。画面の中はガラスの管なので、奥行きがあって重い。', 1999: '一人に一台が、あたりまえになっていくころ。電話やFAXで知らせていたことが、メールで届くようになった。' }],
  usugata: ['薄い画面', 'ガラスの管がなくなって、机の上が広くなった。2001年ごろから、分厚い画面と入れかわっていった。'],
  notepc: ['ノートパソコン', { 1975: 'たたんで持ち歩けるパソコン。会議の部屋へも、そのまま持っていける。', 2020: '会社でも家でも、同じ一台で仕事をする。会議も、この画面ごしにできるようになった。' }],
  jimuden: ['会社の電話', { 1975: 'みんなで使う黒電話。だれあての電話かを聞いて、その人を呼びにいく。', 1984: 'ボタンで、ほかの机へつなげる電話。鳴ったらすぐ出て会社の名前を言うのが、新人の最初の仕事、ということも多かった。' }],
  seizudai: ['製図台', 'ななめの大きな板に紙をはり、定規と鉛筆で図面を引く。のちに、パソコンの画面で引くようになった。'],
  densan: ['電算室', '「電子計算機」の部屋。大きな箱がならび、くるくる回るテープに、会社の数字が記録されている。'],
  // ---------- 遊ぶところ ----------
  gesen: ['ゲームセンター', { 1975: '机の形のゲームに、硬貨を入れて遊ぶ所。「不良のたまり場」ともいわれ、1985年からは、真夜中の営業ができなくなった。', 1986: 'ぬいぐるみをつかむ機械が、店先に入った。女の子や家族づれも立ちよる、明るい店にかわっていく。', 1995: '写真をシールにする機械に、女子高生がならぶ。すぐそばでは、知らない人どうしが、画面の中で対戦している。', 2004: 'つかむ機械が、どんどんふえていく。画面のゲームは、家でも、ケータイでも遊べるようになった。', 2020: '店の売り上げの半分より多くが、つかむ機械などの景品のゲーム。壁いちめんに、カプセルの機械もならぶ。' }],
  tsukue: ['机の形のゲーム', '画面が、机にうめこんである。1978年に大ブームになって、喫茶店にも置かれた。飲みものを横に置いて、下を向いて遊ぶ。'],
  crane: ['クレーンゲーム', 'ボタンで動かして、景品をつかむ。1985年に出てきた機械。もう少しの所で落ちるので、つい、もう一回。'],
  seal: ['写真シールの機械', { 1995: '友だちとうつると、写真が小さなシールになって出てくる。1995年に登場した。手帳にはって、友だちと交換する。', 2010: 'とった写真に、字や絵をかいてシールにする。目が大きくうつるのも特ちょう。写真は、ケータイやスマホにも送れる。' }],
  capsule: ['カプセルのおもちゃ', { 1975: '硬貨を入れて、ハンドルをガチャッと回すと、おもちゃが一つ出てくる。何が出たかは、開けるまでわからない。', 2019: '子どもだけでなく、集めている大人も多い。2019年ごろから、カプセルの機械だけをならべた店もふえた。' }],
  juen: ['10円ゲーム', '10円玉を、はじいて右へ左へ。とちゅうの穴に落とさずゴールまで行くと、当たりの券が出て、おかしと交換できる。'],
  tsuppari: ['ツッパリ', '前髪を高くもり上げて、上着は長すぎるか短すぎるか。ズボンは、だぶだぶ。1980年代のはじめの、不良の子のかっこう。'],
  buffet: [{ 1975: 'ホテルの食事', 1995: 'バイキング' }, { 1975: '一人分ずつ、お盆にのせて運ばれてくる。自分で取りに行く形のホテルがふえるのは、1990年代から。', 1995: '好きな物を、好きなだけ取って食べる。「バイキング」とよぶのは日本だけ。はじめの台で、お皿をいっぱいにしないのがコツ。', 2020: '2020年からは、大皿のかわりに、一人分ずつ小さく分けて、ふたをして出すホテルがふえた。', 2023: '大皿がもどってきた。目の前で卵を焼いてくれる所もあって、朝から列ができる。' }],
  // ---------- 食べ物の配達とキッチンカー ----------
  demae: ['出前', { 1975: '店の人が「おかもち」という箱で、料理を器のまま運んでくれる。食べ終わった器は玄関の外へ。あとで取りにきてくれた。', 2005: '店の人が、自分の店の料理を届ける。バイクのうしろのばねは、汁をこぼさないための物。やっている店は、ずいぶん減った。' }],
  pizahai: ['ピザの配達', { 1975: '電話をすると、焼きたてを家まで届けてくれる。1988年ごろから、こういう店が次々にできた。', 1991: '電話をすると、焼きたてを家まで届けてくれる。雨にぬれにくい、屋根のついた三輪のバイクが目じるし。' }],
  pizaya: ['ピザのお店', '食べる席はない。注文を受けて、焼いて、家まで届けるための店。窓口で受け取って、持って帰ることもできる。'],
  ryorihai: ['料理の配達', { 1975: 'スマホのアプリに登録した人が、いろいろな店の料理を運ぶ。日本では2016年に始まった。', 2020: '家ですごす人がふえた2020年に、一気にふえた。会わずに玄関の前に置いてもらう「置き配」が広まったのも、このころ。' }],
  kitchin: ['キッチンカー', { 1975: '車の中で作って売る、動くお店。昼どきに、会社の多い所へやってくる。', 2012: '車の中で作って売る、動くお店。都会では10年で2倍ほどにふえて、会社の近くだけでなく、公園にも来るようになった。' }],
};
// 場所の札に出す説明。部屋の種類と番号、なければ種類だけ
const PLACE = { amai1: 'am1', amai2: 'am2', amai3: 'am3', amai4: 'am4', amai5: 'am5', amai6: 'am6', amai7: 'am7', amai8: 'am8', amai9: 'am9', amai10: 'am10', amai11: 'am11', amai12: 'am12', amai13: 'am13', shop4: 'keki', cafe0: 'kissa', cafe1: 'kissa', mise3: 'dagashi', mise4: 'tokoya', mise8: 'record', mise9: 'video', mise7: 'tofu', mise15: 'gyoza', mise16: 'chuka', mise18: 'wagashi', mise21: 'gyudon', shop17: 'sozai', shop18: 'ocha', food1: 'udon', food2: 'yakitori', food3: 'curry', food5: 'chuka', food6: 'tonkatsu', food8: 'teishoku', ramen0: 'ramen', ramen1: 'sushi', izak4: 'oden', izak5: 'yakiniku', izak: 'izakaya', bar2: 'snack', kara: 'karaoke', cafe0: 'kissaten', cafe3: 'manga', rest2: 'famiresu', conv: 'konbini', koban: 'koban', dote: 'dote', sento: 'sento', jinja: 'jinja', otera: 'otera', ekai: 'kaisatsu', ebai: 'kiosk', chapel: 'chapel', hpiza: 'pizaya', truck: 'kitchin', game: 'gesen', hodi: 'buffet' };
// 見つけた場面と、行事の札に出す説明
const SCENE = { fam: 'kotatsu', bon: 'yagura', fes: 'matsuri', hatsu: 'hatsumode', kane: 'bonsho', tako: 'tako', dondo: 'dondo', mame: 'setsubun', shichi: 'shichigosan', moon: 'tsukimi', hanami: 'hanami', hanami2: 'hanami', kagami: 'kagami', valen: 'valentine', nyusha: 'nyusha', seijin: 'seijin', shinzen: 'shinzen', chapel: 'chapel', nyu: 'randoseru', csotsu: 'botan', sotsu: 'gakunen', dagashi: 'dagashi', sento: 'sento', asa: 'taiso', radio: 'taiso', kyu: 'kyushoku', toban: 'kyushoku', souji: 'soji', obento: 'bento', desk: 'bento', nabe: 'nabe', osechi: 'osechi', oso: 'oosoji', osoK: 'oosoji', izak: 'izakaya', nomi: 'izakaya', shime: 'shime', ramen: 'ramen', niku: 'yakiniku', kara: 'karaoke', konbini: 'konbini' };
const EV = { hatsu: 'hatsumode', seijin: 'seijin', dondo: 'dondo', setsu: 'setsubun', valen: 'valentine', white: 'whiteday', hina: 'hina', hanami: 'hanami', sotsu: 'gakunen', ksotsu: 'gakunen', nyu: 'randoseru', cnyu: 'gakunen', knyu: 'gakunen', csotsu: 'botan', nyusha: 'nyusha', kodo: 'koinobori', tana: 'tanabata', natsu: 'matsuri', obon: 'obon', keiro: 'keiro', tsukimi: 'tsukimi', undo: 'undokai', shichi: 'shichigosan', xmas: 'xmas', bonen: 'bonenkai', joya: 'bonsho', shinzen: 'shinzen', chapel: 'chapel' };
// 遊び方の一行
const UIS = { en: { how: ['Things', 'Tap anything that catches your eye. It glows softly, and a short note about it appears'] },
  ja: { how: ['物', '気になる物を押すと、ふわっと光って、短い説明が出る'] } };

const yr = G => G.year || root.ERA.Y0, FH = 36, HW = () => root.HOME.HW;
/* 英語は、ゲームの字だと「’」「“」が全角の幅になるので、出すときはまっすぐな記号に */ const ja = () => root.TEXT.lang === 'ja', sq = s => ja() ? s : s.replace(/[‘’]/g, "'").replace(/[“”]/g, '"'), toshi = (s, y) => { if (typeof s === 'string') return s; let b = ''; for (const k in s) if (+k <= y || !b) b = s[k]; return b; };
const text = (id, y) => { const n = (ja() ? JA : NOTES)[id]; return n ? [sq(toshi(n[0], y)), sq(toshi(n[1], y))] : null; };
const place = u => u && !u.units && (PLACE[u.t + u.v] || PLACE[u.t]) || '';
// ---------- 街にある物 ---------- いま映っている範囲にある、説明のある物。[番号, 左, 上, 幅, 高さ, 大事さ]。上は地面からの高さで、絵を描くときの box と同じ
const TE = { be: 'pokeberu', ke: 'keitai', su: 'sumaho', si: 'shinbun', ma: 'zasshi' }; let RD = null; /* 走る車。画面があるときだけ */
function list(G, x0, x1, y0, y1, all) {
  const y = yr(G), m = G.min, k = G.ek, o = G.C, K = root.KOYOMI, n = G.wdOf ? G.day - G.wdOf(y) : -99, D = (a, b) => K.no(y, a, b), out = [], vis = (x, w) => x + w > x0 && x < x1;
  const add = (id, x, Y, w, h, p) => { const cx = x + w / 2, cy = Y - h / 2; if (cx > x0 && cx < x1 && cy > y0 && cy < y1) out.push([id, x, Y, w, h, p || 1, ie]); }; let ie = 0;
  // 部屋と店
  for (const u of G.units) { const b = u.b; if (u.gone || b.gone || b.hid || !vis(u.x, u.w)) continue; const Y = (u.f - 1) * FH + 28;
    if (u.t === 'home') { if (!u.h || u.aki || u.rest || Y < y0 || Y - 24 > y1) continue; ie = 1; const S = root.HOME.style(u), A = (id, a, q, w, h, p) => add(id, u.x + (S.m ? HW() - a - w : a), Y - q, w, h, p);
      u.h.z.forEach((z, i) => { const a = S.zx[i], w = z[1], t = z[0]; if (t === 'door') A('genkan', a + 2, 6, w - 4, 17); else if (t === 'futon') A('futon', a + 2, 15, w - 5, 8); else if (t === 'bath') A('ofuro', a + 12, 11, w - 18, 9); else if (t === 'kotatsu' || t === 'tatami') { if (y < 2006) A('tv', a + w - 13, 2, 12, 20, 2); if (y < 1998) A('denwa', a + w - 24, 10, 7, 13, 2); const v = (S.v + i * 5) % 3; if (v === 0) A('shoji', a + 4, 2, 16, 13); if (v === 2) A('tokonoma', a + 4, 2, 15, 14); } });
      { const Z = root.SUZU, i = Z.kuu(u, y), j = Z.natsu(G) ? Z.sen(u) : -1; if (i >= 0) A('eakon', S.zx[i] + Z.kx(u.h.z[i], y), 0, 12, 5, 2); if (j >= 0) A('senpuki', S.zx[j] + Z.fx(u.h), 9, 8, 14, 3);
        /* ビデオデッキと洗たく機 */ const b = Z.bide(u, y), e = Z.sbasho(u.h); if (b >= 0) { const d = Z.deki(u.h.z[b], y); A('bideo', S.zx[b] + d[0] - 1, d[1] - 1, 13, 6, 2); } if (e) { const k = Z.sen2(u, y), a = S.zx[e[0]] + e[1]; if (k === 1) A('nisou', a, 10, 9, 13, 2); else if (k === 2) A('zenji', a, 10, 9, 13, 2); else A('drum', a, 10, 9, 13, 2); } }
      if (y > 1986 && y < 2000 && (u.h.id === 'fam' || u.h.id === 'old' || u.h.ko) && u.folk.some(p => p.in === u && root.TEMO.bell(p, y))) A('pokeberu', S.zx[1] + (u.h.id === 'fam' ? 24 : 26) + 15, 12, 9, 5, 4);
      if (u.h.id === 'fam' || u.h.id === 'old' || u.h.ko) A('kotatsu', S.zx[1] + (u.h.id === 'fam' ? 24 : 26) + 3, 15, 22, 8, 2); ie = 0; continue; }
    /* 会社と市役所の机の道具。dougu.js */ if (/^(office|open|server|jimu)$/.test(u.t)) { if (Y > y0 && Y - 24 < y1 && u._s !== 'shut') for (const [id, a, q, w, h] of root.DOUGU.mono(u)) add(id, u.x + a, Y - q, w, h, /^(fax|wapro|seizudai|densan)$/.test(id) ? 3 : id === 'jimuden' ? 1 : 2); continue; }
    if (u.t === 'sento') { if (u._s !== 'shut') { add('bandai', u.x + 1, 18, 17, 13, 2); add('mural', u.x + 160, 26, 50, 13, 2); add('gyunyu', u.x + 50, 21, 13, 16); } continue; }
    if (/^(jinja|otera|dote|ekai|ebai|truck)$/.test(u.t)) continue; if (u.t === 'game') for (const [t, x, w] of root.GESEN.mono(u)) { if (t === 't') add('tsukue', x, Y - 5, w, 10); if (t === 'c') add('crane', x, Y - 3, w, 18, 2); if (t === 'p') add('seal', x, Y - 3, w, 18, 2); if (t === 'k') add('capsule', x, Y - 3, w, 18, 2); } if (u.t === 'game' && y < 1990 && root.GESEN.soto(u)) { const p = u.seats.slice(20, 25).map(i => i && G.people[i - 1]).find(p => p && root.GESEN.yan(G, p) && /^(yan|hay)$/.test(p.fit)); if (p && p.hx) add('tsuppari', p.hx - 6, 26, 13, 22, 3); } const id = place(u); if (id) add(id, u.x + u.w / 2 - 14, u.t === 'chapel' ? 60 : Y - 2, 28, 20); }
  // 商店街
  if (o && !o.gone && vis(o.gate - 40, o.apart.x + 700 - o.gate)) { const H = o.houses;
    add('shotengai', o.gate + 6, 90, 120, 22, 2); if (y < 1995) add('akadenwa', H[0].x + 58, 18, 11, 8, 2); if (y >= 1983 && y < 2016) add('midori', o.gate + 142, 36, 17, 32); add('postbox', o.sento.x - 32, 21, 9, 19, 2); const ge = root.GESEN.mise(G); if (ge && m > 420 && m < 1110) { add('juen', ge.b.x - 8, 17, 9, 12, 2); add('capsule', ge.b.x + 71, 20, 6, 18, 2); }
    for (const b of H) if (!b.gone && !b.hid && b.kind === 'house' && b.hue % 4 === 0 && 144 - b.shopw * 8 - 10 > 24) add('jihanki', b.x + b.shopw * 8 + 14, 24, 13, 20);
    if (y < 2012) for (const b of H) { if (b.gone) continue; const st = root.TATE.style(G, b); add('antenna', b.x + (st === 1 ? 100 : 34) - 6, b.top * FH + root.TATE.deckY(st) + 26, 13, 12); }
    if (!o.sento.gone && !o.sento.hid) { add('entotsu', o.sento.x + 212, o.sento.top * FH + 60, 12, 46); if (m >= 895 && m < 1410) add('noren', o.sento.x + 93, 30, 38, 17, 2); }
    if (y < 1987) add('akichi', o.eki.x + 60, 30, 48, 30);
    if (k === 'joya' || k === 'hatsu') for (const b of H) if (!b.gone) add('kadomatsu', b.x - 2, 27, 8, 27, 3); }
  for (const x of root.ROSEN.cross(G)) add('fumikiri', x - 19, 46, 38, 42);
  // 駅。地上にあるあいだと、高架の下
  for (const id in G.st) { const s = G.st[id]; if (!s.open || !vis(s.x - 100, s.x1 - s.x + 200)) continue; { const E = root.EKI.Y; if (y < E.smoke) for (const x of [159, 329]) add('haizara', s.x + x, G.ply + 11, 6, 11, 2); if (y >= E.flap && y < E.led) for (const x of [62, s.x1 - s.x - 106]) add('patapata', s.x + x, G.ply + 58, 44, 13, 2); }
    if (root.ROSEN.dy(G)) { const x = s.x + (s.stair[0] > s.x ? s.x1 - s.x + 2 : -88); add('dengonban', x + 3, 28, 19, 15, 2); add('kaisatsu', x + 28, 28, 30, 26, 2); add('kiosk', s.x + 60, G.ply + 28, 34, 26); continue; }
    const kg = s.naka ? s.stair[1] > s.stair[0] ? 2 : 4 : -1, dg = kg === 2 ? 4 : 2, E = root.EKI.Y; for (let g = 1; g * 58 < s.x1 - s.x; g++) { const x = s.x + g * 58; if (g === kg) continue; if (g === 1 || g === 5) add('kaisatsu', x + 13, 26, 36, 24, 2); else if (g === 3) { if (y < 2010) add('kiosk', x + 10, 31, 42, 28); } else if (g > 6) { if (y < 2008) add('soba', x, 34, 38, 26); } else if (y < E.den && g === dg) add('dengonban', x + 26, 29, 27, 20, 2); else if (g < 6 || y < E.ev) add('jihanki', x + 32, 20, 11, 18); } }
  // 立って待つ人の手もとと耳もと。新聞、マンガ、ポケベル、携帯電話、スマホ、イヤホン
  for (const p of G.people) { if (p.gone || p.x < x0 || p.x > x1 || p.y + 16 < y0 || p.y > y1) continue; const t = root.TEMO.tomaru(G, p), s = p.id >> 1 & 1, a = p.x + (s ? -9 : 0), Y0 = p.y - (p.y === G.ply && p.st !== 5 ? 3 : 0), Y = Y0 + 18 - (p.kid ? 4 : 0); if (t === 'be') add('pokeberu', a, Y, 9, 8, 3); else if (t === 'ke') add('keitai', a, Y, 9, 8, 2); else if (t === 'su') add('sumaho', a, Y, 9, 8); else if (t === 'si') add('shinbun', a, Y - 1, 10, 12, 2); else if (t === 'ma') add('zasshi', a, Y - 2, 10, 8, 2); if (/^(6|7|11|12|13|16)$/.test(p.st) && root.TEMO.oto(G, p)) add('oto', p.x - 4, Y0 + 20, 8, 6, 2); }
  if (RD) for (const t of G.trains) { if (!t || !t.on || !(t.door > 0) || !vis(t.x - 40, 900)) continue; /* 窓か、開いているドアから見えるときだけ。売店のうしろは見えない */ const mie = (x, sit, X) => { const q = (x - t.x) % 104, e = (X - t.x) % 104 - 12, d = root.ROSEN.dy(G); if (root.NORI.ura(G, x, 66 - d)) return false; if (d) for (const id in G.st) { const k = G.st[id].x + 60; if (x > k - 4 && x < k + 38) return false; } return q > 28 && q < 43 || q > 62 && q < 77 || !(sit && sit !== 2) && t.door > .5 && e >= 0 && e % 34 < 12 && Math.abs(q - 12 - e) < 7 && (q - 12) % 34 < 14; };
    const se = root.MIND.seats(t).sit, te = (p, X, Y, yo) => { if (X < x0 - 12 || X > x1 + 12) return; const k = root.TEMO.ima(G, p), id = TE[k], g = p.id & 1 ? -1 : 1, sit = yo ? p.sit ? 1 : 0 : se.has(p) ? 2 : 0, put = (i, x, Y, w, h, n, c) => { const l = out.length; if (mie(c, sit, X)) add(i, x, Y, w, h, n); if (yo && out.length > l) out[l][7] = 1; }; if (id) { if (k === 'si') put(id, X + (g > 0 ? 1 : -10), Y + 18 - (sit ? 4 : 0), 10, 12, 2, X + g * 5); else put(id, X + (g > 0 ? 0 : -9), Y + 16 - (sit ? 3 : 0), 9, 8, k === 'be' ? 2 : 1, X + g * 4); } if (root.TEMO.oto(G, p)) put('oto', X - 4, Y + 20 - (sit ? 4 : 0), 8, 6, 2, X); };
    for (const p of t.pax) { const q = RD().where(p); if (q) te(p, q[0], q[1], 0); } /* よその街の乗客。手もとや耳もとの近くを押したとき */ if (!(G.utsuri && G.utsuri.on)) for (const p of root.NORI.densha(G, t)) if (root.NORI.aki(t, p)) te(p, t.x + p.sx, 53 - root.ROSEN.dy(G), 1); }
  // 止まっている車。家の車、駅前の駐車場、ホテルの前のタクシー、信号待ち。走っている車は、押したときだけ
  if (G.D && G.D.lots && !G.weekend()) for (const l of G.D.lots) if (!l.b.gone) add('kuruma', l.x + 11, 19, 30, 17);
  if (o && y >= 1987 && y < 2005) for (const i of root.ERA.tomeru(G)) add('kuruma', o.eki.x + 10 + i * 32, 18, 30, 17);
  { const H = G.HO; if (H && !H.ma.gone && !H.b.gone && m > 400 && m < 1430 && !/^(shiki|hiro|shin)$/.test(H.m)) add('taxi', H.ma.x + 128, 23, 34, 18, 2); }
  if (RD && y0 < 8) for (const c of RD().road.cars) if (!c.hid && (c.k === 'car' || c.k === 'taxi') && (all || c.v < 1)) add(c.k === 'taxi' ? 'taxi' : 'kuruma', c.x, c.d > 0 ? 7 : -2, 30, 17, c.k === 'taxi' ? 2 : 1);
  // 公園の箱ブランコ
  if (G.MC && y < root.MACHI.Y.hako) add('hako', G.MC.koen.x + 39, 36, 38, 34, 2);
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
  // 食べ物の配達の、とめてある乗りものと、キッチンカー
  const HA = root.HAI; for (const [p, x] of HA.tomari(G)) { const e = p.yk1; if (e === 'demae') add('demae', x - 9, 26, 18, 24, 2); else if (e === 'piza') add('pizahai', x - 10, 34, 20, 32, 2); else add('ryorihai', x - 9, 28, 18, 26, 2); }
  if (G.truck && !G.truck.gone && !G.weekend() && m >= 655 && m <= 865) for (let i = 0; i < HA.dai(G); i++) add('kitchin', G.truck.x + i * 98 - 20, 34, 40, 34, 2); for (const q of HA.wagon(G)) add('kitchin', q.u.x + q.x - 20, 34, 40, 34, 2);
  const ob = n - D(8, 13); if ((ob === 0 || ob === 3) && m > 1095 && m < 1180) for (const b of G.blds) if (!b.gone && (b.kind === 'villa' || b.kind === 'house' && b.id % 2 || b.kind === 'koya')) add('mukaebi', b.x + b.wpx - 20, 12, 13, 12, 3);
  return out; }
// 押した所にある物。物の上を押したら、季節の飾りなど大事さが3からの物、次に、重なっている中でいちばん小さい物。はずれていても、指の太さ(r)まで広げて、いちばん近い物。家の中は物が多いので、せまく見る
function at(G, x, y, r0) { let b = null, d = 1e9; for (const e of list(G, x - 90, x + 90, y - 70, y + 70, 1)) { if (PL.has(e[0])) continue; const r = e[6] ? 14 : r0; const dx = Math.max(e[1] - x, 0, x - e[1] - e[3]), dy = Math.max(e[2] - e[4] - y, 0, y - e[2]), n = !dx && !dy; if (!n && e[7]) continue; if (!n && (dx > Math.max(0, r - e[3] / 2) || dy > Math.max(0, r - e[4] / 2))) continue; const q = n ? e[3] * e[4] / 1e4 - (e[5] > 2) : 1 + Math.hypot(dx, dy); if (q < d) { d = q; b = e; } } return b; }
/* 人が身につけている物。人を押すと人が選ばれるので、手もとをちょうど押したときは、説明もいっしょに出す */ const HITO = new Set(['shinbun', 'zasshi', 'oto', 'pokeberu', 'keitai', 'sumaho', 'tsuppari', 'setsubun']);
/* 店や部屋の説明は、押したときに show で出すので、物としては選ばない */ const PL = new Set(Object.values(PLACE).filter(k => !/^(kaisatsu|kiosk|chapel)$/.test(k)));

// ---------- 画面 ---------- 押した物の光と、上に出る説明の札。街には、ふだん何も出さない。追いかけている人や時間には、さわらない
function make(X) { const T = root.TEXT; if (!T || !UIS[T.lang]) return null; const { G, V, view, busy } = X; RD = () => V; const doc = root.document, el = (t, id) => { const e = doc.createElement(t); if (id) e.id = id; return e; };
  const box = el('div', 'nani'), li = el('i'), card = el('div', 'nani-c'), h = el('b'), p = el('p'); box.append(li); card.append(h, p); card.setAttribute('role', 'status'); card.hidden = true; doc.body.append(box, card); T.TABLE[T.lang].how.splice(1, 0, UIS[T.lang].how.map(sq));
  let tm = 0, raf = 0, pt = null; const now = () => root.performance.now(), close = () => { card.hidden = true; clearTimeout(tm); };
  const open = (id, sy) => { const q = text(id, yr(G)); if (!q) return false; h.textContent = q[0]; p.textContent = q[1]; card.hidden = false; /* 押した物が札にかくれるときは、物の下に出す */ const r = card.getBoundingClientRect(); card.style.top = ''; if (sy != null && sy < r.bottom + 22) card.style.top = Math.round(sy + 26) + 'px'; clearTimeout(tm); tm = setTimeout(close, 6000 + q[1].length * 70); return true; };
  /* 押した物だけを、一度ふわっと光らせる。e は [番号, 左, 上, 幅, 高さ]。光っているあいだだけ、街といっしょに動かす。走る車は、車についていく。終わったら何も残さない */
  const hika = e => { root.cancelAnimationFrame(raf); const t0 = now(), ugo = e[0] === 'kuruma' || e[0] === 'taxi', put = () => { const v = view(); if (!v.ok || now() - t0 > 1500) { li.className = ''; return false; } if (ugo) { let d = 24; for (const c of list(G, e[1] - 40, e[1] + 70, e[2] - 40, e[2] + 10, 1)) { const q = Math.abs(c[1] - e[1]); if (c[0] === e[0] && c[2] === e[2] && q < d) { d = q; e = c; } } } li.style.transform = 'translate(' + ((e[1] - v.x) / v.s).toFixed(1) + 'px,' + (v.H - (e[2] - v.y) / v.s).toFixed(1) + 'px)'; li.style.width = (e[3] / v.s).toFixed(1) + 'px'; li.style.height = (e[4] / v.s).toFixed(1) + 'px'; return true; }, step = () => { if (put()) raf = root.requestAnimationFrame(step); };
    li.className = ''; if (!put()) return; void li.offsetWidth; li.className = 'on'; raf = root.requestAnimationFrame(step); };
  card.onclick = close;
  /* 街の物を押した。人が近くにいるとき、まだ見つけていない場面のある部屋では、人や場面が先。true を返したら、ほかの動きはなし。家の中の物は、家の札もいっしょに出す(追いかけているときは、外れないように説明だけ) */
  /* 近い物から。街の人は、手もとをちょうど押したときだけ。よその街の乗客は選べないので、指の太さ(5)まで */ const kyori = (e, x, y) => Math.hypot(e[1] + e[3] / 2 - x, e[2] - e[4] / 2 - y);
  const tap = (x, y, fol) => { const v = view(); pt = { x, y, t: now() }; close(); if (!v.ok) return false; const hi = busy(x, y), e = hi ? list(G, x - 40, x + 40, y - 40, y + 40, 1).filter(e => { const m = e[7] ? 5 : 1; return HITO.has(e[0]) && x > e[1] - m && x < e[1] + e[3] + m && y > e[2] - e[4] - m && y < e[2] + m; }).sort((a, b) => kyori(a, x, y) - kyori(b, x, y))[0] : at(G, x, y, (X.heya(x, y) ? 14 : 20) * v.s); if (!e || !open(e[0], v.H - (e[2] - v.y) / v.s)) return false; pt.e = e; hika(e); return !hi && (!e[6] || !!fol); };
  /* 場所、場面、行事。下の札と同時に、上に説明を出す。y は、その場所の高さ。いま物を押して説明を出したところなら、そのまま。押した部屋(u)は光らせる */
  const show = (id, y, u) => { const j = pt && now() - pt.t < 80 ? pt : null; if (!id || j && j.e) return; const v = view(); if (!open(id, y == null || !v.ok ? null : v.H - (y + 14 - v.y) / v.s)) return; if (j && u && u.w && u.f) { const Y = (u.f - 1) * FH; if (j.x >= u.x && j.x < u.x + u.w && j.y > Y - 8 && j.y < Y + 36) hika([id, u.x + 1, Y + 27, u.w - 2, 26]); } };
  return { tap, show, place, scene: id => SCENE[id] || '', ev: id => EV[id] || '', close, /* いま、物を押して説明を出したところか */ get ima() { return !!(pt && pt.e && now() - pt.t < 80); } }; }
root.NANI = { NOTES, JA, PLACE, SCENE, EV, UIS, text, place, list, at, make };
})(typeof window !== 'undefined' ? window : globalThis);
