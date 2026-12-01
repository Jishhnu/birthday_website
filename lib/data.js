// Everything you may want to edit lives in this file.
// Photos are files in /public/photos (e.g. 39.webp). The song is /public/song.mp3.

export const NAME = 'Minnu';
export const SIGNATURE = 'Your truly friend, Jishnuuuuu❤️';
export const SONG = '/song.mp3';
export const photo = (n) => `/photos/${n}.webp`;

// ---- Intro reel: photos cut on the beat of the song ("at" = second it appears) ----
const P = 'center 22%';
const T = 'center 30%';
export const SCENES = [
  { at: 0.0, photo: 2, pos: P },
  { at: 0.43, photo: 40, pos: P },
  { at: 0.73, photo: 7, pos: P },
  { at: 1.14, photo: 8, pos: P },
  { at: 1.54, photo: 4, pos: P },
  { at: 1.85, photo: 36, pos: P },
  { at: 2.25, photo: 1, pos: P },
  { at: 2.56, photo: 44, pos: P },
  { at: 2.96, photo: 30, pos: P },
  { at: 3.31, photo: 48, pos: P },
  { at: 3.66, photo: 50, pos: P },
  { at: 4.02, photo: 47, pos: P },
  { at: 4.37, photo: 24, pos: P },
  { at: 4.73, photo: 23, pos: P },
  { at: 5.05, photo: 42, pos: P },
  { at: 5.42, photo: 43, pos: P },
  { at: 5.78, photo: 34, pos: P },
  { at: 6.13, photo: 46, pos: P },
  { at: 6.5, photo: 41, pos: P },
  { at: 6.85, photo: 35, pos: P },
  { at: 7.2, photo: 38, pos: P },
  { at: 7.55, photo: 25, pos: P },
  { at: 7.89, photo: 39, pos: T, cap: 'Happy Birthday', big: true, dim: true },
  { at: 8.59, photo: 27, pos: T, cap: 'Minnu ♥', big: true, dim: true },
  { at: 9.3, photo: 37, pos: T, cap: 'Your surprise begins now ✦', big: true, dim: true },
];

export const HERO_PHOTO = 10;

export const EPISODES = [
  { title: 'The Two of Us', tag: 'Same hearts. Same tune.', story: 'From the very first day, it just clicked. Two people, one rhythm, and a friendship that never needed explaining.', photo: 41 },
  { title: 'My Favourite Person', tag: 'Right where you are', story: 'Wherever you are is where I want to be. You turn any place, any plan, into the best one.', photo: 8 },
  { title: 'Little Moments', tag: 'Ordinary days, extraordinary memories', story: 'The long chats, the silly jokes, the quiet evenings. The small things turned out to be the biggest.', photo: 32 },
  { title: 'Still Choosing You', tag: 'Today. Tomorrow. Again.', story: 'Through every high and every low, I’d choose this friendship again and again.', photo: 35 },
  { title: 'What Comes Next', tag: 'More life to live together', story: 'So many more trips, laughs and memories are waiting. I can’t wait to write them with you.', photo: 46 },
];

export const GALLERY = [
  { photo: 39, ratio: '3 / 4' }, { photo: 37, ratio: '4 / 5' }, { photo: 45, ratio: '4 / 3' },
  { photo: 49, ratio: '3 / 4' }, { photo: 38, ratio: '2 / 3' }, { photo: 34, ratio: '3 / 4' },
  { photo: 25, ratio: '4 / 5' }, { photo: 23, ratio: '3 / 4' }, { photo: 44, ratio: '2 / 3' },
  { photo: 47, ratio: '3 / 4' }, { photo: 17, ratio: '4 / 5' }, { photo: 18, ratio: '2 / 3' },
  { photo: 22, ratio: '3 / 4' }, { photo: 14, ratio: '4 / 5' }, { photo: 13, ratio: '2 / 3' },
  { photo: 16, ratio: '3 / 4' },
];

