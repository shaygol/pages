#!/usr/bin/env python3
"""Rebuilds niqqud.js from Dicta Nakdan: NIQQUD, the readings the pronunciation screen offers, and SPOKEN, the pointed form the narrator is given.
Run again after adding speech lines, then check the new words: Dicta picks masculine forms and sometimes the wrong word (add those to FIX)."""
import collections, glob, json, pathlib, re, urllib.request

HERE = pathlib.Path(__file__).parent
API = 'https://nakdan-u1-0.loadbalancer.dicta.org.il/api'
POINTS = re.compile('[\u0591-\u05BD\u05BF-\u05C7]')
# a run of Hebrew text inside one string: words, spaces and the punctuation between them
RUN = re.compile('[א-ת][א-ת\u0591-\u05C7 ,.!?:׳״]*')

# checked by hand: the child is a girl, and words Dicta read as a different word
FIX = {'התאמצת': 'הִתְאַמַּצְתְּ', 'והגעת': 'וְהִגַּעְתְּ', 'עבדת': 'עָבַדְתְּ', 'והצלחת': 'וְהִצְלַחְתְּ', 'חשבת': 'חָשַׁבְתְּ', 'בדקת': 'בָּדַקְתְּ', 'ניסית': 'נִסִּית',
       'והמשכת': 'וְהִמְשַׁכְתְּ', 'שהצלחת': 'שֶׁהִצְלַחְתְּ', 'לך': 'לָךְ', 'דו': 'דּוֹ', 'פה': 'פָה', 'לה': 'לָה', 'אלף': 'אָלֶף', 'הא': 'הֵא', 'וו': 'וָו', 'פא': 'פֵּא',
       'צדי': 'צָדִי', 'למרק': 'לַמָּרָק', 'משחק': 'מְשַׂחֵק', 'עלה': 'עָלֶה', 'מפתח': 'מַפְתֵּחַ', 'קורה': 'קוֹרָה', 'בשורה': 'בְּשׁוּרָה'}
# a letter's name and a thing are spelled alike here, or it is not a word: the narrator gets them as written
SKIP = {'בית', 'דלת', 'בכפנ', 'ךםןףץ', 'סשצ', 'טת', 'אעה', 'עצא', 'טאב', 'חאוה', 'אותאך'}

lines = {}
for path in sorted(glob.glob(str(HERE / '*.js'))):
    if path.endswith('niqqud.js'):
        continue
    for run in RUN.findall(pathlib.Path(path).read_text(encoding='utf-8')):
        lines[' '.join(POINTS.sub('', run).split())] = 1

table = {}
chosen = collections.defaultdict(collections.Counter)
batch, size = [], 0
def ask():
    body = json.dumps({'task': 'nakdan', 'data': '\n'.join(batch), 'genre': 'modern'}).encode()
    req = urllib.request.Request(API, body, {'Content-Type': 'application/json'})
    for token in json.load(urllib.request.urlopen(req, timeout=60)):
        if token.get('sep') or not re.fullmatch('[א-ת׳״]+', token['word']):
            continue
        if token['options']:
            chosen[token['word']][re.sub('[|\u05BD]', '', token['options'][0])] += 1
        seen = table.setdefault(token['word'], [])
        best = [re.sub('[|\u05BD]', '', o) for o in token['options'][:3]]
        seen.extend(o for o in best if o != token['word'] and o not in seen and len(seen) < 5)

for line in lines:
    batch.append(line)
    size += len(line)
    if size > 2000:
        ask()
        batch, size = [], 0
if batch:
    ask()

def js(d):
    return json.dumps(d, ensure_ascii=False, separators=(',', ':'))

spoken = {w: FIX.get(w) or c.most_common(1)[0][0] for w, c in sorted(chosen.items()) if len(w) > 1 and w not in SKIP}
for w, o in FIX.items():
    table[w] = [o] + [x for x in table.get(w, []) if x != o][:4]
(HERE / 'niqqud.js').write_text('/* made by make-niqqud.py from Dicta Nakdan (nakdan.dicta.org.il): NIQQUD is the likely readings of each word the games say, SPOKEN the one the narrator is given */\nconst NIQQUD=' + js({w: o for w, o in sorted(table.items()) if o}) + ';\nconst SPOKEN=' + js({w: o for w, o in spoken.items() if o != w}) + ';\n', encoding='utf-8')
print(len(table), 'words')
