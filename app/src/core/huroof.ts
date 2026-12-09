// Ḥurūf: the disjoined letters (al-ḥurūf al-muqaṭṭaʿāt) that open 29 sūras, after "Secrets of Muqatta'at in Ahadith
// of Prophet (s)" on nurmuhammad.com (Naqshbandi-Haqqani). The explanations are short summaries in Alif's own words.
export const HUROOF_SOURCE = 'https://nurmuhammad.com/secrets-of-muqattaat-in-hadiths-of-prophet-s/';
export const LETTERS_SOURCE = 'https://nurmuhammad.com/letters-and-numbers/';

type T = { sv: string; en: string };
export type HLetter = { ar: string; tr: string; name: string; divine: string; divineAr: string; value: number };
export type Opener = { ar: string; tr: string; surahs: number[] };

/** The 14 letters, each a key to one of Allah's names (Ibn ʿAbbās, Abū l-ʿĀliya). */
export const H_LETTERS: HLetter[] = [
  { ar: 'ا', tr: 'Alif', name: 'أَلِف', divine: 'Allāh', divineAr: 'ٱللَّه', value: 1 },
  { ar: 'ل', tr: 'Lām', name: 'لَام', divine: 'Laṭīf', divineAr: 'لَطِيف', value: 30 },
  { ar: 'م', tr: 'Mīm', name: 'مِيم', divine: 'Malik', divineAr: 'مَلِك', value: 40 },
  { ar: 'ص', tr: 'Ṣād', name: 'صَاد', divine: 'Ṣādiq', divineAr: 'صَادِق', value: 90 },
  { ar: 'ر', tr: 'Rā', name: 'رَاء', divine: 'Rabb', divineAr: 'رَبّ', value: 200 },
  { ar: 'ك', tr: 'Kāf', name: 'كَاف', divine: 'Karīm', divineAr: 'كَرِيم', value: 20 },
  { ar: 'ط', tr: 'Ṭā', name: 'طَاء', divine: 'Ṭayyib', divineAr: 'طَيِّب', value: 9 },
  { ar: 'س', tr: 'Sīn', name: 'سِين', divine: 'Samīʿ', divineAr: 'سَمِيع', value: 60 },
  { ar: 'ح', tr: 'Ḥā', name: 'حَاء', divine: 'Ḥamīd', divineAr: 'حَمِيد', value: 8 },
  { ar: 'ق', tr: 'Qāf', name: 'قَاف', divine: 'Qādir', divineAr: 'قَادِر', value: 100 },
  { ar: 'ن', tr: 'Nūn', name: 'نُون', divine: 'Nūr', divineAr: 'نُور', value: 50 },
  { ar: 'ه', tr: 'Hā', name: 'هَاء', divine: 'Hādī', divineAr: 'هَادِي', value: 5 },
  { ar: 'ع', tr: 'ʿAyn', name: 'عَيْن', divine: 'ʿAlīm', divineAr: 'عَلِيم', value: 70 },
  { ar: 'ي', tr: 'Yā', name: 'يَاء', divine: 'Yaqīn', divineAr: 'يَقِين', value: 10 },
];

