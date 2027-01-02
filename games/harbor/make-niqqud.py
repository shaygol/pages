#!/usr/bin/env python3
"""Rebuilds niqqud.js: Dicta Nakdan's readings of every Hebrew word the games say, for the pronunciation screen. Run again after adding speech lines."""
import glob, json, pathlib, re, urllib.request

HERE = pathlib.Path(__file__).parent
API = 'https://nakdan-u1-0.loadbalancer.dicta.org.il/api'
POINTS = re.compile('[\u0591-\u05BD\u05BF-\u05C7]')
# a run of Hebrew text inside one string: words, spaces and the punctuation between them
RUN = re.compile('[א-ת][א-ת\u0591-\u05C7 ,.!?:׳״]*')

lines = {}
for path in sorted(glob.glob(str(HERE / '*.js'))):
    if path.endswith('niqqud.js'):
        continue
    for run in RUN.findall(pathlib.Path(path).read_text(encoding='utf-8')):
        lines[' '.join(POINTS.sub('', run).split())] = 1

table = {}
batch, size = [], 0
def ask():
    body = json.dumps({'task': 'nakdan', 'data': '\n'.join(batch), 'genre': 'modern'}).encode()
    req = urllib.request.Request(API, body, {'Content-Type': 'application/json'})
    for token in json.load(urllib.request.urlopen(req, timeout=60)):
        if token.get('sep') or not re.fullmatch('[א-ת׳״]+', token['word']):
            continue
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

out = json.dumps({w: o for w, o in sorted(table.items()) if o}, ensure_ascii=False, separators=(',', ':'))
(HERE / 'niqqud.js').write_text('/* made by make-niqqud.py from Dicta Nakdan (nakdan.dicta.org.il): likely readings of each word the games say, best first */\nconst NIQQUD=' + out + ';\n', encoding='utf-8')
print(len(table), 'words')
