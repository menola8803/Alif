// Khatm al-Khwājagān, the weekly dhikr of the Naqshbandi Way, in the order the Naqshbandi-Haqqani gatherings recite it.
// Sources: nurmuhammad.com (Khatm Khwajagan page, short and long version as PDF), naqshbandi.org (Dhikr: held once a week, preferably Thursday night or Friday, two hours before sunset, with
// the shaykh in congregation), Shaykh Hisham Kabbani's "Khatm al-Khwajagan Explained" (sufilive.com, 2015: three
// shahādas, 25 istighfār, rābiṭa, al-Fātiḥa 7 …) and the Khatm as written out by the Sheikh Nazim Sufi Centre
// (ṣalawāt 10, ash-Sharḥ 7, al-Ikhlāṣ 11, al-Fātiḥa 7, ṣalawāt 10, ihdāʾ, tahlīl 100 …). Long passages that the imām
// reads are described, not written out.

type T = { sv: string; en: string };
export type KhatmStep = { id: string; title: T; count: number; ar?: string; tr?: string; note?: T; surah?: number };

const SALAWAT = { ar: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ وَسَلِّمْ', tr: 'Allāhumma ṣalli ʿalā Muḥammadin wa ʿalā āli Muḥammadin wa sallim' };

export const KHATM: KhatmStep[] = [
  { id: 'niyya', count: 1, title: { sv: 'Avsikt (niyya)', en: 'Intention (niyya)' },
    ar: 'نِيَّةُ أَدَاءِ الْخَتْمِ ابْتِغَاءَ رِضْوَانِ اللهِ تَعَالَىٰ', tr: 'Niyyatu adāʾi l-khatmi ibtighāʾa riḍwāni llāhi taʿālā',
    note: { sv: 'Avsikten att göra khatmen för Allahs välbehag.', en: 'The intention to do the khatm for the pleasure of Allah.' } },
  { id: 'shahada', count: 3, title: { sv: 'Shahāda', en: 'Shahāda' },
    ar: 'أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ', tr: 'Ashhadu an lā ilāha illā llāh, wa ashhadu anna Muḥammadan ʿabduhū wa rasūluh' },
  { id: 'istighfar', count: 25, title: { sv: 'Istighfār', en: 'Istighfār' }, ar: 'أَسْتَغْفِرُ اللهَ', tr: 'Astaghfiru llāh',
    note: { sv: 'Efter den 25:e läser imāmen en längre duʿā om förlåtelse.', en: 'After the 25th the imām reads a longer duʿā of forgiveness.' } },
  { id: 'rabita', count: 1, title: { sv: 'Rābiṭa sharīfa', en: 'Rābiṭa sharīfa' },
    note: { sv: 'Knyt hjärtat till shaykhens hjärta, och genom honom till Profeten ﷺ.', en: 'Connect your heart to the heart of the shaykh, and through him to the Prophet ﷺ.' } },
  { id: 'fatiha1', count: 7, surah: 1, title: { sv: 'Sūrat al-Fātiḥa', en: 'Sūrat al-Fātiḥa' } },
  { id: 'salawat1', count: 10, title: { sv: 'Ṣalawāt', en: 'Ṣalawāt' }, ...SALAWAT },
  { id: 'sharh', count: 7, surah: 94, title: { sv: 'Sūrat ash-Sharḥ (al-Inshirāḥ)', en: 'Sūrat ash-Sharḥ (al-Inshirāḥ)' } },
  { id: 'ikhlas', count: 11, surah: 112, title: { sv: 'Sūrat al-Ikhlāṣ', en: 'Sūrat al-Ikhlāṣ' } },
  { id: 'fatiha2', count: 7, surah: 1, title: { sv: 'Sūrat al-Fātiḥa', en: 'Sūrat al-Fātiḥa' } },
  { id: 'salawat2', count: 10, title: { sv: 'Ṣalawāt', en: 'Ṣalawāt' }, ...SALAWAT,
    note: { sv: 'Sedan läser imāmen ṣalawāt över alla profeter och Yūsufs duʿā (12:101).', en: 'Then the imām reads ṣalawāt upon all the prophets and the duʿā of Yūsuf (12:101).' } },
  { id: 'ihda1', count: 1, title: { sv: 'Ihdāʾ', en: 'Ihdāʾ' },
    note: { sv: 'Gåvan av det lästa till Profeten ﷺ, profeterna, de fyra imamerna och Naqshbandi-mästarna – sedan al-Fātiḥa.', en: 'The gift of what was read to the Prophet ﷺ, the prophets, the four imams and the Naqshbandi masters – then al-Fātiḥa.' } },
  { id: 'tahlil', count: 100, title: { sv: 'Tahlīl', en: 'Tahlīl' }, ar: 'لَا إِلَٰهَ إِلَّا اللهُ', tr: 'Lā ilāha illā llāh',
    note: { sv: 'Därefter ”Muḥammadun rasūlu llāh” och Profetens ﷺ andra namn efter var tredje.', en: 'Then “Muḥammadun rasūlu llāh” and the Prophet’s ﷺ other names after every third.' } },
  { id: 'allah', count: 100, title: { sv: 'Allāh', en: 'Allāh' }, ar: 'اللهُ', tr: 'Allāh' },
  { id: 'names', count: 1, title: { sv: 'Gudsnamnen', en: 'The Divine Names' },
    note: { sv: 'Imāmen leder: Hū, Ḥaqq och Ḥayy, sedan Allāhu Hū Allāhu Ḥaqq m.fl. och ”Yā”-namnen, med Ḥasbuna llāh emellan.', en: 'The imām leads: Hū, Ḥaqq and Ḥayy, then Allāhu Hū Allāhu Ḥaqq and others and the “Yā” names, with Ḥasbuna llāh between.' } },
  { id: 'salawat3', count: 10, title: { sv: 'Ṣalawāt', en: 'Ṣalawāt' }, ...SALAWAT,
    note: { sv: 'Efter 33:56 om välsignelser över Profeten ﷺ.', en: 'After 33:56 on blessings upon the Prophet ﷺ.' } },
  { id: 'ihda2', count: 1, title: { sv: 'Ihdāʾ och al-Fātiḥa', en: 'Ihdāʾ and al-Fātiḥa' },
    note: { sv: 'Den sista gåvan till Profeten ﷺ, profeterna och mästarna, bland dem Shāh Naqshband – sedan al-Fātiḥa och imāmens duʿā.', en: 'The last gift to the Prophet ﷺ, the prophets and the masters, Shāh Naqshband among them – then al-Fātiḥa and the imām’s duʿā.' } },
];

export const KHATM_SOURCES = [
  { name: 'nurmuhammad.com – Khatm Khwajagan', url: 'https://nurmuhammad.com/khatm-khwajagan-naqshbandi-zikr/' },
  { name: 'nurmuhammad.com – kort version (PDF)', url: 'https://nurmuhammad.com/wp-content/uploads/Khatm-e-Khwajagan-Naqshbandi-Zikr-Short-Version-20260829.pdf' },
  { name: 'nurmuhammad.com – lång version (PDF)', url: 'https://nurmuhammad.com/wp-content/uploads/Khatm-e-Khwajagan-Naqshbandi-Zikr-Long-Version-20260829.pdf' },
  { name: 'naqshbandi.org – Dhikr', url: 'https://naqshbandi.org/?p=2498' },
  { name: 'Shaykh Hisham Kabbani – Khatm al-Khwajagan Explained', url: 'https://sufilive.com/Khatm-Al-Khawajagan-Explained-6011-EN-print.html' },
  { name: 'Sheikh Nazim Sufi Centre – Khatm ul-Khwājagān', url: 'https://sheikhnazimsuficentre.lovable.app/awrad/weekly' },
];