/** The 14 openings and the sūras they open (29 in all). */
export const OPENERS: Opener[] = [
  { ar: 'الٓمٓ', tr: 'Alif Lām Mīm', surahs: [2, 3, 29, 30, 31, 32] },
  { ar: 'الٓر', tr: 'Alif Lām Rā', surahs: [10, 11, 12, 14, 15] },
  { ar: 'حمٓ', tr: 'Ḥā Mīm', surahs: [40, 41, 42, 43, 44, 45, 46] },
  { ar: 'طسٓمٓ', tr: 'Ṭā Sīn Mīm', surahs: [26, 28] },
  { ar: 'الٓمٓصٓ', tr: 'Alif Lām Mīm Ṣād', surahs: [7] },
  { ar: 'الٓمٓر', tr: 'Alif Lām Mīm Rā', surahs: [13] },
  { ar: 'كٓهيعٓصٓ', tr: 'Kāf Hā Yā ʿAyn Ṣād', surahs: [19] },
  { ar: 'عٓسٓقٓ', tr: 'ʿAyn Sīn Qāf (after Ḥā Mīm)', surahs: [42] },
  { ar: 'طه', tr: 'Ṭā Hā', surahs: [20] },
  { ar: 'طسٓ', tr: 'Ṭā Sīn', surahs: [27] },
  { ar: 'يسٓ', tr: 'Yā Sīn', surahs: [36] },
  { ar: 'صٓ', tr: 'Ṣād', surahs: [38] },
  { ar: 'قٓ', tr: 'Qāf', surahs: [50] },
  { ar: 'نٓ', tr: 'Nūn', surahs: [68] },
];

/**
 * The seven letters that do not occur in al-Fātiḥa, after al-Yāfiʿī (from Dhū n-Nūn): for each the day, the angel who
 * keeps it and the name. In the order of the source; the source gives no day for Khā.
 */
export const MISSING7: { ar: string; tr: string; day: T | null; angel: string; divine: string; divineAr: string }[] = [
  { ar: 'خ', tr: 'Khā', day: null, angel: 'Rūfāʾīl', divine: 'Khabīr', divineAr: 'خَبِير' },
  { ar: 'ش', tr: 'Shīn', day: { sv: 'måndag', en: 'Monday' }, angel: 'Jibrīl', divine: 'Shākir', divineAr: 'شَاكِر' },
  { ar: 'ز', tr: 'Zāy', day: { sv: 'tisdag', en: 'Tuesday' }, angel: 'Ṣamṣamāʾīl', divine: 'Zakī', divineAr: 'زَكِيّ' },
  { ar: 'ظ', tr: 'Ẓā', day: { sv: 'onsdag', en: 'Wednesday' }, angel: 'Mīkāʾīl', divine: 'Ẓāhir', divineAr: 'ظَاهِر' },
  { ar: 'ث', tr: 'Thā', day: { sv: 'torsdag', en: 'Thursday' }, angel: 'Ṣarfayāʾīl', divine: 'Thābit', divineAr: 'ثَابِت' },
  { ar: 'ج', tr: 'Jīm', day: { sv: 'fredag', en: 'Friday' }, angel: 'ʿAnyāʾīl', divine: 'Jabbār', divineAr: 'جَبَّار' },
  { ar: 'ف', tr: 'Fā', day: { sv: 'lördag', en: 'Saturday' }, angel: 'ʿAzrāʾīl', divine: 'Fāṭir', divineAr: 'فَاطِر' },
];

/** The abjad sums in the ḥadīth of Jābir ibn ʿAbdullāh. */
export const HADITH_SUMS: { ar: string; tr: string; value: number }[] = [
  { ar: 'الٓمٓ', tr: 'Alif Lām Mīm', value: 71 },
  { ar: 'الٓمٓصٓ', tr: 'Alif Lām Mīm Ṣād', value: 161 },
  { ar: 'الٓر', tr: 'Alif Lām Rā', value: 231 },
  { ar: 'الٓمٓر', tr: 'Alif Lām Mīm Rā', value: 271 },
];

export const ABU_BAKR = 'فِي كُلِّ كِتَابٍ سِرٌّ، وَسِرُّهُ فِي ٱلْقُرْآنِ فَوَاتِحُ ٱلسُّوَرِ';

export type HSection = { id: string; title: T; text: T; more?: T };

/**
 * The nine parts of the article, in its order, as summaries in Alif's own words (no text is copied). "more" is the
 * rest of a long part, shown after "Show more".
 */
