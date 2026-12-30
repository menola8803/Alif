import re, html, json, sys
src = sys.argv[1]; out = sys.argv[2]
def clean(x):
    x = re.sub(r'<[^>]+>', ' ', x)
    x = ' '.join(html.unescape(x).split())
    # Allāh written without shadda: give it shadda and dagger alif, so the reading and transliteration are right
    return re.sub(r'الله(?=[\u064B-\u0650])', 'اللّٰه', x)
# id, file, sv title, en title, Arabic title
PARTS = [
 ('opening','openingDua','Öppningsduʿān','The opening duʿāʾ'),
 ('intention','duaOfIntention','Avsikten','The intention'),
 ('allah','allah','Allāhs vackra namn','The Beautiful Names of Allāh'),
 ('prophet','nameOfProphet','Profetens ﷺ namn','The names of the Prophet ﷺ'),
 ('mon','monday','Måndag','Monday'),('tue','tuesday','Tisdag','Tuesday'),('wed','wednesday','Onsdag','Wednesday'),
 ('thu','thursday','Torsdag','Thursday'),('fri','friday','Fredag','Friday'),('sat','saturday','Lördag','Saturday'),('sun','sunday','Söndag','Sunday'),
 ('end','endOfReading','Avslutningen','The completion'),
 ('after','duaAfterReading','Duʿān efter läsningen','The duʿāʾ after reading'),
]
names = re.findall(r"'([^']+)'", open(f'{src}/js/script.js', encoding='utf-8').read().split(']')[0])
res = []
for pid, f, sv, en in PARTS:
    s = open(f'{src}/{f}.html', encoding='utf-8').read()
    body = s[s.find('<main'):s.find('</main>')]
    ar_title = clean(re.search(r'<h2[^>]*>(.*?)</h2>', body, re.S).group(1))
    items = []
    for m in re.finditer(r'<(h[3-6]|p)[^>]*>(.*?)</\1>|<div class="names"></div>', body, re.S):
        if m.group(0).startswith('<div'):
            for n in names:
                items.append({'a': clean(f'سَيِّدُنَا {n.strip()} صَلَّى اللهُ عَلَيْهِ وَسَلَّمْ')})
            continue
        t = clean(m.group(2))
        if not t: continue
        items.append({'h': t} if m.group(1).startswith('h') else {'a': t})
    res.append({'id': pid, 'sv': sv, 'en': en, 'ar': ar_title, 'items': items})
    print(pid, ar_title, len(items), sum(1 for i in items if 'h' in i), file=sys.stderr)
# --- Fixes and additions ---
import sys as _s; _s.path.insert(0, __import__('os').path.dirname(__file__)); from names_meanings import M
allah = next(p for p in res if p['id'] == 'allah')
# This copy lacks al-Wāḥid and al-Aḥad (after al-Mājid), as in the OpenITI text of the book
i = next(k for k, x in enumerate(allah['items']) if x.get('a', '').startswith('المَاجِدُ'))
allah['items'][i+1:i+1] = [{'a': 'الوَاحِدُ جَلَّ جَلَالُهُ'}, {'a': 'الأَحَدُ جَلَّ جَلَالُهُ'}]
# Meanings of Allāh and the 99 Names
k = 0
for x in allah['items']:
    if 'جَلَّ جَلَال' in x.get('a', '') and k < len(M):
        x['en'], x['sv'] = M[k]; k += 1
assert k == 100, k
# The eighth part (read on the second Monday): missing in this copy; from OpenITI (0870Jazuli.DalailKhayrat.IAC00117-ara2), without vowels
h8 = json.load(open(sys.argv[3], encoding='utf-8'))
mon2 = {'id': 'mon2', 'sv': 'Måndag, del 2', 'en': 'Monday, part 2', 'ar': 'الحِزْبُ الثَّامِن', 'plain': True, 'items': [{'a': clean(x)} for x in h8]}
res.insert(next(k for k, p in enumerate(res) if p['id'] == 'sun') + 1, mon2)
open(out, 'w', encoding='utf-8').write(json.dumps(res, ensure_ascii=False))
