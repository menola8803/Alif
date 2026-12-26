// Naqshbandi practices for each Hijri month, summarised in our own words (sources per month, see `sources`).
//  - Rajab: naqshbandi.org "Rajab" (the adab from Shaykh Muhammad Hisham Kabbani's guidebook, the duʿā of the Saint of
//    Rajab) and Sufi Hub "Guide to Rajab".
//  - The other months: Sufi Hub's month guides (Shaykh Muhammad ʿĀdil's teaching) and naqshbandi.org.
//  - Rabīʿ al-Ākhir and the two Jumādās have no practices of their own: the page says so (Daily Awrad as usual).
// Dates are worked out from the app's Hijri calendar (Umm al-Qurā, with the person's ±1 day).
import { fromHijri, toHijri } from './hijri';

type T = { sv: string; en: string };
export type Practice = {
  id: string; ar?: string; tr: string; title: T; count: number; note?: T; src: 'naqshbandi' | 'sufihub';
  /** For a dhikr that changes with the ten-day period: its words for days 1–10, 11–20 and 21–30. */
  byPeriod?: { ar: string; tr: string }[];
  url?: string;                         // a page with the full text (opened inside Alif)
  surah?: number;                       // a sūra to open (Yā Sīn, al-Ikhlāṣ …)
  from?: number;                        // only from this day of the month
};
/** A special day: `at` is the day of the month (0 = the last day before the month); `to` makes it a span;
 *  `weekday` picks the first/last such weekday of the month instead; `night` = the night begins the evening before
 *  the day ('before') or the evening of the day ('of'). */
export type SpecialDay = { id: string; at: number; to?: number; weekday?: { dow: number; which: 'first' | 'last' }; night?: 'before' | 'of'; surah?: number; title: T; note: T };
export type MonthPractice = {
  m: number;
  intro?: T;
  dua?: { ar: string; tr: string; meaning: T; note: T };
  daily: Practice[];
  days: SpecialDay[];
  fasting?: T;
  prayer?: T;
  sources: { name: string; url: string }[];
};

export const RAJAB_SAINT_URL = 'https://naqshbandi.org/rajab/';
export const SUFIHUB_RAJAB_URL = 'https://sufihub.com/guide-to-rajab-the-month-of-allah/';

