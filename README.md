# Demo-Website-Vorlage

Eine fertige, responsive Business-Website (Hero, Leistungen, Über uns, Referenzen/Galerie, Testimonials, Preise, FAQ, Kontaktformular, Footer) mit Dark/Light-Mode.

## Für einen neuen Kunden anpassen

Öffne **`config.js`** und ändere dort Firmenname, Texte, Farben, Leistungen, Preise usw. Das ist die einzige Datei, die pro Kunde bearbeitet werden muss – HTML/CSS/JS bleiben unverändert.

Beispiel: Firmenname und Hero-Text in 2 Sätzen austauschen:

```js
companyName: "Bäckerei Schmidt",
hero: {
  heading: "Frisches Brot, jeden Tag neu gebacken",
  subheading: "Handwerksbäckerei mit Tradition seit 1985 – täglich frisch für Sie.",
  ...
}
```

## Lokal ansehen

```bash
python3 -m http.server 8000
# dann im Browser: http://localhost:8000
```

Keine Build-Tools, kein Backend nötig – reines HTML/CSS/JS, lässt sich auf jedem Webspace (auch statisch, z.B. Netlify/GitHub Pages) hosten.
