"""Sucht Deezer-IDs zu neuen Songs und hängt sie an src/songs.json an.

  python3 tools/find_songs.py liste.txt            nur suchen und anzeigen
  python3 tools/find_songs.py liste.txt --add      gefundene anhängen

liste.txt: je Zeile Jahr|Interpret|Titel. Neue Songs immer nur anhängen:
Spielstände auf den Handys merken sich die Position in der Liste.
Ergebnis je Song: OK, JAHR? (Deezer nennt ein früheres Jahr) oder FEHLT.
"""
import json, re, sys, time, unicodedata, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
FILE = Path(__file__).parent.parent / 'src/songs.json'
BAD = re.compile(r'live|remix|rmx|karaoke|instrumental|acoustic|re-?record|sped|slowed|demo|tribute|version|\bmix\b|edit\b|cover|concert|unplugged|medley|session|rehears|alternate|outtake|\btake \d|dub', re.I)
OKAY = re.compile(r'(original|single|album|radio|7"?)[ -]*(version|edit|mix)|remaster', re.I)
ALBUM = re.compile(r'\blive\b|karaoke|remix|unplugged|tribute|re-?record|covers?\b|workout|made famous|originally', re.I)

def norm(s):
    s = unicodedata.normalize('NFKD', s.lower().replace('&', 'and').replace('ß', 'ss'))
    return re.sub(r'[^a-z0-9]', '', s)
def core(t):
    return norm(re.sub(r'\(.*?\)|\[.*?\]', '', t)) or norm(t)
def get(path):
    for _ in range(5):
        try:
            r = json.load(urllib.request.urlopen('https://api.deezer.com/' + path, timeout=15))
        except OSError:
            r = {'error': 1}
        time.sleep(.35)
        if 'error' not in r: return r
        time.sleep(3)
    return {}
def find(line):
    y, a, t = line.split('|'); y = int(y); w = norm(a).removeprefix('the')
    hits = []
    for pos, x in enumerate(get('search?limit=40&' + urllib.parse.urlencode({'q': f'{a} {t}'})).get('data', [])):
        name, title = norm(x['artist']['name']).removeprefix('the'), x['title']
        if name != w or core(title) != core(t) or not x['preview']: continue
        rest = OKAY.sub('', title.replace(t, ''))
        if BAD.search(rest) or ALBUM.search(x['album']['title']): continue
        hits.append((pos, x['id']))
    years = []; best = None
    for _, i in hits[:5]:
        d = get(f'track/{i}')
        if not d.get('preview'): continue
        years.append(int(d.get('release_date', '9999')[:4] or 9999))
        if best is None and 'DE' in d.get('available_countries', []): best = d
        if best and len(years) > 1: break
    if not best: return 'FEHLT', y, a, t, None, ''
    first = min(v for v in years + [9999] if v > 1900)
    return ('JAHR?' if first < y else 'OK'), y, a, t, best['id'], f"{best['title']} [{best['album']['title']}] {first}"

if __name__ == '__main__':
    songs = json.loads(FILE.read_text('utf-8')); have = {(norm(s['a']), core(s['t'])) for s in songs}
    todo = []
    for l in Path(sys.argv[1]).read_text('utf-8').splitlines():
        if l.count('|') != 2: continue
        k = (norm(l.split('|')[1]), core(l.split('|')[2]))
        if k not in have: have.add(k); todo.append(l)
    with ThreadPoolExecutor(8) as pool: res = list(pool.map(find, todo))
    for r in res: print(*r[:4], '->', r[5], sep=' | ')
    print({k: sum(r[0] == k for r in res) for k in ('OK', 'JAHR?', 'FEHLT')})
    if '--add' in sys.argv:
        songs += [dict(y=r[1], a=r[2], t=r[3], i=r[4]) for r in res if r[4]]
        FILE.write_text('[\n' + ',\n'.join(json.dumps(s, ensure_ascii=False) for s in songs) + '\n]\n', 'utf-8')
