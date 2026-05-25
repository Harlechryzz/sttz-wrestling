# StorytellerZ Wrestling – Prototype

Ein klickbarer UI-Prototyp für:
- Start, Matchcard, Roster, Titel, News, Stats, Admin-Form.

## Lokal starten

```bash
python3 -m http.server 4173
```

Dann im Browser öffnen: `http://localhost:4173`

## Assets hochladen

1. Lege dein offizielles Logo in `assets/logo.png`.
2. Optional weitere Bilder in `assets/` (z. B. `fight-night-banner.jpg`).
3. Passe bei Bedarf Bildpfade in `index.html` an.

## Hosting (kostenlos, einfach)

### Option A: Vercel
1. Repo zu GitHub pushen.
2. Auf vercel.com importieren.
3. Framework: `Other` (statische Seite).
4. Deploy klicken.

### Option B: Netlify
1. Repo zu GitHub pushen.
2. Auf netlify.com „Add new site from Git".
3. Build command leer lassen, Publish directory `.`.
4. Deploy.

## Nächster Schritt
- Umstieg auf Next.js + Supabase für echte Datenbank, Login und Live-Updates.
