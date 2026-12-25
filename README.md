# Hub-Rezepte

Text vom Android-Handy vollflächig auf einem Google Nest Hub anzeigen.

- `index.html`: Bedienseite fürs Handy (Chrome auf Android)
- `receiver.html`: Seite, die auf dem Nest Hub läuft

## Einrichtung

1. GitHub Pages einschalten: **Settings → Pages → Deploy from a branch**, Branch `main`, Ordner `/ (root)`.
   - Handy-Seite: https://kehlii.github.io/Nest-Hub-Rezept/
   - Receiver-Adresse: https://kehlii.github.io/Nest-Hub-Rezept/receiver.html
2. In der [Google Cast Developer Console](https://cast.google.com/publish) registrieren (einmalig 5 USD).
3. **Add New Application → Custom Receiver** wählen und die volle Adresse von `receiver.html` eintragen.
4. **Add New Device** wählen und die Seriennummer des Hubs eintragen. Warten, bis das Gerät als bereit angezeigt wird, dann den Hub neu starten.
5. `index.html` auf dem Handy in Chrome öffnen und unter **Einstellungen** die Application ID eintragen.
6. Text einfügen und **Auf dem Hub anzeigen** antippen. Handy und Hub müssen im selben WLAN sein.

Die App muss nicht veröffentlicht werden, solange nur registrierte Geräte sie nutzen.

## Textformat

- Zeilen mit `:` am Ende oder `# ` am Anfang werden Überschriften.
- Zeilen mit `- ` am Anfang werden Listenpunkte.
- Die Schrift wird so groß wie möglich gewählt. Passt der Text auch klein nicht, wird er in Seiten geteilt, die man am Handy umblättert.

Gespeicherte Rezepte liegen nur im Browser des Handys.

## Wenn der Hub nach einigen Minuten zurückspringt

In den Einstellungen **Hub wachhalten** einschalten und den Text neu senden. Das spielt eine lautlose Tonschleife ab und ist experimentell.
