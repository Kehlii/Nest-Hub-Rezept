# Nest-Hub-Rezept

Text vom Android-Handy vollflächig auf einem Google Nest Hub anzeigen.

- `index.html`: Bedienseite fürs Handy (Chrome auf Android)
- `receiver.html`: Anzeige, die auf dem Nest Hub läuft
- `kochen.js`: Zeiterkennung und Mengenumrechnung

## Einrichtung

1. GitHub Pages einschalten: **Settings → Pages → Deploy from a branch**, Branch `main`, Ordner `/ (root)`.
2. https://kehlii.github.io/Nest-Hub-Rezept/ auf dem Handy in Chrome öffnen.
3. Text einfügen, **Auf dem Hub anzeigen** antippen und den Hub auswählen. Handy und Hub müssen im selben WLAN sein.

## Rezepte eingeben

- **Zutaten** stehen auf dem Hub in einer Leiste am rechten Rand, **Schritte oder Text** links davon. Der Pfeil oben rechts am Hub blendet die Zutaten aus und wieder ein.
- Ein komplettes Rezept kann ins Textfeld eingefügt werden. Mit den Überschriften `Zutaten` und `Zubereitung` wird es automatisch aufgeteilt.
- **Schritte einzeln anzeigen** zeigt immer nur einen Schritt; weiter geht es mit Pfeilen oder Wischen. Ausgeschaltet erscheint der ganze Text.
- Geblättert wird direkt am Hub. Über DashCast kann das Handy nicht mitblättern, und für jedes neue Rezept wird der Hub neu ausgewählt.
- Als Schritt zählt eine nummerierte Zeile (`1. …`). Ohne Nummern zählt jeder Absatz, ohne Leerzeilen jede Zeile.
- Zeilen mit `:` am Ende oder `# ` am Anfang werden Überschriften, Zeilen mit `- ` Listenpunkte.
- Die Schrift wird so groß wie möglich gewählt. Zu langer Text wird in Seiten geteilt.

**Rezept speichern** legt das Rezept unter **Meine Rezepte** ab, zunächst nur im Browser des Handys.

## Koch-Cockpit am Hub

- **Timer aus dem Text**: Erkannte Zeiten wie `20 Minuten`, `1 Stunde 30 Minuten` oder `eine halbe Stunde` sind umrandet. Antippen startet den Timer, bei `10–12 Minuten` mit dem kleineren Wert.
- **Eigene Timer** über das Uhr-Symbol. Bis zu sechs laufen gleichzeitig; Antippen öffnet Pause, +1 Min und Löschen.
- **Portionen**: − und + rechnen die Mengen am Zeilenanfang der Zutaten um. Grundlage ist eine Zeile wie `für 4 Personen:`, sonst wird mit Faktoren gerechnet. Mengen und Zeiten im Text bleiben unverändert.
- **Abhaken**: Zutat antippen.

Timer laufen nur, solange die Seite auf dem Hub angezeigt wird. Wird das Casten beendet, klingelt nichts.

## Heller Modus

Der runde Knopf mit Sonne oder Mond schaltet um. Der Hub übernimmt die Einstellung vom Handy, bis dort selbst umgeschaltet wurde; danach behält er seine eigene.

## GitHub-Sicherung

1. [Privates Repository](https://github.com/new?name=meine-rezepte&visibility=private) anlegen.
2. [Fine-grained Token](https://github.com/settings/personal-access-tokens/new?name=Hub-Rezepte&contents=write) erstellen: **Only select repositories** mit nur diesem Repository, Berechtigung **Contents: Read and write**.
3. Beides auf der Handy-Seite unter **Einstellungen → GitHub-Sicherung** eintragen.

Die Rezepte liegen dann in `rezepte.json`. Offline gemachte Änderungen werden später nachgeholt. Wird dasselbe Rezept auf zwei Geräten geändert, gilt die zuletzt gesicherte Fassung; ältere stehen im Verlauf auf GitHub.

Der Token liegt im Browser und wird nur an GitHub gesendet. Andere Seiten unter derselben Adresse (`kehlii.github.io`) könnten ihn lesen, dort also nur Eigenes veröffentlichen.

## Wie es funktioniert

Standardmäßig startet die App [DashCast](https://github.com/stestagg/dashcast), einen fremden, öffentlich registrierten Cast-Empfänger. Er lädt `receiver.html`; der Text steckt in der Adresse hinter dem `#`. Der Text geht dadurch an DashCast, aber nicht an GitHub.

## Optional: eigener Empfänger

Damit lassen sich Handy und Hub gleichzeitig bedienen. Hilft auch, falls DashCast ausfällt.

1. In der [Google Cast Developer Console](https://cast.google.com/publish) registrieren (einmalig 5 USD).
2. **Add New Application → Custom Receiver** mit `https://kehlii.github.io/Nest-Hub-Rezept/receiver.html` anlegen.
3. **Add New Device** mit der Seriennummer des Hubs wählen, warten, bis er bereit ist, und ihn neu starten.
4. Die Application ID auf der Handy-Seite unter **Einstellungen → Cast-Einstellungen** eintragen. Dort lässt sich dann auch **Hub wachhalten** einschalten.

## Schrift

Figtree, SIL Open Font License (siehe `fonts/LICENSE.txt`).
