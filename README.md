# Performance Coach

Persönlicher Fitness- & Ernährungstracker als installierbare Progressive Web
App (PWA). Reines HTML/CSS/JavaScript, kein Build-Tool, kein Backend — alle
Daten liegen ausschließlich im `localStorage` deines Browsers auf deinem
eigenen Gerät.

## Enthaltene Dateien

- `index.html` — Grundgerüst der App
- `style.css` — Design (Farben, Schriften, Layout)
- `app.js` — Datenmodell (Mahlzeiten, Trainingstage) & gesamte Logik
- `manifest.json` — PWA-Manifest (Name, Icons, Farben)
- `sw.js` — Service Worker für Offline-Betrieb
- `icons/` — App-Icons (192px & 512px)

## 1. Hosting über GitHub Pages

PWAs benötigen für die Installation auf dem iPhone eine **https-Adresse** —
GitHub Pages liefert das kostenlos.

### Schritt 1: Neues Repository erstellen

1. Gehe auf [github.com/new](https://github.com/new)
2. Vergib einen Namen, z. B. `performance-coach`
3. Wähle **Public** (bei privaten Repos ist GitHub Pages nur mit
   kostenpflichtigem Plan verfügbar)
4. Klicke **Create repository**

### Schritt 2: Dateien hochladen

Am einfachsten per Kommandozeile aus diesem Ordner heraus:

```bash
git init
git add .
git commit -m "Performance Coach PWA"
git branch -M main
git remote add origin https://github.com/<dein-username>/performance-coach.git
git push -u origin main
```

Alternativ: Im leeren Repository auf GitHub auf **uploading an existing
file** klicken und alle Dateien aus diesem Ordner per Drag & Drop hochladen.

### Schritt 3: GitHub Pages aktivieren

1. Im Repository auf **Settings** → **Pages** gehen
2. Unter **Build and deployment** → **Source** die Option **Deploy from a
   branch** wählen
3. Branch: **main**, Ordner: **/ (root)** — dann **Save**
4. Nach ein bis zwei Minuten ist die App erreichbar unter:
   `https://<dein-username>.github.io/performance-coach/`

## 2. Auf dem iPhone installieren

1. Öffne die obige Adresse in **Safari** auf dem iPhone (wichtig: Safari,
   nicht Chrome — nur Safari kann PWAs zum Homescreen hinzufügen)
2. Tippe auf das **Teilen-Symbol** (Quadrat mit Pfeil nach oben) in der
   unteren Menüleiste
3. Scrolle in der Liste nach unten und tippe auf **Zum Home-Bildschirm**
4. Vergib optional einen Namen (Vorschlag: „Performance Coach") und tippe
   auf **Hinzufügen**
5. Die App erscheint jetzt als eigenes Icon auf deinem Homescreen und
   startet beim Öffnen ohne Safari-Adressleiste (Vollbild-Modus)

Nach dem ersten Öffnen (mit Internetverbindung, damit der Service Worker und
alle Dateien einmal geladen werden) funktioniert die App **vollständig
offline** — auch im Flugmodus.

## 3. Aktualisieren

Wenn du später etwas an der App änderst:

```bash
git add .
git commit -m "Update"
git push
```

GitHub Pages aktualisiert die Seite automatisch nach wenigen Minuten. Da der
Service Worker die Dateien zwischenspeichert, kann es sein, dass du die App
einmal komplett schließen (aus der App-Übersicht wischen) und neu öffnen
musst, damit die neue Version geladen wird.

## Daten & Datenschutz

- Alle Einträge (Ernährung, Training, Körpergewicht) werden ausschließlich
  lokal im Browser-Speicher (`localStorage`) auf deinem Gerät abgelegt.
- Es gibt keine Server-Anbindung, keinen Account, keine Cloud-Synchronisation.
- Löschst du die App oder den Browser-Speicher, sind die Daten unwiderruflich
  weg — es lohnt sich, den generierten Report unter **Für Colin** gelegentlich
  zu sichern (z. B. per Copy in eine Notiz).
- Da die Daten pro Browser/Gerät gespeichert werden, siehst du auf einem
  anderen Gerät (z. B. am Laptop) nicht automatisch dieselben Einträge wie
  auf dem iPhone.