export const H_SECTIONS: HSection[] = [
  { id: 'intro', title: { sv: 'Inledning', en: 'Introduction' },
    text: { sv: 'Ungefär en fjärdedel av Koranens suror – 29 stycken – börjar med bokstäver som läses var för sig, till exempel الٓمٓ (Alif Lām Mīm). De kallas al-ḥurūf al-muqaṭṭaʿāt, ”de avskilda bokstäverna”, eller fawātiḥ, ”öppningarna”. Ingen människa vet säkert vad de betyder; de lärda har sett dem som en hemlighet mellan Allah och Hans Profet ﷺ.',
      en: 'About a quarter of the Qur’an’s sūras – 29 of them – begin with letters that are read one by one, for example الٓمٓ (Alif Lām Mīm). They are called al-ḥurūf al-muqaṭṭaʿāt, “the disjoined letters”, or fawātiḥ, “the openings”. No one knows for certain what they mean; the scholars have seen them as a secret between Allah and His Prophet ﷺ.' },
    more: { sv: 'Abū Bakr aṣ-Ṣiddīq sade att varje bok har en hemlighet och att Koranens hemlighet ligger i öppningarna. Al-Ḥasan sade att Koranen rymmer kunskap om allt och att den finns samlad i öppningarna. Ibn ʿAbbās sade att öppningarna är hämtade ur Allahs namn – och att de är Hans största namn.',
      en: 'Abū Bakr aṣ-Ṣiddīq said that every book has a secret and that the secret of the Qur’an lies in the openings. Al-Ḥasan said that the Qur’an holds knowledge of everything and that it is gathered in the openings. Ibn ʿAbbās said that the openings are taken from Allah’s names – and that they are His Greatest Name.' } },
  { id: 'keys', title: { sv: 'Bokstäverna som nycklar till Guds namn', en: 'The letters as keys to Allah’s names' },
    text: { sv: 'Öppningarna använder 14 olika bokstäver – precis hälften av alfabetet – och de har kallats de ljusa bokstäverna. Abū l-ʿĀliya sade att varje bokstav är en nyckel till ett av Allahs namn. Under varje bokstav står namnet den är nyckel till och bokstavens abjad-värde.',
      en: 'The openings use 14 different letters – exactly half of the alphabet – and they have been called the luminous letters. Abū l-ʿĀliya said that every letter is a key to one of Allah’s names. Under each letter is the name it is a key to and the letter’s abjad value.' } },
  { id: 'awliya', title: { sv: 'Awliyāʾ och det största namnet', en: 'The awliyāʾ and the Greatest Name' },
    text: { sv: 'As-Sadhy beskriver hur Allah lär en walī kunskap direkt från Sig, ʿilm ladunnī: de 99 namnen och deras inre betydelser. De 14 ljusa bokstäverna öppnas för honom, och Nūn knyts till sūrat al-Qalam, ”Nūn, vid pennan och det de skriver” (68:1).',
      en: 'As-Sadhy describes how Allah teaches a walī knowledge straight from Him, ʿilm ladunnī: the 99 names and their inner meanings. The 14 luminous letters are opened to him, and Nūn is tied to sūrat al-Qalam, “Nūn, by the pen and what they write” (68:1).' },
    more: { sv: 'Till sist lärs han det största namnet, genom vilket duʿā besvaras. Kunskapen ges som en gåva, inte genom studier, och den visar sig i hans liv och tjänst.',
      en: 'At last he is taught the Greatest Name, through which supplication is answered. The knowledge is given as a gift, not through study, and it shows in his life and service.' } },
  { id: 'yafii', title: { sv: 'Al-Yāfiʿī: de sju bokstäverna', en: 'Al-Yāfiʿī: the seven letters' },
    text: { sv: 'Dhū n-Nūn sade att det största namnet har sju bokstäver. Al-Fātiḥas sju verser innehåller alla bokstäver utom sju: ث ج خ ز ش ظ ف. Al-Yāfiʿī knöt varje sådan bokstav till en veckodag, en ängel som vakar över den och ett av Guds namn, som i tabellen. Källan anger ingen dag för Khā.',
      en: 'Dhū n-Nūn said that the Greatest Name has seven letters. The seven verses of al-Fātiḥa contain every letter except seven: ث ج خ ز ش ظ ف. Al-Yāfiʿī linked each of these letters to a day of the week, an angel who keeps it and one of Allah’s names, as in the table. The source gives no day for Khā.' },
    more: { sv: 'Shaykh as-Sanūsī åkallade Allah ”bi-ḥaqq” – i kraft av – dessa bokstäver, i ordningen Ẓā, Khā, Zāy, Thā, Shīn, Jīm, Fā. Källan hänvisar till boken Manbaʿ uṣūl al-ḥikma.',
      en: 'Shaykh as-Sanūsī called on Allah “bi-ḥaqq” – by the right of – these letters, in the order Ẓā, Khā, Zāy, Thā, Shīn, Jīm, Fā. The source refers to the book Manbaʿ uṣūl al-ḥikma.' } },
  { id: 'openers', title: { sv: 'Öppningarna i Koranen', en: 'The openings in the Qur’an' },
    text: { sv: 'Det finns 14 olika öppningar i 29 suror. Bilden visar hur de hänger ihop: Alif Lām öppnar 13 suror (med Mīm, Rā eller Ṣād), Ṭā 4, Ḥā Mīm 7, och Nūn, Qāf, Yā Sīn, Kāf Hā Yā ʿAyn Ṣād och Ṣād en var. Siffrorna på linjerna är antalet suror. Tryck på en sura i listan för att läsa den.',
      en: 'There are 14 different openings in 29 sūras. The picture shows how they belong together: Alif Lām opens 13 sūras (with Mīm, Rā or Ṣād), Ṭā 4, Ḥā Mīm 7, and Nūn, Qāf, Yā Sīn, Kāf Hā Yā ʿAyn Ṣād and Ṣād one each. The numbers on the lines are the number of sūras. Tap a sūra in the list to read it.' } },
  { id: 'scholars', title: { sv: 'De lärdas åsikter', en: 'What the scholars said' },
    text: { sv: 'Ibn ʿAbbās sade att de lärda inte förmår nå deras betydelse. Ash-Shaʿbī sade att de är Allahs hemlighet och att man inte ska söka den – om inte Allah själv ger förståelse.',
      en: 'Ibn ʿAbbās said that the scholars are not able to reach their meaning. Ash-Shaʿbī said that they are Allah’s secret and that one should not seek it – unless Allah Himself gives understanding.' } },
  { id: 'kaf', title: { sv: 'Hemligheten i كٓهيعٓصٓ', en: 'The secret of كٓهيعٓصٓ' },
    text: { sv: 'Kāf Hā Yā ʿAyn Ṣād öppnar sūrat Maryam. Imam ʿAlī åkallade Allah med dessa bokstäver och sökte skydd mot synder som drar på sig vrede, vänder välsignelser och håller tillbaka regnet. Ibn ʿIyāḍ läste dem som namn: Kāf – al-Kāfī (den som räcker), Hā – al-Hādī (vägledaren), Yā – al-Yaqīn (vissheten), ʿAyn – al-ʿAlīm (den allvetande), Ṣād – aṣ-Ṣādiq (den sanningsenlige).',
      en: 'Kāf Hā Yā ʿAyn Ṣād opens sūrat Maryam. Imam ʿAlī called on Allah with these letters, seeking refuge from sins that bring down anger, turn blessings away and hold back the rain. Ibn ʿIyāḍ read them as names: Kāf – al-Kāfī (the Sufficient), Hā – al-Hādī (the Guide), Yā – al-Yaqīn (Certainty), ʿAyn – al-ʿAlīm (the All-Knowing), Ṣād – aṣ-Ṣādiq (the Truthful).' },
    more: { sv: 'Az-Zubaydī sade att de är Guds namn, men att de lärda är oeniga om vilka. Al-Watajīnī och at-Tirmidhī såg dem som tecken som bara de rabbāniyyūn, ummans vise, förstår. Ibn al-ʿArabī sade att bokstäverna är namn på änglar som svarar när man kallar dem, och kallade dem sina shaykher. Abū l-Ḥasan knöt حم till hemligheter mellan Profeten ﷺ och Allah. En stor shaykh i Shādhilī-ordern fick i en dröm bokstäverna tolkade som Profetens ﷺ egenskaper: tillflykten för allt som finns, livet och källan, han som bär Guds egenskaper och vars lydnad är lydnad mot Allah. Ibn Sulṭān konstaterade att de lärda är oeniga, och tolkningarna följer var och ens nivå av avtäckning (kashf).',
      en: 'Az-Zubaydī said that they are Allah’s names, but that the scholars disagree on which. Al-Watajīnī and at-Tirmidhī saw them as signs that only the rabbāniyyūn, the wise of the umma, understand. Ibn al-ʿArabī said the letters are names of angels who answer when called, and called them his shaykhs. Abū l-Ḥasan linked حم to secrets between the Prophet ﷺ and Allah. A great shaykh of the Shādhilī order had the letters explained in a dream as qualities of the Prophet ﷺ: the refuge of all that exists, the life and the source, the one who bears Allah’s attributes and whose obedience is obedience to Allah. Ibn Sulṭān noted that the scholars disagree, and each reading follows its scholar’s level of unveiling (kashf).' } },
  { id: 'hadith', title: { sv: 'Profeten ﷺ och abjad-räkningen', en: 'The Prophet ﷺ and the abjad count' },
    text: { sv: 'Jābir ibn ʿAbdullāh berättar att Abū Yāsir ibn Akhṭab och hans bror Ḥuyayy hörde Profeten ﷺ läsa öppningarna. De räknade bokstävernas abjad-värden för att gissa hur länge hans umma skulle bestå: الم blev 71 år. När fler öppningar kom – المص, الر, المر – växte summan, och de blev förvirrade.',
      en: 'Jābir ibn ʿAbdullāh tells that Abū Yāsir ibn Akhṭab and his brother Ḥuyayy heard the Prophet ﷺ recite the openings. They added up the letters’ abjad values to guess how long his umma would last: الم came to 71 years. When more openings came – المص, الر, المر – the sum grew and they were confused.' },
    more: { sv: 'Abū Yāsir lade ihop de fyra summorna till 734. Berättelsen visar att abjad-räkning användes redan på Profetens ﷺ tid – och att öppningarnas hemlighet inte låter sig räknas ut.',
      en: 'Abū Yāsir added the four sums up to 734. The account shows that abjad counting was used already in the Prophet’s ﷺ time – and that the secret of the openings cannot be worked out by counting.' } },
  { id: 'spread', title: { sv: 'Hur öppningarna fördelas', en: 'How the openings are spread' },
    text: { sv: 'En bokstav: Ṣād (38), Qāf (50), Nūn (68). Två bokstäver en gång var: Ṭā Hā (20), Ṭā Sīn (27), Yā Sīn (36). Ḥā Mīm öppnar sju suror i följd (40–46). Alif Lām Mīm öppnar sex (2, 3, 29–32), Alif Lām Rā fem (10, 11, 12, 14, 15) och Ṭā Sīn Mīm två (26, 28). Fyra bokstäver: Alif Lām Mīm Ṣād (7) och Alif Lām Mīm Rā (13). Fem bokstäver: Kāf Hā Yā ʿAyn Ṣād (19) och Ḥā Mīm ʿAyn Sīn Qāf (42) – sura 42 har alltså en dubbel öppning.',
      en: 'One letter: Ṣād (38), Qāf (50), Nūn (68). Two letters, once each: Ṭā Hā (20), Ṭā Sīn (27), Yā Sīn (36). Ḥā Mīm opens seven sūras in a row (40–46). Alif Lām Mīm opens six (2, 3, 29–32), Alif Lām Rā five (10, 11, 12, 14, 15) and Ṭā Sīn Mīm two (26, 28). Four letters: Alif Lām Mīm Ṣād (7) and Alif Lām Mīm Rā (13). Five letters: Kāf Hā Yā ʿAyn Ṣād (19) and Ḥā Mīm ʿAyn Sīn Qāf (42) – so sūra 42 has a double opening.' } },
  { id: 'numbers', title: { sv: 'Bokstäver och tal – abjad', en: 'Letters and numbers – abjad' },
    text: { sv: 'ʿIlm al-ḥurūf är kunskapen om bokstäverna och talen. Varje bokstav har ett värde i abjad-ordningen (abjad hawwaz ḥuṭṭī), och tabellen läses i tre block om nio – ental, tiotal och hundratal – plus Ghayn för tusen. Nurmuhammad.com kallar dem bokstävernas himmelska värden och ser tabellen som en nyckel till öppningarnas hemligheter. Den lilla siffran i hörnet är bokstavens plats i det vanliga alfabetet.',
      en: 'ʿIlm al-ḥurūf is the knowledge of letters and numbers. Every letter has a value in the abjad order (abjad hawwaz ḥuṭṭī), and the table is read in three blocks of nine – ones, tens and hundreds – plus Ghayn for a thousand. Nurmuhammad.com calls them the letters’ heavenly values and sees the table as a key to the secrets of the openings. The small number in the corner is the letter’s place in the ordinary alphabet.' },
    more: { sv: 'Med räknaren under tabellen kan du skriva ett arabiskt ord eller en fras och se dess värde bokstav för bokstav: الله blir 66, محمد 92 och basmala 786. Vokaltecken räknas inte; hamza räknas som Alif och tā marbūṭa som Hā. Värdena är en hjälp att se samband – inte ett sätt att spå.',
      en: 'With the calculator under the table you can write an Arabic word or phrase and see its value letter by letter: الله comes to 66, محمد 92 and the basmala 786. Vowel signs are not counted; hamza counts as Alif and tāʾ marbūṭa as Hā. The values are a help to see connections – not a way to tell the future.' } },
  { id: 'letters', title: { sv: 'Bokstäverna en och en', en: 'The letters one by one' },
    text: { sv: 'Nurmuhammad.com har en artikel för var och en av sexton bokstäver: de femton första i abjad-ordningen, från Alif (1) till Sīn (60), och Qāf (100). Tryck på en bokstav för dess värde, plats i alfabetet, Guds namn den är nyckel till och de öppningar den finns i – och Läs artikeln för hela texten.',
      en: 'Nurmuhammad.com has an article for each of sixteen letters: the first fifteen in the abjad order, from Alif (1) to Sīn (60), and Qāf (100). Tap a letter for its value, its place in the alphabet, the name of Allah it is a key to and the openings it is in – and Read the article for the whole text.' } },
  { id: 'dua', title: { sv: 'Duʿā för att förstå ḥurūf', en: 'Duʿā for understanding ḥurūf' },
    text: { sv: 'Nurmuhammad.com återger en duʿā av Shaykh ʿAbd al-Qādir al-Jīlānī för att förstå ḥurūf. Läs den på nurmuhammad.com med knappen nedan (kräver internet).',
      en: 'Nurmuhammad.com gives a duʿā of Shaykh ʿAbd al-Qādir al-Jīlānī for understanding ḥurūf. Read it on nurmuhammad.com with the button below (needs internet).' } },
];

