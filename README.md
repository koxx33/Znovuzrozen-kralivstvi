# 👑 Znovuzrození království v0.15.0

Komiksová legacy karetní hra v jednom HTML souboru. Obnov zchudlé království,
vylepšuj kreslené karty, lep trvalé pečetě, plň deset kapitol kampaně a vyhraj Válku o korunu.

Jazyky: čeština, angličtina, němčina, polština, francouzština, španělština a ukrajinština
(při prvním spuštění podle telefonu, změna dlaždicí 🌐 v hlavním menu).

## Hrát
- **Online / jako aplikace:** otevři adresu GitHub Pages (viz níže) a v menu prohlížeče zvol
  *Přidat na plochu* / *Instalovat aplikaci*. Hra pak funguje i bez internetu.
- **Offline soubor:** stačí otevřít `index.html` v prohlížeči (bez instalace a bez aktualizací).

## Nasazení na GitHub Pages
1. Vytvoř repozitář (např. `znovuzrozeni-kralovstvi`) a nahraj do něj **obsah** tohoto ZIPu (ne samotný ZIP).
2. *Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save*.
3. Za minutu je hra na `https://<tvoje-jméno>.github.io/znovuzrozeni-kralovstvi/`.

Novou verzi stačí nahrát přes tu starou ve stejném repozitáři – uložená kampaň zůstane.

## Aktualizace
Nahraj soubory z nového ZIPu přes ty staré (nejdůležitější jsou `index.html`, `sw.js` a `version.json`).
Nainstalovaná hra novou verzi sama najde, ukáže co je nového a nainstaluje ji **jen po potvrzení**
(*Aktualizovat / Teď ne / Přeskočit tuto verzi*). Rozehraná kampaň zůstane uložená.

## Ilustrace

Kreslené obrázky karet, událostí, ikony a mapa jsou ve složce `obrazky/` (WebP), která se nahrává **jen jednou**
a do dalších verzí se už nepřidává. Když složka chybí, hra kreslí obrázky jako dřív.

## Novinky ve verzi 0.15.0
- 📦 Nové okno Balíčky karet (v Menu). U každého balíku vidíš, kolik karet ještě čeká v balíčku a kdy ho kampaň přidá sama.
- 📜 Balíky se přidávají samy po kapitolách: I Cech obchodníků, II Královské události, III Temné hvozdy, IV Magie a záhady, V Vojsko, VI Hrdinové, VII Události, VIII Stavby, IX Nepřátelé. Přístav, Sever a Relikvie jsou volitelné.
- ⚖️ Sláva, poražení a pečetě se počítají jen od začátku kapitoly a každá kapitola trvá aspoň 2 kola – už se nesplní několik kapitol naráz.
- ⚔️ Když kapitola chce poražené nepřátele a na stole žádný není, na začátku kola jeden přijde.
- 🏛️ Úspěch Strážce trůnu ukazuje, kde se berou trvalé karty.

## Soubory
| Soubor | K čemu je |
|---|---|
| `index.html` | celá hra včetně kreseb karet |
| `manifest.webmanifest` | instalace jako aplikace |
| `sw.js` | offline režim, písmo a řízené aktualizace |
| `version.json` | číslo nejnovější verze a její novinky |
| `icon-*.png`, `apple-touch-icon.png` | ikony aplikace |
| `.nojekyll` | GitHub Pages servíruje soubory tak, jak jsou |
