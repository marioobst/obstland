# Obstland – Bildherkunft

Erstellt am 28. November 2026 mit dem **integrierten Imagegen-Werkzeug**. Keine CLI/API-Ausweichlösung und keine Bilder aus fremden Spiel-Repositories. Beide Bilder wurden eigens für Obstland generiert. Die bestehenden eigenen Obstgartenwache-/OBST-’n-PLOPP-Cover wurden nur zur visuellen Einordnung angesehen und nicht als Bildeingaben an das Werkzeug übergeben.

## Dateien und Prüfung

| Datei | Größe | Bytes | Verwendung |
| --- | --- | --- | --- |
| `assets/cover.jpg` | 1200 × 630 | 465935 | Spielkarte und OpenGraph |
| `assets/landscape.jpg` | 1672 × 941 | 414459 | Ruhiger Landschaftshintergrund |

Beide finalen JPEGs wurden nach dem Export visuell geöffnet und geprüft. Das Cover zeigt den korrekt geschriebenen Titel **OBSTLAND**, Obstbäume, ein kleines Dorf, Brunnen und einen freundlichen Igel. Das Panorama enthält keine Schrift, Figuren oder Benutzeroberfläche; der große ruhige Himmel und die niedrigen Gebäude lassen Platz für das echte Spiel. Es handelt sich um Illustrationen und **nicht um Spiel-Screenshots**.

Die Original-PNGs bleiben außerhalb des Repositories erhalten:

- Cover: `/Users/mvwbro/.codex/generated_images/01a221bd-7159-7641-b960-5d1f6e3b9d06/exec-94052113-e327-4ffe-b6db-99507d6e81c0.png`, 1544 × 1019.
- Panorama: `/Users/mvwbro/.codex/generated_images/01a221bd-7159-7641-b960-5d1f6e3b9d06/exec-c2b13c54-a315-4934-9381-69538a5a99e2.png`, 1672 × 941.

Export mit dem macOS-Werkzeug `sips`: Cover JPEG-Qualität 84, auf 1200 × 630 reskaliert; die vom Generator gelieferte 1544-×-1019-Proportion wurde dabei auf das verlangte Vorschauformat angepasst. Panorama unveränderte Pixelmaße, JPEG-Qualität 83. Keine inhaltliche Nachbearbeitung, keine montierten Fremdbilder. Die Asset-Lizenzhinweise des Projekts gelten gesondert vom Quellcode.

## Vollständiger Cover-Prompt

```text
Use case: illustration-story
Asset type: original illustrated cover for the browser game Obstland on obst.party, wide landscape 1.905:1 framing, suitable for 1200 x 630 social preview.
Primary request: A high quality, charming hand-painted storybook game cover of a small orchard village transitioning softly from golden afternoon at left to magical indigo evening at right. Rolling orchard hills, apple and pear trees full of fruit, a handful of tiny welcoming timber houses, a little well, baskets of fruit, warm lanterns, and a friendly tiny hedgehog visiting the lower foreground. Make the scene rich and polished yet clear at thumbnail size.
Composition: prominent centered title in upper third, village and orchards below, graceful leafy branches frame corners, airy sky around title. No hard split between day and night; a beautiful gradual lighting transition. Fruit is integral to the orchard setting. Coherent soft painterly materials, tactile wood, foliage, gentle atmospheric depth.
Text (verbatim): "OBSTLAND". Exact uppercase spelling O B S T L A N D, large warm ivory dimensional storybook lettering with a subtle dark green shadow, very legible. No subtitle and no other text.
Palette and mood: fresh orchard greens, golden honey sunlight, rose accents, twilight blue and amber lanterns. Warm, playful, premium, family friendly. Avoid scary creatures, copied characters, watermarks, logos, UI, grids or tile boards. No identifiable real people.
```

## Vollständiger Panorama-Prompt

```text
Use case: illustration-story
Asset type: text-free background panorama for the original browser game Obstland on obst.party, landscape format at least 1536 pixels wide and 900 pixels tall.
Primary request: A peaceful orchard valley in warm afternoon light, drawn as an exceptionally polished hand-painted storybook game landscape. Soft rolling hills of apple and pear orchards stretch toward a distant blue-green horizon; a few tiny timber cottages and a little well nestle along the very bottom edge, with a few warm lanterns under fruit-tree branches at the outer corners.
Composition: Wide airy quiet sky occupies the top 65 percent of image, a gentle gradient of blue to pale golden light with only a few soft thin clouds. Orchard hills occupy the lower 30 percent. Small buildings are entirely below the bottom 15 percent. Keep the center and upper areas extremely calm and low contrast because the real gameplay UI will be placed over them. No central focal character or tall foreground object, no busy trees reaching into the center. Layered painterly depth, tactile foliage and tiny warm details only at the edges and low ground.
Mood and palette: Fresh orchard green, golden honey accents, serene blue sky, cozy and welcoming. Related in spirit to a lush orchard-village storybook illustration, mature high quality rather than clipart.
Constraints: No text, no logo, no watermark, no interface, no puzzle grid, no icons, no characters, no simulated screenshot. Original environment design only.
```

Bei beiden Aufrufen: `transparent_background: false`, keine Referenzbilder und keine Einbeziehung früherer Gesprächsbilder.

