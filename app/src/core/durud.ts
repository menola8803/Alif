// Durūd sharīf: well-known ṣalawāt upon the Prophet ﷺ, with Arabic, transliteration and meaning (Alif's own words).
// Sources: Ṣalāt Ibrāhīmiyya – Ṣaḥīḥ al-Bukhārī and Muslim; the Awrad ṣalawāt – the Naqshbandi Daily Awrad;
// Ṣalāt al-Fātiḥ, an-Nāriyya – the classical collections (sufilive.com/salawat, linked from nurmuhammad.com);
// Ṣalāt al-Munjiyya – nurmuhammad.com (Salatul Munajiya / Salatut Tunjina); Ṣalāt al-Ummī – the Friday ṣalawāt
// after ʿAṣr, 80 times. Goals are suggestions; the person picks 10, 33, 100 (or the given number).
type T = { sv: string; en: string };
export type Durud = { id: string; title: string; ar: string; tr: string; meaning: T; when: T; goal: number; src: { name: string; url: string } };

export const DURUD: Durud[] = [
  { id: 'ibrahimiyya', title: 'Ṣalāt Ibrāhīmiyya', goal: 10,
    ar: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ. اللَّهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ',
    tr: 'Allāhumma ṣalli ʿalā Muḥammadin wa ʿalā āli Muḥammad, kamā ṣallayta ʿalā Ibrāhīma wa ʿalā āli Ibrāhīm, innaka Ḥamīdun Majīd. Allāhumma bārik ʿalā Muḥammadin wa ʿalā āli Muḥammad, kamā bārakta ʿalā Ibrāhīma wa ʿalā āli Ibrāhīm, innaka Ḥamīdun Majīd',
    meaning: { sv: 'O Allah, välsigna Muḥammad och Muḥammads familj, så som Du välsignade Ibrāhīm och Ibrāhīms familj – Du är den Lovprisade, den Härlige. O Allah, ge Muḥammad och hans familj Din nåd, så som Du gav den åt Ibrāhīm och hans familj.', en: 'O Allah, bless Muḥammad and the family of Muḥammad, as You blessed Ibrāhīm and the family of Ibrāhīm – You are the Praised, the Glorious. O Allah, grant Your grace to Muḥammad and his family, as You granted it to Ibrāhīm and his family.' },
    when: { sv: 'I varje bön (tashahhud) – Profeten ﷺ lärde ut den själv. Bukhārī och Muslim.', en: 'In every prayer (tashahhud) – the Prophet ﷺ taught it himself. Bukhārī and Muslim.' },
    src: { name: 'Ṣaḥīḥ al-Bukhārī', url: 'https://sunnah.com/bukhari:3370' } },
  { id: 'awrad', title: 'Ṣalawāt ur Daily Awrad', goal: 100,
    ar: 'اللَّهُمَّ صَلِّ عَلَىٰ سَيِّدِنَا مُحَمَّدٍ وَعَلَىٰ آلِ سَيِّدِنَا مُحَمَّدٍ وَسَلِّمْ',
    tr: 'Allāhumma ṣalli ʿalā sayyidinā Muḥammadin wa ʿalā āli sayyidinā Muḥammadin wa sallim',
    meaning: { sv: 'O Allah, välsigna vår mästare Muḥammad och vår mästare Muḥammads familj, och ge dem frid.', en: 'O Allah, bless our master Muḥammad and the family of our master Muḥammad, and grant them peace.' },
    when: { sv: 'Naqshbandi-vägens dagliga ṣalawāt – 100 gånger, eller i stället för en del av Dalāʾil al-Khayrāt.', en: 'The daily ṣalawāt of the Naqshbandi Way – 100 times, or in place of a part of Dalāʾil al-Khayrāt.' },
    src: { name: 'nurmuhammad.com – The Daily Awrad', url: 'https://nurmuhammad.com/?p=3343' } },
  { id: 'fatih', title: 'Ṣalāt al-Fātiḥ', goal: 10,
    ar: 'اللَّهُمَّ صَلِّ عَلَىٰ سَيِّدِنَا مُحَمَّدٍ الْفَاتِحِ لِمَا أُغْلِقَ، وَالْخَاتِمِ لِمَا سَبَقَ، نَاصِرِ الْحَقِّ بِالْحَقِّ، وَالْهَادِي إِلَىٰ صِرَاطِكَ الْمُسْتَقِيمِ، وَعَلَىٰ آلِهِ حَقَّ قَدْرِهِ وَمِقْدَارِهِ الْعَظِيمِ',
    tr: 'Allāhumma ṣalli ʿalā sayyidinā Muḥammadini l-fātiḥi limā ughliq, wa l-khātimi limā sabaq, nāṣiri l-ḥaqqi bi-l-ḥaqq, wa l-hādī ilā ṣirāṭika l-mustaqīm, wa ʿalā ālihi ḥaqqa qadrihi wa miqdārihi l-ʿaẓīm',
    meaning: { sv: 'O Allah, välsigna vår mästare Muḥammad, som öppnar det som var stängt och avslutar det som gått före, som hjälper sanningen med sanningen och vägleder till Din raka väg – och hans familj, så som hans höga rang förtjänar.', en: 'O Allah, bless our master Muḥammad, the opener of what was closed and the seal of what went before, who helps the truth with the truth and guides to Your straight path – and his family, as his great rank deserves.' },
    when: { sv: 'När som helst – ”den öppnande ṣalāten”.', en: 'At any time – “the opening ṣalāt”.' },
    src: { name: 'sufilive.com – Salawat', url: 'https://sufilive.com/salawat/' } },
  { id: 'nariyya', title: 'Ṣalāt an-Nāriyya (Tafrījiyya)', goal: 11,
    ar: 'اللَّهُمَّ صَلِّ صَلَاةً كَامِلَةً وَسَلِّمْ سَلَامًا تَامًّا عَلَىٰ سَيِّدِنَا مُحَمَّدٍ الَّذِي تَنْحَلُّ بِهِ الْعُقَدُ، وَتَنْفَرِجُ بِهِ الْكُرَبُ، وَتُقْضَىٰ بِهِ الْحَوَائِجُ، وَتُنَالُ بِهِ الرَّغَائِبُ وَحُسْنُ الْخَوَاتِيمِ، وَيُسْتَسْقَى الْغَمَامُ بِوَجْهِهِ الْكَرِيمِ، وَعَلَىٰ آلِهِ وَصَحْبِهِ فِي كُلِّ لَمْحَةٍ وَنَفَسٍ بِعَدَدِ كُلِّ مَعْلُومٍ لَكَ',
    tr: 'Allāhumma ṣalli ṣalātan kāmilatan wa sallim salāman tāmman ʿalā sayyidinā Muḥammadini lladhī tanḥallu bihi l-ʿuqad, wa tanfariju bihi l-kurab, wa tuqḍā bihi l-ḥawāʾij, wa tunālu bihi r-raghāʾibu wa ḥusnu l-khawātīm, wa yustasqā l-ghamāmu bi-wajhihi l-karīm, wa ʿalā ālihi wa ṣaḥbihi fī kulli lamḥatin wa nafasin bi-ʿadadi kulli maʿlūmin lak',
    meaning: { sv: 'O Allah, ge fullkomlig välsignelse och frid åt vår mästare Muḥammad, genom vilken knutar löses, bekymmer lättar, behov uppfylls och önskningar och ett gott slut nås, och för vars ädla ansikte molnen ger regn – och åt hans familj och följeslagare, i varje ögonblick och andetag, lika många gånger som allt Du vet.', en: 'O Allah, send perfect blessing and peace upon our master Muḥammad, through whom knots are untied, distress is relieved, needs are met and wishes and a good end are reached, and by whose noble face the clouds give rain – and upon his family and companions, in every glance and breath, as many times as all that You know.' },
    when: { sv: 'I svårigheter – ofta 11 gånger, eller i grupp 4 444 gånger.', en: 'In hardship – often 11 times, or 4,444 times in a group.' },
    src: { name: 'sufilive.com – Salawat', url: 'https://sufilive.com/salawat/' } },
  { id: 'munjiyya', title: 'Ṣalāt al-Munjiyya (Tunajjīnā)', goal: 7,
    ar: 'اللَّهُمَّ صَلِّ عَلَىٰ سَيِّدِنَا مُحَمَّدٍ صَلَاةً تُنْجِينَا بِهَا مِنْ جَمِيعِ الْأَهْوَالِ وَالْآفَاتِ، وَتَقْضِي لَنَا بِهَا جَمِيعَ الْحَاجَاتِ، وَتُطَهِّرُنَا بِهَا مِنْ جَمِيعِ السَّيِّئَاتِ، وَتَرْفَعُنَا بِهَا عِنْدَكَ أَعْلَى الدَّرَجَاتِ، وَتُبَلِّغُنَا بِهَا أَقْصَى الْغَايَاتِ مِنْ جَمِيعِ الْخَيْرَاتِ فِي الْحَيَاةِ وَبَعْدَ الْمَمَاتِ',
    tr: 'Allāhumma ṣalli ʿalā sayyidinā Muḥammadin ṣalātan tunjīnā bihā min jamīʿi l-ahwāli wa l-āfāt, wa taqḍī lanā bihā jamīʿa l-ḥājāt, wa tuṭahhirunā bihā min jamīʿi s-sayyiʾāt, wa tarfaʿunā bihā ʿindaka aʿlā d-darajāt, wa tuballighunā bihā aqṣā l-ghāyāti min jamīʿi l-khayrāti fi l-ḥayāti wa baʿda l-mamāt',
    meaning: { sv: 'O Allah, välsigna vår mästare Muḥammad med en välsignelse som räddar oss från alla fasor och olyckor, uppfyller alla våra behov, renar oss från alla synder, lyfter oss till de högsta graderna hos Dig och för oss till det yttersta av allt gott, i livet och efter döden.', en: 'O Allah, bless our master Muḥammad with a blessing that saves us from all terrors and afflictions, meets all our needs, cleanses us of all sins, raises us to the highest degrees with You and brings us to the utmost of all good, in life and after death.' },
    when: { sv: 'Räddningens bön – i oro och fara.', en: 'The prayer of salvation – in worry and danger.' },
    src: { name: 'nurmuhammad.com – Salatul Munajiya (PDF)', url: 'https://nurmuhammad.com/wp-content/uploads/Salatul-Munajiya-Salatut-Tunjina-Prayer-of-Salvation-20260124.pdf' } },
  { id: 'ummi', title: 'Ṣalāt al-Ummī', goal: 80,
    ar: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ النَّبِيِّ الْأُمِّيِّ وَعَلَىٰ آلِهِ وَسَلِّمْ تَسْلِيمًا',
    tr: 'Allāhumma ṣalli ʿalā Muḥammadini n-nabiyyi l-ummiyyi wa ʿalā ālihi wa sallim taslīmā',
    meaning: { sv: 'O Allah, välsigna Muḥammad, den olärde profeten, och hans familj, och ge dem fullkomlig frid.', en: 'O Allah, bless Muḥammad, the unlettered Prophet, and his family, and grant them perfect peace.' },
    when: { sv: 'Fredag efter ʿAṣr, 80 gånger, innan man reser sig.', en: 'Friday after ʿAṣr, 80 times, before getting up.' },
    src: { name: 'sufilive.com – Salawat', url: 'https://sufilive.com/salawat/' } },
];
