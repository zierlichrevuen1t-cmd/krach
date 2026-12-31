# Krach! – Geräusche raten

[Jetzt spielen](https://krach-solo-8k3p.tealbroom64.chatgpt.site/)

Spielt mit einem gemeinsamen Handy oder über eine QR-Einladung mit zwei bis acht Handys im selben Raum. Die Website benötigt zum Laden eine Internetverbindung. Sie installiert keinen Offline-Cache.

## Spielvarianten

- **Freies Spiel** – Ein Handy, alle raten. Karten lassen sich überspringen, merken und ausblenden. „Zur vorigen Karte“ holt die übersprungene Karte zurück. Auch das Ausblenden lässt sich sofort rückgängig machen.
- **Teamspiel** – Pro Runde bekommt jedes Team eine Karte derselben Stufe. Die Personen in jedem Team wechseln automatisch. Bei einer Revanche läuft die Reihenfolge weiter. Über „Teamspiel“ lässt sich eine pausierte Partie fortsetzen oder der letzte Endstand ansehen.
- **Mehrere Handys** – Die Spielleitung lädt per Link oder QR-Code ein. Die Reihenfolge folgt dem Beitritt. Nur die aktive Person erhält die Karte. Bei ausreichend verfügbaren Karten sind die drei Stufen pro Person möglichst gleichmäßig verteilt. Alle zehn Wertungen sind im Raum sichtbar. Die Spielleitung kann Züge überspringen und den Raum schließen. Nach zehn Karten kann die Spielleitung eine Revanche mit denselben Handys starten. Der Stapel wird neu gemischt und der erste Zug wechselt. Ein Raum ist einschließlich aller Revanchen zwei Stunden ab Erstellung verfügbar. Abgelaufene Einträge werden bei der nächsten Raumerstellung bereinigt. Im selben Tab führt „Mehrere Handys“ zurück in den letzten offenen Raum. Nach jedem gewerteten Zug entfernt der Server die gespielte Karte aus dem Raum.

Über „?“ im Hauptmenü kann man die Regeln lesen und kurz üben. Der Stapel mischt 240 Standardkarten automatisch. Drei interne Gruppen mit je 80 Karten halten die Aufgaben vergleichbar. Eigene Karten spielen auf einem Gerät automatisch mit. Ist ein Begriff schon als Standardkarte vorhanden, kommt er nur einmal in die Auswahl. Die eigene Karte bleibt erhalten. Jede Standardkarte zeigt beim Aufdecken einen eigenen kurzen Tipp. Wer vormacht, darf auch eine andere Idee ausprobieren. Für „Elefant niest“ reicht „Elefant“ als Lösung.

## Daten

Jede Partie startet frisch gemischt. Der Kartenverlauf existiert nur während des Spiels im Arbeitsspeicher. Beim Neuladen wird neu gemischt. Favoriten, ausgeblendete und eigene Karten, Einstellungen, Punkte und das letzte Teamspiel bleiben ohne gespielte Begriffe erhalten. Unter „Statistik“ kann man eine Sicherung übertragen. Beim Laden älterer Sicherungen wird der Kartenverlauf verworfen. Unter „Meine Karten“ enthält ein geteiltes Paket nur die eingeblendeten eigenen Begriffe. Ein Paket fügt neue Karten hinzu und überschreibt keinen Spielstand. „Mehrere Handys“ verwendet nur Standardkarten und zählt separat. Die Aufgaben werden vor Ort vorgemacht. Mikrofon oder Kamera sind im Spiel nicht erforderlich.

## Stapel pflegen

Die Wortliste enthält auch frühere und ungenutzte Begriffe. Nur die 240 ausgewählten Karten kommen ins Spiel. Die Zahlen in `src/deck.js` verweisen auf feste Positionen in der Wortliste in `src/index.html`. Behalte diese Positionen bei, damit Favoriten, ausgeblendete Karten und offene Räume ihre Bedeutung behalten. `featured` bestimmt die aktiven Karten. `soundGroups` hält akustisch verwandte Karten nach Möglichkeit auseinander. `cues` enthält die kurzen Spielideen. Titel haben höchstens drei Wörter, Tipps höchstens 40 Zeichen. Vor dem Hinzufügen einer Karte prüfen, ob schon eine andere mit demselben Geräusch oder derselben Lösung erraten werden kann.

## Entwicklung

Node.js 24 und zip werden benötigt. Mit `node scripts/build.mjs` den Worker bauen, danach `npm test` ausführen. Mit `node scripts/dev.mjs` die lokale Vorschau starten. Die lokale Vorschau nutzt eine separate SQLite-Datenbank im Arbeitsspeicher. Die `index.html` im Hauptverzeichnis des GitHub-Projekts entsteht mit `node scripts/build.mjs --html`. Beim Öffnen dieser Datei führt „Mehrere Handys“ zum veröffentlichten Spiel mit Raumserver. Für die Veröffentlichung ist die D1-Bindung DB mit den Migrationen aus drizzle erforderlich. Der QR-Code wird lokal mit der JavaScript-Bibliothek von Kazuhiko Arase aus qrcode-terminal erzeugt. Hinweise im Quellcode und in src/QR-LICENSE.
