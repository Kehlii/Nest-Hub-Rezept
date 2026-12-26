# Nest-Hub-Rezept

Text vom Android-Handy vollflächig auf einem Google Nest Hub anzeigen.

- `index.html`: Bedienseite fürs Handy (Chrome auf Android)
- `receiver.html`: Anzeige, die auf dem Nest Hub läuft

## Einrichtung

1. GitHub Pages einschalten: **Settings → Pages → Deploy from a branch**, Branch `main`, Ordner `/ (root)`.
2. https://kehlii.github.io/Nest-Hub-Rezept/ auf dem Handy in Chrome öffnen.
3. Text einfügen, **Auf dem Hub anzeigen** antippen und den Hub auswählen. Handy und Hub müssen im selben WLAN sein.

## Textformat

- Zeilen mit `:` am Ende oder `# ` am Anfang werden Überschriften.
- Zeilen mit `- ` am Anfang werden Listenpunkte.
- Die Schrift wird so groß wie möglich gewählt. Passt der Text auch klein nicht, wird er in Seiten geteilt, die man am Handy umblättert.

Gespeicherte Rezepte liegen nur im Browser des Handys.

## Wie es funktioniert

Standardmäßig startet die App [DashCast](https://github.com/stestagg/dashcast), einen fremden, öffentlich registrierten Cast-Empfänger. Er lädt `receiver.html`; der Text steckt in der Adresse hinter dem `#`. Der Text geht dadurch an DashCast, aber nicht an GitHub.

## Optional: eigener Empfänger

Falls DashCast ausfällt oder die Anzeige zu früh verschwindet:

1. In der [Google Cast Developer Console](https://cast.google.com/publish) registrieren (einmalig 5 USD).
2. **Add New Application → Custom Receiver** mit `https://kehlii.github.io/Nest-Hub-Rezept/receiver.html` anlegen.
3. **Add New Device** mit der Seriennummer des Hubs wählen, warten, bis er bereit ist, und ihn neu starten.
4. Die Application ID auf der Handy-Seite unter **Einstellungen** eintragen. Dort lässt sich dann auch **Hub wachhalten** einschalten.