/** Closing words. */
export const H_HUMILITY: T = {
  sv: 'Förklaringarna här är vad lärda och awliyāʾ har sett, var och en efter sin nivå – Allah vet bäst.',
  en: 'The explanations here are what scholars and awliyāʾ have seen, each according to their level – Allah knows best.',
};

/**
 * nurmuhammad.com's articles "The Secrets and Realities of the Arabic Letter …" (one per letter, opened inside Alif).
 * The notes are a few words in Alif's own words on what an article takes up, where we have them; nothing is copied.
 */
export type LetterArticle = { ar: string; url: string; note?: T };
export const LETTER_ARTICLES: LetterArticle[] = [
  { ar: 'ا', url: 'https://www.nurmuhammad.com/?p=4091', note: { sv: 'Den första bokstaven och början på namnet Allāh. Artikeln ser islam som spänt mellan Alif och Mīm och knyter Alif till ordet Iqraʾ – läs.', en: 'The first letter and the beginning of the name Allāh. The article sees Islam as spanned between Alif and Mīm and links Alif to the word Iqraʾ – read.' } },
  { ar: 'ب', url: 'https://www.nurmuhammad.com/?p=4134', note: { sv: 'Punkten under Bā och Bismillāh, som börjar med Bā.', en: 'The dot under Bā, and Bismillāh, which begins with Bā.' } },
  { ar: 'ج', url: 'https://www.nurmuhammad.com/?p=4156' },
  { ar: 'د', url: 'https://www.nurmuhammad.com/?p=4161', note: { sv: 'Talet fyra – som de fyra kaliferna. Dāl börjar Dāʾim (den Bestående), avslutar Muḥammad ﷺ och står i mitten av Ādam.', en: 'The number four – like the four caliphs. Dāl begins Dāʾim (the Everlasting), ends Muḥammad ﷺ and stands in the middle of Ādam.' } },
  { ar: 'ه', url: 'https://www.nurmuhammad.com/?p=4206', note: { sv: 'Vägledning (hidāya), de fem sinnena och Hū. Hā öppnar två suror (19 och 20): 5 × 2 = 10, Yā – kunskap.', en: 'Guidance (hidāya), the five senses and Hū. Hā opens two sūras (19 and 20): 5 × 2 = 10, Yā – knowledge.' } },
  { ar: 'و', url: 'https://www.nurmuhammad.com/?p=4229' },
  { ar: 'ز', url: 'https://www.nurmuhammad.com/?p=4249' },
  { ar: 'ح', url: 'https://www.nurmuhammad.com/?p=4256' },
  { ar: 'ط', url: 'https://www.nurmuhammad.com/?p=4277' },
  { ar: 'ي', url: 'https://www.nurmuhammad.com/?p=4299', note: { sv: 'Yaqīn, visshet. Den sista bokstaven, som fullbordar alfabetet; Yā Sīn är ett av Profetens ﷺ namn.', en: 'Yaqīn, certainty. The last letter, which completes the alphabet; Yā Sīn is one of the Prophet’s ﷺ names.' } },
  { ar: 'ك', url: 'https://www.nurmuhammad.com/?p=4317' },
  { ar: 'ل', url: 'https://www.nurmuhammad.com/?p=4328', note: { sv: 'Tungan (lisān). Alif-Lām och Lām-Alif med värdena 13 och 31.', en: 'The tongue (lisān). Alif-Lām and Lām-Alif with the values 13 and 31.' } },
  { ar: 'م', url: 'https://www.nurmuhammad.com/?p=4338' },
  { ar: 'ن', url: 'https://www.nurmuhammad.com/?p=4362' },
  { ar: 'س', url: 'https://www.nurmuhammad.com/?p=4395' },
  { ar: 'ق', url: 'https://www.nurmuhammad.com/?p=4408' },
];
export const HUROOF_DUA_URL = 'https://www.nurmuhammad.com/?p=4516';

const MARKS = /[ً-ٰٟۖ-ۭ]/g;
/** The openings a letter takes part in, and the sūras they open. */
export function openersWith(letter: string): { openers: Opener[]; surahs: number[] } {
  const openers = OPENERS.filter(o => o.ar.replace(MARKS, '').includes(letter));
  return { openers, surahs: [...new Set(openers.flatMap(o => o.surahs))].sort((a, b) => a - b) };
}
