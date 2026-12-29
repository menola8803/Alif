// The Naqshbandi readings, explained simply, with where to read them. The texts themselves are not copied into Alif:
// they open from the Naqshbandi pages (nurmuhammad.com first, as the person asked) inside Alif, or a PDF in the
// browser. No counters here – these are read, not counted.
type T = { sv: string; en: string };
export type Reading = { id: string; title: string; ar: string; what: T; when: T; links: { name: string; url: string }[]; awrad?: boolean;
  // Nasheeds and qaṣīdas sung with it, each on its own page (Arabic, transliteration, English)
  songs?: { ar: string; tr: string; url: string }[];
  // What the list is called: nasheeds (default) or the parts of a book
  list?: 'parts' };

const DALAIL = 'https://www.dalailalkhayrat.com/';

const NASHEED = 'https://mawlid.se/nasheed/';

export const READINGS: Reading[] = [
  { id: 'daily', title: 'Daily Dhikr (Daily Awrad)', ar: 'الأَوْرَاد اليَوْمِيَّة', awrad: true,
    what: { sv: 'Naqshbandi-vägens dagliga wird: shahāda, istighfār, rābiṭa, al-Fātiḥa, ṣalawāt, ash-Sharḥ, al-Ikhlāṣ, ihdāʾ och dhikr av Namnet Allāh. Finns med räknare i Alif (Daily Awrad).', en: 'The daily wird of the Naqshbandi Way: shahāda, istighfār, rābiṭa, al-Fātiḥa, ṣalawāt, ash-Sharḥ, al-Ikhlāṣ, ihdāʾ and dhikr of the Name Allāh. In Alif with counters (Daily Awrad).' },
    when: { sv: 'Varje dag, helst efter ʿIshāʾ eller före Fajr.', en: 'Every day, preferably after ʿIshāʾ or before Fajr.' },
    links: [{ name: 'nurmuhammad.com – The Daily Awrad', url: 'https://nurmuhammad.com/?p=3343' }] },
  { id: 'dalail', title: 'Dalāʾil al-Khayrāt', ar: 'دَلَائِلُ الخَيْرَات',
    what: { sv: 'Imām al-Jazūlīs (d. 870 AH) samling av ṣalawāt över Profeten ﷺ – en av de mest lästa i världen. Den är delad i delar för veckans dagar.', en: 'Imām al-Jazūlī’s (d. 870 AH) collection of ṣalawāt upon the Prophet ﷺ – one of the most read in the world. It is divided into parts for the days of the week.' },
    when: { sv: 'En del (ḥizb) om dagen – en del av Naqshbandi-vägens dagliga övningar. Om man inte hinner: ṣalawāt 100 gånger i stället.', en: 'One part (ḥizb) a day – part of the daily practice of the Naqshbandi Way. If there is no time: ṣalawāt 100 times instead.' },
    links: [{ name: 'dalailalkhayrat.com', url: DALAIL },
      { name: 'nurmuhammad.com – Dalailul Khairat (PDF)', url: 'https://nurmuhammad.com/wp-content/uploads/DALAILUKhairat-Transliteration_English.pdf' },
      { name: 'Sufi Hub – A Guide to Dalailul Khayrat', url: 'https://sufihub.com/a-guide-to-dalailul-khayrat/' }],
    // Each part on its own page at dalailalkhayrat.com: Arabic, transliteration and English, with audio
    list: 'parts',
    songs: ([
      ['دُعَاءُ الافْتِتَاح', 'Duʿāʾ al-Iftitāḥ', 'duas.php?dua=opening'],
      ['دُعَاءُ النِّيَّة', 'Niyya', 'duas.php?dua=intention'],
      ['أَسْمَاءُ اللّٰهِ الحُسْنَى', 'Asmāʾ Allāh al-Ḥusnā', 'names.php?names=Allah'],
      ['أَسْمَاءُ النَّبِيِّ ﷺ', 'Asmāʾ an-Nabī ﷺ', 'names.php?names=RasoolSAW'],
      ['الحِزْبُ الأَوَّل', 'Ḥizb 1', 'parts.php?part=1'],
      ['الحِزْبُ الثَّانِي', 'Ḥizb 2', 'parts.php?part=2'],
      ['الحِزْبُ الثَّالِث', 'Ḥizb 3', 'parts.php?part=3'],
      ['الحِزْبُ الرَّابِع', 'Ḥizb 4', 'parts.php?part=4'],
      ['الحِزْبُ الخَامِس', 'Ḥizb 5', 'parts.php?part=5'],
      ['الحِزْبُ السَّادِس', 'Ḥizb 6', 'parts.php?part=6'],
      ['الحِزْبُ السَّابِع', 'Ḥizb 7', 'parts.php?part=7'],
      ['الحِزْبُ الثَّامِن', 'Ḥizb 8', 'parts.php?part=8'],
      ['دُعَاءُ الخَتْم', 'Duʿāʾ al-Khatm', 'duas.php?dua=completion'],
    ] as const).map(([ar, tr, id]) => ({ ar, tr, url: DALAIL + id })) },
  { id: 'hizb', title: 'Ḥizb al-Aʿẓam', ar: 'الحِزْبُ الأَعْظَم',
    what: { sv: 'Mullā ʿAlī al-Qārīs (d. 1014 AH) samling av duʿā ur Koranen och ḥadīth – ”den största wirden”. Den är delad i sju delar, en för varje veckodag.', en: 'Mullā ʿAlī al-Qārī’s (d. 1014 AH) collection of duʿās from the Qurʾān and ḥadīth – “the supreme wird”. It is divided into seven parts, one for each day of the week.' },
    when: { sv: 'Dagens del. Den ingår i Istanbul-utgåvan av Naqshbandi-wirderna tillsammans med Dalāʾil al-Khayrāt.', en: 'The day’s part. It is in the Istanbul edition of the Naqshbandi litanies together with Dalāʾil al-Khayrāt.' },
    links: [{ name: 'Sufi Hub – Dalailul Khayrat och de fem wirderna', url: 'https://sufihub.com/a-guide-to-dalailul-khayrat/' }] },
  { id: 'mawlid', title: 'Mawlid', ar: 'المَوْلِد النَّبَوِيّ',
    what: { sv: 'Berättelsen om Profetens ﷺ födelse och liv i poesi och prosa, med ṣalawāt och qiyām (man står upp för att hälsa honom ﷺ). Här finns Mawlid al-Ḍiyāʾ al-Lāmiʿ av Ḥabīb ʿUmar bin Ḥafīẓ och 17 nasheeds som sjungs på Mawlid – arabiska, translitteration och engelska på den svenska sidan mawlid.se.', en: 'The story of the Prophet’s ﷺ birth and life in poetry and prose, with ṣalawāt and qiyām (standing to greet him ﷺ). Below are the Mawlid al-Ḍiyāʾ al-Lāmiʿ of Ḥabīb ʿUmar bin Ḥafīẓ and 17 nasheeds sung at the Mawlid – Arabic, transliteration and English on mawlid.se.' },
    when: { sv: 'Särskilt natten till 12 Rabīʿ al-Awwal och i samlingar under hela Rabīʿ al-Awwal – men den kan läsas när som helst.', en: 'Especially the night before 12 Rabīʿ al-Awwal and in gatherings through Rabīʿ al-Awwal – but it can be read at any time.' },
    links: [{ name: 'mawlid.se – Mawlid al-Ḍiyāʾ al-Lāmiʿ', url: 'https://mawlid.se/mawlid/diya-al-lami' },
      { name: 'mawlid.se – Mawlid & Nasheed', url: 'https://mawlid.se/nasheed' },
      { name: 'mawlid.ca (nurmuhammad.com)', url: 'https://mawlid.ca' }, { name: 'Sufi Hub – Guide to Mawlid Nabi', url: 'https://sufihub.com/guide-to-mawlid-nabi/' }],
    songs: ([
      ['أَنْتَ فِينَا', 'Anta Fīnā', 'anta-fina'], ['أَسْمَاءُ اللهِ الْحُسْنَى', 'Asmāʾ al-Ḥusnā (Kirāya)', 'asma-al-husna-kiraya'],
      ['السَّلَامُ عَلَيْكَ', 'As-salāmu ʿalayk (Zayn al-Anbiyāʾ)', 'assalamu-aleyk'], ['البُرْدَة: الفَصْلُ العَاشِر', 'al-Burda, faṣl 10', 'burdah-10'],
      ['بُشْرَى لَنَا', 'Bushrā Lanā', 'bushra-lana'], ['إِنَّ فِي الْجَنَّةِ نَهْرًا مِنْ لَبَنْ', 'Inna fil-Jannati Nahran min Laban', 'inna-fil-jannati'],
      ['مَحْبُوبِي بِالوِصَالْ', 'Maḥbūbī bil-Wiṣāl', 'mahbubi-bil-wisal'], ['مُحَمَّدِيَّة', 'Muḥammadiyya', 'muhammadiya'],
      ['قَدْ كَفَانِي', 'Qad Kafānī', 'qad-kafani'], ['قَمَرٌ', 'Qamarun', 'qamarun'],
      ['سَلَامٌ عَلَىٰ قَبْرٍ', 'Salāmun ʿalā Qabrin', 'salamun-ala-qabrin'], ['صَلَاةُ اللّٰهِ سَلَامُ اللّٰه', 'Ṣalāt al-Badriyya', 'salat-al-badariyyah'],
      ['صَلَوَاتٌ طَيِّبَاتٌ', 'Ṣalawātun Ṭayyibātun', 'salawatun-tayyibatun'], ['صَلَّى اللهُ عَلَى مُحَمَّد', 'Ṣallallāhu ʿalā Muḥammad', 'sallallahu-ala-muhammad'],
      ['طَلَعَ الْبَدْرُ عَلَيْنَا', 'Ṭalaʿa al-Badru ʿAlaynā', 'tala-al-badru'], ['طَالَمَا أَشْكُو غَرَامِي', 'Ṭālamā Ashkū Gharāmī', 'talama-ashku-gharami'],
      ['يَا إِمَامَ الرُّسْلِ', 'Yā Imāma r-Rusli', 'ya-imama-rusli'],
    ] as const).map(([ar, tr, id]) => ({ ar, tr, url: NASHEED + id })) },
  { id: 'burda', title: 'Qaṣīdat al-Burda', ar: 'قَصِيدَةُ البُرْدَة',
    what: { sv: 'Imām al-Būṣīrīs (d. 695 AH) dikt till Profetens ﷺ lov. Han skrev den när han var sjuk och såg i en dröm Profeten ﷺ lägga sin mantel (burda) över honom. Refrängen: ”Mawlāya ṣalli wa sallim dāʾiman abadan …”.', en: 'Imām al-Būṣīrī’s (d. 695 AH) poem in praise of the Prophet ﷺ. He wrote it when he was ill and saw in a dream the Prophet ﷺ lay his mantle (burda) over him. The refrain: “Mawlāya ṣalli wa sallim dāʾiman abadan …”.' },
    when: { sv: 'I samlingar, särskilt på torsdagskvällar och i Rabīʿ al-Awwal.', en: 'In gatherings, especially on Thursday nights and in Rabīʿ al-Awwal.' },
    links: [{ name: 'Qasida al-Burda – arabiska, translitteration, engelska', url: 'https://qasidaburda.com/' }] },
  { id: 'hamziyya', title: 'al-Qaṣīda al-Hamziyya', ar: 'القَصِيدَةُ الهَمْزِيَّة',
    what: { sv: 'Al-Būṣīrīs andra stora dikt om Profeten ﷺ, som nurmuhammad.com rekommenderar i Rabīʿ al-Awwal.', en: 'Al-Būṣīrī’s other great poem on the Prophet ﷺ, which nurmuhammad.com recommends in Rabīʿ al-Awwal.' },
    when: { sv: 'Rabīʿ al-Awwal.', en: 'Rabīʿ al-Awwal.' },
    links: [{ name: 'nurmuhammad.com – Al Qasidatul Hamziya (PDF)', url: 'https://nurmuhammad.com/wp-content/uploads/Al-Qasidatul-Hamziya-20250903-.pdf' }] },
];

export const isPdf = (url: string) => /\.pdf(\?|$)/i.test(url);
