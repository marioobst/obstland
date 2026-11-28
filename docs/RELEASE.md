# Obstland – 28. November 2026

## Umfang

Eigenes Aufbau-Puzzle, inspiriert von Gridlands Match-3-/Tag-/Nacht-Idee. Keine Dateien des Originals übernommen. Sechs-mal-sechs-Feld mit fünf Motiven, sieben Tage und Nächte bis zum Obstfest, vier Gebäude mit je drei Stufen, Gemütlich und Knifflig, Hinweisfunktion, Ketten, kostenlose Neumischung bei fehlenden Zügen. Maus, native Zeiger-Ziehbewegung, zwei Tipp-Auswahlen, Tastatur. Alle Nächte zugbasiert und jederzeit pausierbar. Musik entsprechend Marios Wunsch zunächst eingeschaltet; erste hörbare Ausgabe nach einer bewussten Spielaktion. Eigene Tages-/Nachtmelodie und Syntheseeffekte, keine Fremdaufnahmen.

Impressum, Datenschutz, Mario & Aik, Quellen, Fehlerseite, gemeinsame Fußzeile, alphabetisches Teilen und pfadbezogene Metadaten. Private Worker-Verbindung unter `/obstland`, kein öffentlicher Worker-Host.

## Beobachtete Prüfungen

- 13 automatisierte Regel-/Speichertests erfolgreich: deterministische spielbare Felder, Rasterkanten, unveränderte Eingaben, Ketten/Erträge, Phasen, Baukosten/Grenzen, Laternen/Wacht, früher Nachterfolg, Ende an Tag sieben, Herzverlust/Heilung, beschädigte/blockierte Speicher und ausschließlich eigener Schlüssel.
- Der heuristische Testspieler beendete 20 unterschiedliche Startzustände in beiden Spielarten bis zum Obstfest. Das ist eine technische Plausibilitätsprüfung, kein Beleg für perfekte Balance.
- Sechs statische HTML-Seiten geprüft: Canonical, OpenGraph, CSP-Hashes, lokale Dateien, eindeutige statische IDs, gemeinsamer Footer, alphabetisches Teilen, Assetbudget unter 2 MiB je Datei, keine Laufzeit-API. `workers_dev: false`, `preview_urls: false`.
- Integrierter ChatGPT-Browser: Desktop 1280 × 900, Tablet 768 × 1024, Handy 390 × 844 und 320 × 740. Kein horizontaler Überlauf. Auf 390 Pixeln liegen nach dem Start Spielfeld, Züge, Steuerknöpfe und Vorräte gemeinsam im sichtbaren Bereich. Der Kopf wird dafür beim Spielen kompakter.
- Einen tatsächlichen Tag über normale UI-Eingaben vollständig gespielt: zehn gültige Züge, 1.471 Punkte und der Bauabend. Die sichtbare Tippfunktion bestimmte die Züge; kein versteckter Zustand wurde verändert. Danach Hain, Brunnen, Wacht und Markt tatsächlich gebaut, die erste Nacht überstanden und den zweiten Morgen erreicht. 1.722 Punkte, vier Bau-Stufen und elf Tageszüge nach Neuladen über die freiwillige Speicherung wiederhergestellt.
- Native Zeiger-Ziehbewegung auf dem Feld löste eine weitere Kombination aus; Züge von elf auf zehn, 4er-Kettenreaktion. Kein echtes iOS-/Android-Touchgerät benutzt.
- Ton an/aus/erneut an über die sichtbaren Schaltflächen bedient. Web-Audio-Code und Browserkonsole geprüft; keine Fehler oder Warnungen während der Spielprüfung. Der Browser erzeugt den Klang lokal. Keine Behauptung einer Messung der physischen Lautsprecher oder eines vollständigen Hörtests.
- Teilen geöffnet: richtiger öffentlicher Pfad und Reihenfolge Bluesky, Facebook, Telegram, WhatsApp, X. Spiel pausierte und wurde bewusst fortgesetzt. Kein tatsächlicher Social-Versand und kein natives Betriebssystem-Teilen getestet.
- Freiwilliges Merken eingeschaltet, Runde nach Neuladen erfolgreich fortgesetzt, eigenen Speicher über die Oberfläche gelöscht. Nach erneutem Neuladen wurde keine Fortsetzen-Option mehr angeboten.
- Die Veröffentlichungspakete des Portals und der vier bestehenden eigenständigen Spiele mit gemeinsamem Sechs-Spiele-Footer ebenfalls erfolgreich geprüft. Bestehende Spielregeln und Toneinstellungen unverändert.

Bildbrief, genaue Prompts, Originale und Exporte: [ART.md](ART.md). Echte Browseransichten: [Desktop](desktop.jpg), [Handy](mobile.jpg).

## Veröffentlichung

Repository `marioobst/obstland`, Branch `main`, Build `npm run check`, Deployment `npx wrangler@4.169.0 deploy`, ausschließlich Cloudflare Workers. Vorschau-Zweig-Builds ausschalten. Spiel intern über `OBSTLAND` mit dem obst-party-Worker verbinden. Der tatsächliche automatische Build und die öffentliche Spieladresse werden nach dem Einrichten bis zum Ergebnis geprüft.

### Erfolgreiche Veröffentlichung

Das eigene öffentliche GitHub-Repository wurde vollständig übertragen und Datei für Datei mit der lokal geprüften Fassung verglichen. Der erste Workers-Build war erfolgreich (Version `01e40e50`). Vorschau-Zweig-Builds sind ausgeschaltet; produktive Worker-URL und Versionsvorschauen wurden im Dashboard als deaktiviert zurückgelesen. Der Portal-Pull-Request [#3](https://github.com/marioobst/obst-party/pull/3) wurde nach erfolgreichen abschließenden Prüfungen übernommen. Der automatische Produktions-Build des Portals war „Bereit“ (Version `220bbf5b`). Auf https://obst.party/obstland wurde tatsächlich gestartet und eine gültige Kombination gespielt: neun Züge übrig, 143 Punkte, richtiger öffentlicher Canonical, keine Konsolenfehler oder Warnungen. Die Portal-Karte und ihr 1200 Pixel breites Titelbild wurden öffentlich geladen. Dieser Nachweis-Commit prüft zusätzlich die automatische Folge-Veröffentlichung aus GitHub.