const RAJAB: MonthPractice = {
  m: 7,
  dua: {
    ar: 'اللَّهُمَّ بَارِكْ لَنَا فِي رَجَبٍ وَشَعْبَانَ وَبَلِّغْنَا رَمَضَانَ',
    tr: 'Allāhumma bārik lanā fī Rajabin wa Shaʿbān, wa ballighnā Ramaḍān',
    meaning: { sv: 'O Allah, välsigna oss i Rajab och Shaʿbān och låt oss nå Ramaḍān.', en: 'O Allah, bless us in Rajab and Shaʿbān, and let us reach Ramaḍān.' },
    note: { sv: 'Profeten ﷺ sade den när Rajab kom (Musnad Aḥmad; kedjan anses svag, men duʿān läses allmänt).', en: 'The Prophet ﷺ said it when Rajab came (Musnad Aḥmad; the chain is considered weak, but the duʿā is widely read).' },
  },
  daily: [
    { id: 'halim', ar: 'يَا حَلِيمُ', tr: 'Yā Ḥalīm', count: 100, src: 'naqshbandi',
      title: { sv: 'Yā Ḥalīm – O Du Milde', en: 'Yā Ḥalīm – O Forbearing One' },
      note: { sv: 'För att ta bort vrede.', en: 'For removing anger.' } },
    { id: 'hafiz', ar: 'يَا حَفِيظُ', tr: 'Yā Ḥafīẓ', count: 100, src: 'naqshbandi',
      title: { sv: 'Yā Ḥafīẓ – O Du som bevarar', en: 'Yā Ḥafīẓ – O Guardian' },
      note: { sv: 'För att ta bort prövningar.', en: 'For removing affliction.' } },
    { id: 'salawat', ar: 'اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ وَسَلِّمْ', tr: 'Allāhumma ṣalli ʿalā sayyidinā Muḥammadin wa ʿalā āli sayyidinā Muḥammadin wa sallim', count: 100, src: 'naqshbandi',
      title: { sv: 'Ṣalawāt', en: 'Ṣalawāt' },
      note: { sv: 'Som om du stod i Rawḍa framför Profeten ﷺ.', en: 'As if standing in the Rawḍa before the Prophet ﷺ.' } },
    { id: 'istighfar', ar: 'أَسْتَغْفِرُ ٱللَّٰهَ', tr: 'Astaghfiru llāh', count: 70, src: 'naqshbandi',
      title: { sv: 'Istighfār', en: 'Istighfār' } },
    { id: 'saint', tr: 'Duʿā of the Saint of Rajab', count: 3, src: 'naqshbandi', url: RAJAB_SAINT_URL,
      title: { sv: 'Rajab-helgonets duʿā', en: 'Duʿā of the Saint of Rajab' },
      note: { sv: 'Tre gånger om dagen. Texten finns på naqshbandi.org – tryck Öppna duʿān.', en: 'Three times a day. The text is on naqshbandi.org – tap Open the duʿā.' } },
    { id: 'tasbih', tr: '', count: 100, src: 'sufihub',
      title: { sv: 'Dagens tasbīḥ', en: 'Today’s tasbīḥ' },
      note: { sv: 'Byts var tionde dag: 1–10, 11–20 och 21–30 Rajab.', en: 'Changes every ten days: 1–10, 11–20 and 21–30 Rajab.' },
      byPeriod: [
        { ar: 'سُبْحَانَ ٱللَّٰهِ ٱلْحَيِّ ٱلْقَيُّومِ', tr: 'Subḥāna llāhi l-Ḥayyi l-Qayyūm' },
        { ar: 'سُبْحَانَ ٱللَّٰهِ ٱلْأَحَدِ ٱلصَّمَدِ', tr: 'Subḥāna llāhi l-Aḥadi ṣ-Ṣamad' },
        { ar: 'سُبْحَانَ ٱللَّٰهِ ٱلرَّؤُوفِ', tr: 'Subḥāna llāhi r-Raʾūf' },
      ] },
    { id: 'latif', ar: 'يَا لَطِيفُ', tr: 'Yā Laṭīf', count: 100, src: 'sufihub',
      title: { sv: 'Yā Laṭīf – O Du Fine', en: 'Yā Laṭīf – O Subtle One' },
      note: { sv: '100 till 500 gånger.', en: '100 to 500 times.' } },
  ],
  days: [
    { id: 'start', at: 1, night: 'before', title: { sv: 'Rajab börjar', en: 'Rajab begins' },
      note: { sv: 'Kvällen före: fasta om du kan, ghusl, två rakʿa och Rajab-helgonets duʿā efter ʿishāʾ.', en: 'The evening before: fast if you can, ghusl, two rakʿas and the Saint of Rajab’s duʿā after ʿishāʾ.' } },
    { id: 'raghaib', at: 1, weekday: { dow: 4, which: 'first' }, night: 'of', title: { sv: 'Laylat al-Raghāʾib', en: 'Laylat al-Raghāʾib' },
      note: { sv: 'Natten mellan månadens första torsdag och fredag – önskningarnas natt.', en: 'The night between the month’s first Thursday and Friday – the night of wishes.' } },
    { id: 'urs', at: 8, title: { sv: 'ʿUrs Mawlānā Shaykh Nāẓim', en: 'ʿUrs of Mawlānā Shaykh Nāẓim' },
      note: { sv: '8 Rajab.', en: '8 Rajab.' } },
    { id: 'white', at: 13, to: 15, title: { sv: 'De vita dagarna', en: 'The White Days' },
      note: { sv: '13–15 Rajab – fastedagar.', en: '13–15 Rajab – days of fasting.' } },
    { id: 'miraj', at: 27, night: 'before', title: { sv: 'al-Isrāʾ wa-l-Miʿrāj', en: 'al-Isrāʾ wa-l-Miʿrāj' },
      note: { sv: 'Natten till 27 Rajab – nattresan och himmelsfärden. Fasta på dagen.', en: 'The night before 27 Rajab – the Night Journey and Ascension. Fast during the day.' } },
  ],
  fasting: {
    sv: 'Måndagar och torsdagar, minst en dag i varje tiodagarsperiod, de vita dagarna 13–15 och den 27:e. Fasta inte hela månaden.',
    en: 'Mondays and Thursdays, at least one day in each ten-day period, the White Days 13–15 and the 27th. Do not fast the whole month.',
  },
  prayer: {
    sv: 'Ṣalāt Rajab: 30 rakʿa under månaden – de första tio kvällen före 1 Rajab, resten fram till månadens slut.',
    en: 'Ṣalāt Rajab: 30 rakʿas during the month – the first ten on the evening before 1 Rajab, the rest by the end of the month.',
  },
  sources: [
    { name: 'naqshbandi.org – Rajab', url: RAJAB_SAINT_URL },
    { name: 'Sufi Hub – Guide to Rajab', url: SUFIHUB_RAJAB_URL },
  ],
};


