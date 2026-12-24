# Rillenjahr

Musik-Zeitstrahl-Spiel fürs Handy: Song hören, Jahr einschätzen, in den eigenen Zeitstrahl legen. Für 1 bis 8 Spieler oder Teams an einem Gerät, ohne Karten, Konto oder Abo. Eigenständiges Spiel, keine Verbindung zu Hitster.

- `index.html`: fertige App in einer Datei. Braucht Internet, die 30-Sekunden-Hörproben kommen von Deezer.
- `src/songs.json`: Songliste (`y` Jahr, `a` Interpret, `t` Titel, `i` Deezer-Track-ID)
- `src/template.html`: Oberfläche und Spiellogik
- `build.py`: baut `index.html` aus den beiden Dateien in `src`

Nach Änderungen in `src`: `python3 build.py`

Neue Songs: Liste im Format `Jahr|Interpret|Titel` anlegen, dann `python3 tools/find_songs.py liste.txt --add`. Nur anhängen, nie umsortieren: Spielstände merken sich die Position.

Tests (Playwright nötig): `node tests/game.js`, `node tests/offline.js`, `node tests/same-year.js`. `python3 tests/previews.py` prüft, ob alle Hörproben in Deutschland abrufbar sind.

Die Jahreszahlen meinen die Erstveröffentlichung und sind nicht einzeln nachgeprüft.