export const JOURNEY = [
  { photo: 51, pos: 'center 50%', title: 'Chapter 1 · Our first photo', text: 'Masks, a Santa hat and the very beginning of our story.' },
  { photo: 48, title: 'Chapter 2 · College days', text: 'Uniforms, lanyards and the start of something special.' },
  { photo: 32, title: 'Chapter 3 · Everyday magic', text: 'Phone in hand, laughing at absolutely nothing.' },
  { photo: 49, title: 'Chapter 4 · Dressed up', text: 'Festive days, matching smiles.' },
  { photo: 46, title: 'Chapter 5 · Graduation day', text: 'Caps, gowns and a chapter closed together.' },
  { photo: 39, title: 'Chapter 6 · Adventures', text: 'Lighthouses, boats and long rides.' },
  { photo: 27, title: 'Chapter 7 · Today', text: 'And I’d still pick you as my best friend.' },
];

export const BOXES = [
  'You’re the reason my gallery is full of our photos 😄',
  'I tell people about you before they even ask.',
  'You’re always my first thought when something funny happens.',
  'You make hard days feel lighter. Truly.',
  'Plot twist: I’m prouder of you than you know.',
  'If friendship had a leaderboard, you’d be #1 forever.',
];

export const BALLOON_MESSAGES = [
  'You’re one in a million.',
  'Happy Birthday, Minnu!',
  'Thank you for always being there.',
  'Your smile lights up every room.',
  'Best friend, best memories.',
  'May this year be your best yet.',
  'You deserve all the happiness.',
  'Here’s to many more adventures!',
];
export const BALLOON_COLORS = ['#e5254b', '#ffa23a', '#ff7bac', '#4cc9f0', '#f5c26b', '#8ac926', '#b388ff', '#ff6a5c'];

export const SECRET_TITLE = '🎞️ Director’s Cut';
export const SECRET_TEXT =
  'You found the secret! This whole site is my excuse to tell you something simple: you matter to me more than I ever say out loud. Happy Birthday, Minnu. ♥';

