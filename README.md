# Für Vicki — Advent 2026

Privater Handy-Adventskalender: 24 Türchen am Weg, Datumssperre (Europe/Vienna). Hinter jedem Türchen: erst eine Quizfrage rund um Advent und Weihnachten (verrät nichts über das Geschenk), dann auspacken, dann der Brief in den Farben des Geschenks.

## Starten

```bash
npm install
npm run dev
```

## Vorschau (nur für dich)

Öffne:

```
http://localhost:3000/api/preview?s=kerze-2026&date=2026-12-01
```

Oben erscheint eine Datumsleiste. Unter `/druck` liegen die 24 QR-Codes zum Ausschneiden, mit `node scripts/qr.mjs` landen sie als PNG im Ordner `qr/`.

Die QR-Codes zeigen auf `NEXT_PUBLIC_SITE_URL` (lokal in `.env.local`). Setze außerdem `PREVIEW_SECRET` vor dem Deploy (siehe `.env.example`).

## Inhalte

Alles steht in `src/content/days.ts`. Tage tauschen: nur die Zahl bei `day` ändern, der `token` bleibt beim Päckchen.

## Für Vicki

Sie öffnet die Startseite oder scannt den QR auf dem Päckchen. Ohne Vorschau-Cookie gilt das echte Wiener Datum.