const SRC = {
  muharram: { name: 'Sufi Hub – Guide to Muharram', url: 'https://sufihub.com/guide-to-muharram' },
  safar: { name: 'Sufi Hub – Guide to Safar al-Khayr', url: 'https://sufihub.com/guide-to-safar-al-khayr/' },
  rabi: { name: 'Sufi Hub – Guide to Rabiʽ al-Awwal', url: 'https://sufihub.com/guide-to-rabi-al-awwal-2/' },
  shaban: { name: 'Sufi Hub – Guide to Shaʿban', url: 'https://sufihub.com/guide-to-shaban-muazzam-the-month-of-the-prophet/' },
  baraah: { name: 'Sufi Hub – Laylatul Baraʾah', url: 'https://sufihub.com/guide-to-the-night-of-laylatul-baraah-nisfu-shaban-the-heavenly-new-year/' },
  shabanOrg: { name: 'naqshbandi.org – Shaʿban', url: 'https://naqshbandi.org/shaban/' },
  ramadan: { name: 'Sufi Hub – Guide to Ramadan', url: 'https://sufihub.com/guide-to-ramadan-the-sultan-of-months-shawwal/' },
  shawwal: { name: 'Sufi Hub – Guide to Shawwal', url: 'https://sufihub.com/guide-to-shawwal/' },
  qadah: { name: 'Sufi Hub – Partial Seclusion of Dhul-Qaʿdah', url: 'https://sufihub.com/partial-seclusion-of-dhul-qadah/' },
  hijjah: { name: 'Sufi Hub – Guide to Dhul Hijjah', url: 'https://sufihub.com/guide-to-the-month-of-hajj-dhul-hijjah-the-day-of-arafah/' },
  hijjahOrg: { name: 'naqshbandi.org – Dhul-Hijjah', url: 'https://naqshbandi.org/dhul-hijjah/' },
};
const ISTIGHFAR: Practice = { id: 'istighfar', ar: 'أَسْتَغْفِرُ ٱللَّٰهَ', tr: 'Astaghfiru llāh', count: 70, src: 'sufihub',
  title: { sv: 'Istighfār', en: 'Istighfār' }, note: { sv: '70 till 700 gånger.', en: '70 to 700 times.' } };
const IKHLAS: Practice = { id: 'ikhlas', tr: 'Sūrat al-Ikhlāṣ', count: 100, src: 'sufihub', surah: 112,
  title: { sv: 'Sūrat al-Ikhlāṣ', en: 'Sūrat al-Ikhlāṣ' }, note: { sv: '100 till 1 000 gånger.', en: '100 to 1,000 times.' } };

