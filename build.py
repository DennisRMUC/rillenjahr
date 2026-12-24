"""Setzt src/songs.json in src/template.html ein und schreibt index.html."""
import json
from pathlib import Path
root = Path(__file__).parent
songs = json.loads((root / 'src/songs.json').read_text('utf-8'))
data = json.dumps(songs, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
html = (root / 'src/template.html').read_text('utf-8').replace('__SONGS__', data)
(root / 'index.html').write_text(html, 'utf-8')
print(len(songs), 'Songs')
