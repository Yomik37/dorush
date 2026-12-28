# Quick Draw Solitaire

Zkrácený soliter Klondike s kartami od esa do čtyřky. Běží na https://yomikgames.cz/dorush/ (GitHub Pages, větev `main`).

- Celá hra je v `index.html` (vzhled, pravidla, kresby, písmo). Části jsou v souboru oddělené nadpisy v komentářích.
- Rozdání je čistě náhodné, asi 1,5 % jich vyhrát nejde.
- Kolik celých sekund z 30 zbude na šňůře, tolik Do-larů hráč dostane. Když dohoří, má jistý 1 Đ. Mění se v konstantách `LIM` a `PEEK`.
- Po spuštění a po každé hře je menu: důlní vozík podle výdělku, hodnosti (konstanta `RANK`), pořadí a časy posledních 10 her.
- Dříve se hra jmenovala Do-lar Rush, proto repo, adresa a klíč `dorush`.
- Profily a žebříček jsou jen v prohlížeči hráče (localStorage, klíč `dorush1`).
- Instalace na plochu a hraní bez internetu: `manifest.webmanifest`, `sw.js` a ikonky. Nová verze naskočí sama.
- Písmo Alegreya Sans, licence v `pismo-OFL.txt`.