const MUHARRAM: MonthPractice = {
  m: 1,
  intro: { sv: 'Den första månaden och en av de fyra heliga – och viktig i Naqshbandi-vägen: Shāh Bahāʾuddīn Naqshband föddes den 14 Muḥarram.', en: 'The first month and one of the four sacred ones – and important in the Naqshbandi Way: Shāh Bahāʾuddīn Naqshband was born on 14 Muḥarram.' },
  daily: [],
  days: [
    { id: 'eve', at: 0, title: { sv: 'Årets sista dag', en: 'The last day of the year' },
      note: { sv: 'Fasta. Duʿā för årets slut tre gånger efter ʿAṣr, sedan al-Fātiḥa. Efter Maghrib duʿā för årets början tre gånger, sedan al-Fātiḥa, och duʿā när nymånen syns.', en: 'Fast. The End of Year duʿā three times after ʿAṣr, then al-Fātiḥa. After Maghrib the Beginning of Year duʿā three times, then al-Fātiḥa, and the new-moon duʿā.' } },
    { id: 'first', at: 1, title: { sv: '1 Muḥarram – nyår', en: '1 Muḥarram – New Year' }, note: { sv: 'Fasta (sunna).', en: 'Fast (sunna).' } },
    { id: 'tasua', at: 9, title: { sv: 'Kvällen före ʿĀshūrāʾ', en: 'The eve of ʿĀshūrāʾ' },
      note: { sv: 'Efter ʿAṣr, ungefär en timme före Maghrib: läs Karbalāʾ-martyrernas namn. Nattvaka.', en: 'After ʿAṣr, about an hour before Maghrib: read the names of the martyrs of Karbalāʾ. Night vigil.' } },
    { id: 'ashura', at: 10, title: { sv: 'ʿĀshūrāʾ', en: 'ʿĀshūrāʾ' }, note: { sv: 'Fasta – den viktigaste fastedagen bland de tio första.', en: 'Fast – the most important fast of the first ten days.' } },
    { id: 'naqshband', at: 14, night: 'before', title: { sv: 'Shāh Naqshbands födelsedag', en: 'Birthday of Shāh Naqshband' },
      note: { sv: 'Natten till den 14:e: Khatm al-Khwājagān, dhikr, Mawlid och läsning ur Profetens ﷺ liv; be om en del av nattens baraka. På dagen qurbān om möjligt, köttet till de behövande.', en: 'The night before the 14th: Khatm al-Khwājagān, dhikr, Mawlid and reading from the Prophet’s ﷺ life; ask for a share of the night’s baraka. During the day qurbān if possible, the meat to those in need.' } },
  ],
  fasting: { sv: 'Den 1:a, ʿĀshūrāʾ (den 10:e) och gärna fler av de tio första dagarna.', en: 'The 1st, ʿĀshūrāʾ (the 10th) and if you can more of the first ten days.' },
  sources: [SRC.muharram],
};

const SAFAR: MonthPractice = {
  m: 2,
  intro: { sv: 'Ṣafar al-Khayr räknas som en tung månad: håll fast vid skyddet – sadaqa och mer istighfār.', en: 'Ṣafar al-Khayr is counted a heavy month: hold to protection – sadaqa and more istighfār.' },
  daily: [
    { id: 'shahada', ar: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا ٱللَّٰهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ ٱللَّٰهِ', tr: 'Ashhadu an lā ilāha illā llāh, wa ashhadu anna Muḥammadan rasūlu llāh', count: 3, src: 'sufihub',
      title: { sv: 'Shahāda', en: 'Shahāda' } },
    { id: 'istighfar', ar: 'أَسْتَغْفِرُ ٱللَّٰهَ', tr: 'Astaghfiru llāh', count: 300, src: 'sufihub', title: { sv: 'Istighfār', en: 'Istighfār' } },
    { id: 'fil', tr: 'Sūrat al-Fīl', count: 7, src: 'sufihub', surah: 105, title: { sv: 'Sūrat al-Fīl', en: 'Sūrat al-Fīl' },
      note: { sv: 'Blås sedan över dig själv och familjen.', en: 'Then blow over yourself and your family.' } },
    { id: 'kursi', tr: 'Āyat al-Kursī', count: 7, src: 'sufihub', title: { sv: 'Āyat al-Kursī (2:255)', en: 'Āyat al-Kursī (2:255)' },
      note: { sv: 'Blås sedan över dig själv och familjen.', en: 'Then blow over yourself and your family.' } },
    { id: 'sadaqa', tr: '', count: 1, src: 'sufihub', title: { sv: 'Sadaqa', en: 'Sadaqa' },
      note: { sv: 'Varje dag, valfri summa, med avsikten att svårigheter lyfts.', en: 'Every day, any amount, with the intention that hardship is lifted.' } },
    { id: 'wiqaya', tr: '', count: 1, src: 'sufihub', title: { sv: 'Ḥizb al-Wiqāya', en: 'Ḥizb al-Wiqāya' },
      note: { sv: 'Ibn ʿArabīs skyddsbön – särskilt i Ṣafar.', en: 'Ibn ʿArabī’s litany of protection – especially in Ṣafar.' } },
  ],
  days: [
    { id: 'white', at: 13, to: 15, title: { sv: 'De vita dagarna', en: 'The White Days' }, note: { sv: 'Fasta (sunna).', en: 'Fast (sunna).' } },
    { id: 'lastwed', at: 1, weekday: { dow: 3, which: 'last' }, title: { sv: 'Sista onsdagen i Ṣafar', en: 'The last Wednesday of Ṣafar' },
      note: { sv: 'Efter soluppgången 2 rakʿa Ṣalāt al-Ḥifẓ, sedan dagens wazīfa och ihdāʾ. Mellan Ẓuhr och ʿAṣr 4 rakʿa Ṣalāt Ṣafar. Sadaqa innan du går ut, och stanna hemma om du kan.', en: 'After sunrise 2 rakʿas Ṣalāt al-Ḥifẓ, then the day’s wazīfa and ihdāʾ. Between Ẓuhr and ʿAṣr 4 rakʿas Ṣalāt Ṣafar. Sadaqa before you go out, and stay home if you can.' } },
  ],
  fasting: { sv: 'De vita dagarna 13–15.', en: 'The White Days 13–15.' },
  prayer: { sv: 'Varje natt 2 rakʿa ḥāja-bön.', en: 'Every night 2 rakʿas of the ḥāja prayer.' },
  sources: [SRC.safar],
};

