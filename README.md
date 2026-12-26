# Nest-Hub-Rezept

Text vom Android-Handy vollflächig auf einem Google Nest Hub anzeigen.

- `index.html`: Bedienseite fürs Handy (Chrome auf Android)
- `receiver.html`: Anzeige, die auf dem Nest Hub läuft

## Einrichtung

1. GitHub Pages einschalten: **Settings → Pages → Deploy from a branch**, Branch `main`, Ordner `/ (root)`.
2. https://kehlii.github.io/Nest-Hub-Rezept/ auf dem Handy in Chrome öffnen.
3. Text einfügen, **Auf dem Hub anzeigen** antippen und den Hub auswählen. Handy und Hub müssen im selben WLAN sein.

## Rezepte eingeben

- **Zutaten** stehen auf dem Hub in einer Leiste am rechten Rand, **Schritte oder Text** links davon.
- Ein komplettes Rezept kann ins Textfeld eingefügt werden. Mit den Überschriften `Zutaten` und `Zubereitung` wird es automatisch aufgeteilt.
- **Schritte einzeln anzeigen** zeigt immer nur einen Schritt; weiter geht es mit den Pfeilen am Handy oder am Hub (antippen oder wischen). Über DashCast erfährt das Handy nicht, wenn am Hub geblättert wurde. Ausgeschaltet erscheint der ganze Text.
- Als Schritt zählt eine nummerierte Zeile (`1. …`). Ohne Nummern zählt jeder Absatz, ohne Leerzeilen jede Zeile.
- Zeilen mit `:` am Ende oder `# ` am Anfang werden Überschriften, Zeilen mit `- ` Listenpunkte.
- Die Schrift wird so groß wie möglich gewählt. Zu langer Text wird in Seiten geteilt.

**Rezept speichern** legt das Rezept unter **Meine Rezepte** ab. Gespeicherte Rezepte liegen nur im Browser des Handys und gehen verloren, wenn dessen Websitedaten gelöscht werden.

## Wie es funktioniert

Standardmäßig startet die App [DashCast](https://github.com/stestagg/dashcast), einen fremden, öffentlich registrierten Cast-Empfänger. Er lädt `receiver.html`; der Text steckt in der Adresse hinter dem `#`. Der Text geht dadurch an DashCast, aber nicht an GitHub.

## Optional: eigener Empfänger

Falls DashCast ausfällt oder die Anzeige zu früh verschwindet:

1. In der [Google Cast Developer Console](https://cast.google.com/publish) registrieren (einmalig 5 USD).
2. **Add New Application → Custom Receiver** mit `https://kehlii.github.io/Nest-Hub-Rezept/receiver.html` anlegen.
3. **Add New Device** mit der Seriennummer des Hubs wählen, warten, bis er bereit ist, und ihn neu starten.
4. Die Application ID auf der Handy-Seite unter **Einstellungen** eintragen. Dort lässt sich dann auch **Hub wachhalten** einschalten.

## Schrift

Figtree, SIL Open Font License (siehe `fonts/LICENSE.txt`).
