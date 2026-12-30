# KRACH!

Geräusche mit Mund und Körper vormachen, ohne Wörter und Gesten. Für ein gemeinsames Handy.

* **Freies Spiel** – Alle raten. Überspringen zieht sofort eine andere Karte.
* **Teamspiel** – 2 bis 4 Teams spielen 3, 5 oder 7 Runden. Jedes Team erhält pro Runde einen Versuch. Ein Treffer gibt einen Punkt. Passen beendet den Zug ohne Punkt. Bei Gleichstand teilen sich die besten Teams den Sieg.

## Start

Öffne index.html oder stelle den Projektordner auf einem Webserver bereit. Die 1.500 Karten und die gesamte Spiellogik sind in der HTML-Datei enthalten. Der Kartenverlauf wird lokal im Browser gespeichert. Der aktuelle Zug und die Punkte bleiben im selben Tab erhalten, sofern Browserspeicher verfügbar ist.

Die unveränderte frühere Fassung liegt in original.html.

## Tests

Mit Node.js im Projektordner `node test.cjs` ausführen. Die Tests prüfen alle Kombinationen von Teamzahl und Rundenzahl, Siege, Gleichstände, Kartenwechsel, Neuladen und Revanchen.

## Korrekturen beim Spielen

Im freien Spiel holt „Zur vorigen Karte“ die zuletzt übersprungene Karte zurück, solange das Handy noch nicht weitergegeben wurde.

Im Teamspiel könnt ihr eigene Namen eintragen oder die Vorschläge übernehmen. Vor dem Aufdecken der nächsten Karte und am Spielende lässt sich der letzte Treffer zurücknehmen oder nachtragen. Das Ergebnis wird sofort neu berechnet.

[Jetzt spielen](https://krach-solo-8k3p.tealbroom64.chatgpt.site/?v=11)