const RABI1: MonthPractice = {
  m: 3,
  intro: { sv: 'Vårens månad – Profetens ﷺ födelsemånad. Mycket ṣalawāt hela månaden.', en: 'The month of spring – the month of the Prophet’s ﷺ birth. Much ṣalawāt all month.' },
  daily: [
    ISTIGHFAR, IKHLAS,
    { id: 'tahlil', ar: 'لَا إِلَٰهَ إِلَّا ٱللَّٰهُ', tr: 'Lā ilāha illā llāh', count: 100, src: 'sufihub', title: { sv: 'Tahlīl', en: 'Tahlīl' },
      note: { sv: '100 till 1 000 gånger.', en: '100 to 1,000 times.' } },
    { id: 'salawat', ar: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ وَسَلِّمْ', tr: 'Allāhumma ṣalli ʿalā Muḥammadin wa ʿalā āli Muḥammadin wa sallim', count: 100, src: 'sufihub',
      title: { sv: 'Ṣalawāt', en: 'Ṣalawāt' }, note: { sv: '100 till 1 000 gånger.', en: '100 to 1,000 times.' } },
    { id: 'anam', tr: 'Sūrat al-Anʿām', count: 1, src: 'sufihub', surah: 6, title: { sv: 'Sūrat al-Anʿām', en: 'Sūrat al-Anʿām' } },
  ],
  days: [
    { id: 'mawlid', at: 12, night: 'before', title: { sv: 'Mawlid an-Nabī ﷺ', en: 'Mawlid an-Nabī ﷺ' },
      note: { sv: 'Natten till den 12:e, efter Maghrib: Mawlid tillsammans, sīra och riklig ṣalawāt. Ghusl före.', en: 'The night before the 12th, after Maghrib: Mawlid together, sīra and abundant ṣalawāt. Ghusl before.' } },
    { id: 'farewell', at: 15, to: 30, title: { sv: 'Avskedet', en: 'The farewell' },
      note: { sv: 'Från den 15:e till månadens slut läses avskedet från Rabīʿ al-Awwal.', en: 'From the 15th to the end of the month the farewell to Rabīʿ al-Awwal is read.' } },
  ],
  sources: [SRC.rabi],
};

const SHABAN: MonthPractice = {
  m: 8,
  intro: { sv: 'Profetens ﷺ månad – förberedelse inför Ramaḍān.', en: 'The month of the Prophet ﷺ – preparing for Ramaḍān.' },
  daily: [ISTIGHFAR, IKHLAS],
  days: [
    { id: 'first', at: 1, title: { sv: '1 Shaʿbān', en: '1 Shaʿbān' }, note: { sv: 'Fasta (sunna).', en: 'Fast (sunna).' } },
    { id: 'baraah', at: 15, night: 'before', surah: 36, title: { sv: 'Laylat al-Barāʾa (Nisf Shaʿbān)', en: 'Laylat al-Barāʾa (Nisf Shaʿbān)' },
      note: { sv: 'Mellan Maghrib och ʿIshāʾ: Sūrat Yā Sīn tre gånger, med en duʿā efter varje gång. Under natten 4 rakʿa Tasbīḥ-bön och duʿā.', en: 'Between Maghrib and ʿIshāʾ: Sūrat Yā Sīn three times, with a duʿā after each. During the night 4 rakʿas of the Tasbīḥ prayer and duʿā.' } },
    { id: 'fifteen', at: 15, title: { sv: '15 Shaʿbān', en: '15 Shaʿbān' }, note: { sv: 'Fasta (frivillig).', en: 'Fast (voluntary).' } },
  ],
  fasting: { sv: 'Måndagar och torsdagar, som i Rajab, och den 15:e.', en: 'Mondays and Thursdays, as in Rajab, and the 15th.' },
  sources: [SRC.shaban, SRC.baraah, SRC.shabanOrg],
};

