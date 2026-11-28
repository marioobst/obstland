# Obstland

**Ein kleines Dorf. Dein großes Obstglück.** Ein eigenständiges Aufbau-Puzzle von Mario & Aik, inspiriert von der Verbindung aus Dreierkombinationen, Dorfaufbau und Tag-/Nachtwechsel in [Gridland](https://gridland.doublespeakgames.com/) von doublespeak games. Keine Code-, Bild-, Musik- oder Leveldateien aus Gridland kopiert. Original: [doublespeakgames/gridland](https://github.com/doublespeakgames/gridland).

Öffentliche Adresse: **https://obst.party/obstland**. Eigenes Repository: **https://github.com/marioobst/obstland**. Ausschließlich Cloudflare Workers; keine öffentliche Worker- oder Versionsadresse. Die Spielhalle bindet `obstland` intern als `OBSTLAND` ein.

## Spielen

Ein Sechs-mal-sechs-Feld, fünf klar unterscheidbare Symbole und sieben Tage bis zum Obstfest. Benachbarte Felder tauschen, drei oder mehr gleiche Symbole auflösen. Nachrutschende Gruppen zählen mit; ungültige Züge kosten nichts. Ohne mögliche Züge wird das Feld kostenlos neu aufgebaut. Eine kostenfreie Hinweisfunktion zeigt eine mögliche Kombination.

Tagsüber gibt es zehn Züge plus je einen pro Brunnenstufe. Obst, Holz, Wasser und Laternen füllen die Vorräte. Abends werden Gebäude bis Stufe drei gebaut: Hain bringt jeden Morgen vier Früchte je Stufe, Brunnen gibt mehr Tageszüge und heilt morgens ein Herz, Wacht bringt nachts zwei Punkte je Stufe und Zug, Markt erhöht alle Kombinationen um 25 Prozent je Stufe.

Nachts gibt es höchstens sechs Züge, aber keine Uhr. Jede aufgelöste Frucht, Holz und Wasser bringt einen Nachtpunkt; jede Laterne drei. Bis zu zwei gelagerte Laternen helfen je Zug zusätzlich mit je zwei Punkten. Ziel: `14 + Tag × 3` in Gemütlich, `22 + Tag × 4` in Knifflig. Das Ziel beendet die Nacht auch vorzeitig. Für je sieben fehlende Punkte verliert das Dorf ein Herz. Start mit sechs Herzen. Nach sieben überstandenen Nächten folgt das Obstfest. Kein Echtzeitkampf, keine Anmeldung, kein Mehrspielermodus.

Finger: zwei Nachbarn antippen oder ein Feld wischen. Maus ebenso. Tastatur: Tab zum Feld, Pfeiltasten zum Nachbarn, Enter/Leertaste markieren und einen Nachbarn wählen. P/Escape pausiert. Menüs, Fensterwechsel und ausgeblendete Seite pausieren; Fortsetzen ist bewusst.

## Ton

Auf Marios ausdrücklichen Wunsch **standardmäßig an**. Web Audio startet hörbar erst nach dem Startknopf oder einer anderen bewussten Spielaktion; Browser können Autoplay weiter beschränken. Eine eigene Tagesmelodie, ruhigere Nachtmelodie, leise Begleitung und Effekte für Auswahl, Ketten, Bauen und Phasenwechsel entstehen aus Oszillatoren. Keine Aufnahmen oder Fremdmusik. Ton lässt sich jederzeit über die Kopfzeile ausschalten. Pause, Menü, Hintergrund und Verlassen stoppen Musik und Audioausgabe. Die Einstellung bleibt nur in der Sitzung.

## Lokal entwickeln

Node.js 22 oder neuer, keine npm-Abhängigkeiten.

```sh
npm run check
npm run preview
```

Standalone-Vorschau: http://127.0.0.1:8789/obstland. Die gemeinsame Vorschau aus dem obst-party-Repository kann ebenfalls alle privaten Spielpfade lokal abbilden. `dist/` wird erzeugt und ist ignoriert.

- `engine.mjs`: deterministische Regeln, Felder, Ketten, Ressourcen, Phasen und Gebäude.
- `app.mjs`: normale UI-Eingaben, Animationen, Dialoge, freiwillige Speicherung.
- `sound.mjs`: lokale eigene Syntheseklänge und Musik.
- `art.mjs`, `fruits.mjs`: eigene SVG-Zeichnungen und wiederverwendete eigene Fruchtbibliothek.
- `storage.mjs`: abgesicherter Spielstand unter einem eigenen Schlüssel.
- `build.mjs`, `check.mjs`: sechs statische Seiten, Metadaten, CSP-Hashes, lokale Dateien und Sicherheitskonfiguration.
- `pages.mjs`: Impressum, Datenschutz, Mario & Aik, Quellen.
- `docs/ART.md`, `docs/RELEASE.md`: Bildherkunft/Prompts und tatsächlich beobachtete Prüfungen.

## Daten und Quellen

Keine Cookies, Tracker, externen Schriftarten, API oder Besucherkennung. Spielzüge bleiben lokal. Nur nach ausdrücklich gewähltem „Mein Dorf merken“ wird der aktuelle Zustand unter `obstland-village-v1` in localStorage gespeichert. Enthalten sind Spielfeld, Zufallszustand, Spielart, Tag/Phase, Züge, Herzen, Vorräte, Gebäude, Punkte und Nachtfortschritt; keine persönliche Identität oder Zuggeschichte. Ausschalten/Löschen betrifft nur diesen Schlüssel, andere Spiele bleiben erhalten. Blockierter Speicher verhindert das Spielen nicht.

Alle HTML-Seiten enthalten den gemeinsamen Footer, alphabetisches Teilen, eigenen Canonical und OpenGraph. Bilder werden erst vom gleichen Ursprung geladen; Social-Dienste erst beim bewussten Öffnen ihres Links. Die Mario-&-Aik-Bilder stammen aus der eigenen Obstgartenwache-Serie und stellen erfundene Szenen dar. Sie zeigen keinen echten Mehrspielermodus.

Der eigene Code steht unter MIT. [Bild- und Quellenhinweise](ASSET-LICENSE.md). GitHub dokumentiert Code, Quellen und öffentliche Adressen, keine Besucher oder einzelnen Runden. Fremde Entwickler erhalten keine automatischen Nachrichten.

## Automatisch veröffentlichen

GitHub-Repository `marioobst/obstland`, Produktionsbranch `main`, Stamm `/`, Build `npm run check`, Deployment `npx wrangler@4.169.0 deploy`. Bestehende GitHub-Installation und bestehendes Workers-Build-Token weiterverwenden. **Builds für Vorschau-Zweige ausschalten**, `workers_dev: false`, `preview_urls: false`, Observability aus. Keine Geheimnisse in Git. Vollständige geprüfte Änderungen übernehmen, automatischen Produktions-Build bis „Bereit“ verfolgen und die öffentliche Spieladresse prüfen.

Die gemeinsame Fußzeile wird in den anderen Spielen synchron gehalten. Der eigene Projektordner und seine Git-Metadaten sind im Portal-Repository ignoriert.
