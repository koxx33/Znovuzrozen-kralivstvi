# 👑 Znovuzrození království v0.13.0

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

## Novinky ve verzi 0.13.0
- ❄️ Nové rozšíření Sever: Sněžné hory a zima. Přidáš ho v Menu mezi rozšířeními.
- 12 nových karet: Lovci kožešin, Horský klášter, Sněžný průsmyk, Ledové jezero, Psí spřežení, Zimní tržiště, Vlci, Yeti, Mamut, krize Lavina, Polární záře a boss Ledový obr.
- Zima přichází každé 4. kolo: pole a pastviny rodí jen polovinu zlata, lovci kožešin, klášter, saně a zimní trh naopak dávají víc. Kartu ovlivněnou zimou poznáš podle ❄️.
- Na mapě se zvedne mlha nad Severem a karty Severu mají své místo v horách. V zimě mapu zasype sníh.
- Dvě nové události: Sněhová vánice a Vlčí stopy. Sever se může objevit i v rychlé hře a denní výzvě.

## Soubory
| Soubor | K čemu je |
|---|---|
| `index.html` | celá hra včetně kreseb karet |
| `manifest.webmanifest` | instalace jako aplikace |
| `sw.js` | offline režim, písmo a řízené aktualizace |
| `version.json` | číslo nejnovější verze a její novinky |
| `icon-*.png`, `apple-touch-icon.png` | ikony aplikace |
| `.nojekyll` | GitHub Pages servíruje soubory tak, jak jsou |