const RAMADAN: MonthPractice = {
  m: 9,
  intro: { sv: 'Ummans månad: varje sunna räknas som fard. Fasta hela månaden.', en: 'The month of the Umma: every sunna counts as a fard. Fast the whole month.' },
  daily: [
    { id: 'juz', tr: '', count: 1, src: 'sufihub', title: { sv: '1 juzʾ av Koranen', en: '1 juzʾ of the Qurʾān' },
      note: { sv: 'Varje dag – hela Koranen under månaden.', en: 'Every day – the whole Qurʾān during the month.' } },
    { id: 'dalail', tr: '', count: 1, src: 'sufihub', title: { sv: '1 ḥizb av Dalāʾil al-Khayrāt', en: '1 ḥizb of Dalāʾil al-Khayrāt' } },
    { id: 'tarawih', tr: '', count: 1, src: 'sufihub', title: { sv: 'Tarāwīḥ och witr', en: 'Tarāwīḥ and witr' },
      note: { sv: '20 rakʿa tarāwīḥ och 3 rakʿa witr varje natt.', en: '20 rakʿas of tarāwīḥ and 3 rakʿas of witr every night.' } },
    { id: 'tendhikr', tr: '', count: 100, src: 'sufihub', title: { sv: 'Dagens dhikr', en: 'Today’s dhikr' },
      note: { sv: 'Rikligt – byts var tionde dag: barmhärtighet, förlåtelse, räddning.', en: 'Abundantly – changes every ten days: mercy, forgiveness, salvation.' },
      byPeriod: [
        { ar: 'اللَّهُمَّ ارْحَمْنَا يَا أَرْحَمَ الرَّاحِمِينَ', tr: 'Allāhumma rḥamnā yā Arḥama r-Rāḥimīn' },
        { ar: 'أَسْتَغْفِرُ ٱللَّٰهَ رَبِّي مِنْ كُلِّ ذَنْبٍ وَأَتُوبُ إِلَيْهِ', tr: 'Astaghfiru llāha Rabbī min kulli dhanbin wa atūbu ilayh' },
        { ar: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي', tr: 'Allāhumma innaka ʿafuwwun tuḥibbu l-ʿafwa faʿfu ʿannī' },
      ] },
    { id: 'qadr', tr: 'Sūrat al-Qadr', count: 7, src: 'sufihub', surah: 97, from: 19, title: { sv: 'Sūrat al-Qadr', en: 'Sūrat al-Qadr' },
      note: { sv: '7 gånger varje natt från den 19:e.', en: '7 times every night from the 19th.' } },
  ],
  days: [
    { id: 'eve', at: 1, night: 'before', title: { sv: 'Kvällen före Ramaḍān', en: 'The eve of Ramaḍān' },
      note: { sv: 'Ghusl och 2 rakʿa efter ʿAṣr. Vid Maghrib duʿā för nymånen och avsikt att fasta hela månaden. Från ʿIshāʾ den första tarāwīḥ; därefter Sūrat al-Fatḥ tre gånger.', en: 'Ghusl and 2 rakʿas after ʿAṣr. At Maghrib the new-moon duʿā and the intention to fast the whole month. From ʿIshāʾ the first tarāwīḥ; then Sūrat al-Fatḥ three times.' } },
    { id: 'fitra', at: 15, title: { sv: 'Mitten av Ramaḍān', en: 'The middle of Ramaḍān' }, note: { sv: 'Ge fiṭra omkring den 15:e. Witr delas i 2 + 1.', en: 'Give the fiṭra around the 15th. Witr is split 2 + 1.' } },
    { id: 'badr', at: 17, title: { sv: 'Nuzūl al-Qurʾān och Badr', en: 'Nuzūl al-Qurʾān and Badr' }, note: { sv: 'Läs namnen på de 313 vid Badr.', en: 'Read the names of the 313 of Badr.' } },
    { id: 'qadr27', at: 27, night: 'before', title: { sv: 'Laylat al-Qadr', en: 'Laylat al-Qadr' }, note: { sv: 'Natten till den 27:e: vaka med duʿā och gudstjänst. Sök den varje natt, särskilt de sista tio.', en: 'The night before the 27th: vigil with duʿā and worship. Seek it every night, especially the last ten.' } },
    { id: 'jaiza', at: 30, night: 'before', title: { sv: 'Laylat al-Jāʾiza', en: 'Laylat al-Jāʾiza' }, note: { sv: 'Belöningens natt före ʿĪd.', en: 'The night of reward before ʿĪd.' } },
  ],
  fasting: { sv: 'Hela månaden.', en: 'The whole month.' },
  prayer: { sv: 'Tahajjud före Fajr och minst 2 rakʿa shukr varje natt. Iʿtikāf de sista tio nätterna om du kan.', en: 'Tahajjud before Fajr and at least 2 rakʿas of shukr every night. Iʿtikāf in the last ten nights if you can.' },
  sources: [SRC.ramadan],
};

const SHAWWAL: MonthPractice = {
  m: 10,
  daily: [],
  days: [
    { id: 'eid', at: 1, title: { sv: 'ʿĪd al-Fiṭr', en: 'ʿĪd al-Fiṭr' }, note: { sv: 'Ingen fasta. ʿĪd-bönen, dhikr för ʿĪd-dagen, Khuṣūma-bönen och Shawwāl-bönen (båda efter ʿAbd al-Qādir al-Jīlānī).', en: 'No fasting. The ʿĪd prayer, the ʿĪd day dhikr, the Khuṣūma prayer and the Shawwāl prayer (both after ʿAbd al-Qādir al-Jīlānī).' } },
    { id: 'six', at: 2, to: 7, title: { sv: 'Sex dagars fasta', en: 'Six days of fasting' }, note: { sv: 'Helst direkt efter ʿĪd, men går hela Shawwāl.', en: 'Best right after ʿĪd, but any time in Shawwāl.' } },
    { id: 'white', at: 13, to: 15, title: { sv: 'De vita dagarna', en: 'The White Days' }, note: { sv: 'Fasta (sunna) – kan kombineras med fasta du tar igen.', en: 'Fast (sunna) – can be combined with make-up fasts.' } },
  ],
  fasting: { sv: 'Sex dagar efter ʿĪd och de vita dagarna 13–15.', en: 'Six days after ʿĪd and the White Days 13–15.' },
  sources: [SRC.shawwal],
};

const QADAH: MonthPractice = {
  m: 11,
  intro: { sv: 'En av de fyra heliga månaderna – förberedelsen för ḥajj börjar.', en: 'One of the four sacred months – the preparation for ḥajj begins.' },
  daily: [],
  days: [
    { id: 'seclusion', at: 1, night: 'before', title: { sv: 'Delvis avskildhet', en: 'Partial seclusion' },
      note: { sv: 'Från Maghrib kvällen före den 1:a och fram till 10 Dhū al-Ḥijja.', en: 'From Maghrib on the evening before the 1st until 10 Dhū al-Ḥijja.' } },
  ],
  sources: [SRC.qadah, SRC.shawwal],
};

const HIJJAH: MonthPractice = {
  m: 12,
  intro: { sv: 'Ḥajjens månad. De tio första nätterna är bland årets mest välsignade.', en: 'The month of ḥajj. The first ten nights are among the most blessed of the year.' },
  daily: [],
  days: [
    { id: 'eve', at: 1, night: 'before', title: { sv: 'Kvällen före Dhū al-Ḥijja', en: 'The eve of Dhū al-Ḥijja' },
      note: { sv: 'Ghusl och 2 rakʿa Ṣalāt al-Wuḍūʾ. Från Maghrib duʿā för nymånen och Dhū al-Ḥijjas sunna-bön.', en: 'Ghusl and 2 rakʿas Ṣalāt al-Wuḍūʾ. From Maghrib the new-moon duʿā and the sunna prayer of Dhū al-Ḥijja.' } },
    { id: 'nine', at: 1, to: 9, title: { sv: 'De nio första dagarna', en: 'The first nine days' }, note: { sv: 'Fasta om du kan.', en: 'Fast if you can.' } },
    { id: 'tarwiya', at: 8, title: { sv: 'Yawm at-Tarwiya', en: 'Yawm at-Tarwiya' }, note: { sv: 'Fasta.', en: 'Fast.' } },
    { id: 'arafa', at: 9, title: { sv: 'ʿArafa-dagen', en: 'The Day of ʿArafa' }, note: { sv: 'Fasta. Från Fajr den 9:e till ʿAṣr den 13:e: tashrīq-takbīren efter varje fard-bön.', en: 'Fast. From Fajr on the 9th to ʿAṣr on the 13th: the takbīr of tashrīq after every fard prayer.' } },
    { id: 'adha', at: 10, title: { sv: 'ʿĪd al-Aḍḥā', en: 'ʿĪd al-Aḍḥā' }, note: { sv: 'Offerfesten – qurbān om du kan.', en: 'The feast of sacrifice – qurbān if you can.' } },
  ],
  fasting: { sv: 'De nio första dagarna; viktigast den 8:e och den 9:e (ʿArafa).', en: 'The first nine days; most of all the 8th and the 9th (ʿArafa).' },
  sources: [SRC.hijjah, SRC.hijjahOrg],
};

export const MONTH_PRACTICES: Record<number, MonthPractice> = { 1: MUHARRAM, 2: SAFAR, 3: RABI1, 7: RAJAB, 8: SHABAN, 9: RAMADAN, 10: SHAWWAL, 11: QADAH, 12: HIJJAH };

/** Words for a dhikr on a given day of the month (for one that changes with the ten-day period). */
export function wordsFor(p: Practice, day: number): { ar?: string; tr: string } {
  if (!p.byPeriod) return { ar: p.ar, tr: p.tr };
  return p.byPeriod[Math.min(2, Math.floor((Math.max(1, day) - 1) / 10))];
}

const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

/** The Gregorian days of a Hijri month, as the app's calendar counts them. */
export function hijriMonthDates(y: number, m: number, offset = 0): Date[] {
  let d = fromHijri({ y, m, d: 1 }, offset);
  for (let i = 0; i < 3 && toHijri(d, offset).d !== 1 && toHijri(d, offset).m === m; i++) d = addDays(d, -1);
  if (toHijri(d, offset).m !== m) d = addDays(d, 1);
  const out: Date[] = [];
  for (let i = 0; i < 31; i++) {
    const x = addDays(d, i), h = toHijri(x, offset);
    if (h.m !== m || h.y !== y) break;
    out.push(x);
  }
  return out;
}

/** The month whose practices to show: the current Hijri month, or the next one when it begins within `ahead` days. */
export function practiceMonth(now: Date, offset = 0, ahead = 2): { p: MonthPractice; y: number; days: number } | null {
  const h = toHijri(now, offset);
  if (MONTH_PRACTICES[h.m]) return { p: MONTH_PRACTICES[h.m], y: h.y, days: 0 };
  const nm = h.m === 12 ? 1 : h.m + 1, ny = h.m === 12 ? h.y + 1 : h.y;
  if (!MONTH_PRACTICES[nm]) return null;
  const start = hijriMonthDates(ny, nm, offset)[0];
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.round((start.getTime() - today.getTime()) / 86400000);
  return days >= 0 && days <= ahead ? { p: MONTH_PRACTICES[nm], y: ny, days } : null;
}

/** The Gregorian dates of a month's special days. `night` = the evening the night begins. */
export function specialDates(p: MonthPractice, y: number, offset = 0): Record<string, { from: Date; to?: Date; night?: Date }> {
  const days = hijriMonthDates(y, p.m, offset);
  const at = (n: number) => (n <= 0 ? addDays(days[0], n - 1) : days[Math.min(n, days.length) - 1]);
  const out: Record<string, { from: Date; to?: Date; night?: Date }> = {};
  for (const s of p.days) {
    let from = at(s.at);
    if (s.weekday) {
      const list = days.filter(d => d.getDay() === s.weekday!.dow);
      from = s.weekday.which === 'first' ? list[0] : list[list.length - 1];
    }
    out[s.id] = {
      from,
      to: s.to ? at(s.to) : undefined,
      night: s.night === 'before' ? addDays(from, -1) : s.night === 'of' ? from : undefined,
    };
  }
  return out;
}