// ---- The letter. { t: paragraph } or { q: highlighted line } ----
export const LETTER = [
  {
    "t": "Kollam-21 Thejus-inde online orientation class aayirunnu. Aadhyamaayittaanu njan aa peru kelkkunnathu..."
  },
  {
    "t": "Sir attendance vilichukondirikkukayaanu. Fayas, Hamad... aduthathu njanaayirikkum ennu vichaarichirikkumbol pettennu Sir vilichu..."
  },
  {
    "t": "\"Jinsy!\""
  },
  {
    "t": "Pettennu njan athbhuthappettu. Kaaranam, cheruppam muthale \"J\" enna letter enikku oru special feeling aayirunnu. Bcz \"J\" il thudangunna peru class-il enikku maathrame undaavoo enna oru cheriya ahankaaram kondumaavaam."
  },
  {
    "t": "Njan Hamadinodu paranju, \"Ninte back-il njan aayirikkum\" ennu. Athrayum confidence-ode paranja aa vishwasam orotta viliyil avasaanichu!"
  },
  {
    "t": "Aa peru njan appol thanne note cheythu..."
  },
  {
    "t": "\"Jinsy Suresh\""
  },
  {
    "t": "Oru Christian peru! Aaraa daa nammade class-il oru penkutti? Njan Hamadinodu chodichu."
  },
  {
    "t": "Angane aa peru ente manassil oru cheriya curiosity undaakki."
  },
  {
    "t": "College thurannu... Class thudangi..."
  },
  {
    "t": "Parichayappedalum samsaarangalum aarambhichu. Oru paavam paavaadakkaariye kandappol njan peru chodichu. Aadhyam kandappol kurachu jaada aayirikkum ennaanu njan vichaarichathu."
  },
  {
    "t": "Aval peru paranju..."
  },
  {
    "t": "\"Jinsy.\""
  },
  {
    "t": "Njan: \"Jinsy oo... Appo thaan aano ee Jinsy?\""
  },
  {
    "t": "Aval: \"Athentha?\""
  },
  {
    "t": "Njan: \"Onnulla... Ee peru njan kure naalaayi nokkikond nadakkukayaayirunnu. Enteyum Hamadinteyum idayil ulla aa aale aara ennu ariyaan vendi!\""
  },
  {
    "t": "Angane thudangi aa perumaayulla ente bandham..."
  },
  {
    "t": "Aadhyamokke avale kaliyaaakkithudangi. Pinne pinne pathukke avalumaayi aduthu. Nannayi samsaarikkaan thudangi. Ariyaathe thanne aval pathukke ente comfort zone aayi maarukayaayirunnu."
  },
  {
    "t": "Exam-inte thalenaal vare njangal kathakal paranjirunnu. Examinu vendiyulla kallatharangal parasparam kaimaarukayum cheythu!"
  },
  {
    "t": "Pinne aval verum \"Jinsy\" allayirunnu...\nPathukke aval \"Mema\" aayi, \"Vaval 🦇\" aayi..."
  },
  {
    "t": "Angane aval ente jeevithathil ninnum orikkalum ozhichukalayaan pattatha oru bhaagamaayi maari."
  },
  {
    "t": "Ennik vallippe Comedy parayaanum, ente sankadangal parayaanum, ente Santhoshangal parayaanum, ente girls vishayangal parayaanum, vendivannaal mattullavarude 2nd kuttam parayaanum, ennik 2nd pottikkaanum, pinne ente ella kallatharangalkkum koottunilkaanum aval undayirunnu. (\"Aval enne cheetha parayum... But njan kelkkilla! 😂\")"
  },
  {
    "t": "Angane kollangal kadannupoyi..."
  },
  {
    "t": "1st year 2nd year aayi... Avide ninnu 3rd year aayi... Athum kazhinju final year aayi..."
  },
  {
    "t": "Ee yaathrayil eppozho aval enikku verum oru best friend ennathilum appuramaayi maari. Ente santhoshangalilum sankadangalilum koode ninna, enne manassilaakkiya, ente ellaa kallatharangalkkum saakshiyaaya oraal."
  },
  {
    "t": "Appozhekkum aval ente ellaam ellaam aayi theernnirunnu..."
  },
  {
    "t": "Oru best friend-ne kitti ennu parayunnathilum appuram, enikku ente oru lokam thanne kittiyathupole aayirunnu."
  },
  {
    "t": "Aval ente oru ellaam... ellaam aayi! 💗"
  },
  {
    "q": "She's not my girlfriend, but she's someone I'll always cherish. A beautiful soul with whom I share a bond that needs no relationship label - Just Pure Friendship and Unconditional Love❤️❤️."
  },
  {
    "t": "Jeevithayaathrayil aval ennum ente koode venam ennu enikku thonni... Angane njan avaleyum ente jeevithayaathrayil koodecherthuu."
  },
  {
    "t": "Aval santhoshikkunna kaaryangalokke cheythum, veruppichum, kaliyaakkiyum, thallukoodiyum, surprise cheythum... Avale maximum happy aakkanam ennu aagrahichu njan ellaam cheythu."
  },
  {
    "t": "Ellaam nannaayi poyi..."
  },
  {
    "t": "Pakshe, aa yaathrayil evideyo vechu enikku avalude friendship nashtappedunnathaayi thonni. Appozhaanu njan kurachu possessive aayathu."
  },
  {
    "t": "But, enikku aa bond ennum nilanilkanam enna aagraham kond maathramaayirunnu athokke. Enikku ariyaam, annu muthal thanne nammal thammil oru gap thudangiyirunnu ennu."
  },
  {
    "t": "Aa gap varaathirikkan njan orupaadu sramichu. Chilappol ente sramangal thettippoyittundaavaam... Njan uddeshichath pole ellaam nadannittundaavilla."
  },
  {
    "t": "Life-il nee ennum ente koode oru nalla friend aayum, oru nalla mentor aayum undaavanam ennaanu njan aagrahichathu. Athinu vendi njan enthokkeyo cheythu... Pakshe enthaanu sambhavichathennu enikku polum ariyilla."
  },
  {
    "q": "You will always have a special place in my heart. ❤️"
  },
  {
    "t": "Nee ennum nannaayi irikkanam ennum, santhoshathode jeevikkanam ennum aagrahichathukondaanu njan orupaadu thavana ninne cheetha paranjittullathu🥺"
  },
  {
    "t": "Ente friend orikkalum aarudeyum munnil thala kunichu nilkkunnathu enikku ishtamalla.. Angane orikkalum sambhavikkaruth ennaanu njan eppozhum aagrahichittullathum... Athinu vendi oro kaaryangal cheythum paranjum poyittundu.. ente vaakkukalo pravarthikalo ninne vedhanippichittundenkil.. I'm Sorry..."
  },
  {
    "t": "Njan kaaranam nee orikkalum vishamikkunnathu enikku ishtamalla. Ninte mukhathe aa Chiri ennum angane thanne undaavanam ennaanu ente aagraham. That's why..."
  },
  {
    "q": "I'm trying to be a normal friend again. I know it's going to take some time, and honestly, enikku kurachu kooduthal time vendi varum... But I'm trying, and I'll keep trying. ❤️"
  },
  {
    "t": "Enikku ariyaam, njan idaykkidaykku oro kaaryangal parayunnathu ninakku ishtamulla kaaryamalla ennu. But ninakku ariyaallo, njan ninte munnil oru thuranna pusthakam pole nilkaan aane ishram..."
  },
  {
    "q": "There are No Secrets and anything that I keep from you without telling you. I always want to share everything with you...."
  },
  {
    "t": "Ninte aduthu njan... njan aayi irikkaan aanu enikku ennum ishtam❤️"
  },
  {
    "t": "Enikku enthu santhosham thonniyaalum, sankadam thonniyaalum, deshyam vannalum, possessiveness thonniyaalum athokke ninnodu paranjillenkil enikku entho incomplete aayathupoleyaanu."
  },
  {
    "t": "Enikku nee ennum happy aayi irikkunnathu kaananam ennaanu ente aagraham. Athinuvendithanneyaanu njanum try cheythukonderunnathum."
  },
  {
    "t": "Njan ninne arinjo ariyaatheyo vedhanippichittundenkil..."
  },
  {
    "q": "I'm extremely sorry, Minnuoo...🥹🤍"
  },
  {
    "t": "Nee ennum enikku special aanu. Athu ente life-il aarenkilum vannalum maarilla. Ninte life-il aarenkilum vannalum nammal thammilulla aa Friendshipinodulla ente Ishtathinum, Respectinum oru kuravum varilla."
  },
  {
    "t": "Because I like you, your friendship, your trust, your love, your values and, most importantly, your KINDNESS."
  },
  {
    "t": "Ee love ennu njan parayunnathu \"Premam\" alla. Enikku ninnodu ennum snehavum ishtavum maathrame ullu. Athinappuram mattoru arthavum illa."
  },
  {
    "t": "Ninakku enthu situation vannaalum, enthu prashnangal undaayaalum, oru kaaryam orkkuka..."
  },
  {
    "q": "I'll always there for you. Ennum, Eppozhum, Evideyaanelum💯"
  },
  {
    "t": "And always remember ",
    "bold": "Keep Dreaming and Keep Learning how to Fly",
    "after": " like an 🦋"
  },
  {
    "q": "I wanna be forever behind your endless smile, until my very last breath❤️🫂"
  },
  {
    "t": "Ninte oru phone call-inte dhoorath njan ennum undaavum... No matter what, whenever you need me💗",
    "semibold": true
  },
  {
    "t": "You're my true gem. Your Kindness is something I genuinely admire, and I never want to Lose this Beautiful Friendship."
  },
  { "q": "Thank you for being the one! 💗" },
  { "t": "Thank you for standing by me during my bad times. Thank you for teaching me emotional maturity." },
  { "t": "Thank you so, so much for all the kindness, love, and support😭❤️ I'm truly overwhelmed!" },
  { "q": "And finally, Happieee Birthday, my dear Kuttaahhh! 💗🎂🥳" }
]
