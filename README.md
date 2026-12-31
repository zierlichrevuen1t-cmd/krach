# Krach! – Geräusche raten

[Jetzt spielen](https://krach-solo-8k3p.tealbroom64.chatgpt.site/)

Spielt mit einem gemeinsamen Handy oder über eine QR-Einladung mit zwei bis acht Handys im selben Raum. Die Website benötigt zum Laden eine Internetverbindung. Sie installiert keinen Offline-Cache.

## 480 Geräusche zum Raten

Tippe unter dem Titel auf **Auswahl ändern**. Ohne Filter spielt ihr sofort mit dem ganzen Stapel. Für eine erste Runde mit Kindern eignet sich „Leicht“ mit „Tiere“ und „Natur & Wetter“. Wer das Spiel schon kennt, kann „Nur neue Karten“ wählen. Zum Beispiel könnt ihr eine Klapperschlange, eine Fahrradkette, die abspringt, oder eine hustende Hexe vormachen. Bei einer Szene wie „Ente mit Schluckauf“ sollen beide Geräusche zu erkennen sein.

- **Stapel** – 240 Klassiker, 240 neu ausgewählte Begriffe, alle Karten, Favoriten oder eigene Karten.
- **Schwierigkeit** – Je 160 Standardkarten in Leicht, Mittel und Knifflig. Pro Thema und Stufe sind mindestens zehn Standardkarten enthalten.
- **Themen** – Tiere, Natur & Wetter, Unterwegs, Zu Hause, Essen & Trinken, Körper & Gefühle, Musik & Bühne, Technik & Alltag, Sport & Spiele sowie Film & Fantasie. Kombiniert sie frei. Die Zahl auf dem Bestätigungsknopf zeigt, wie viele passende Karten verfügbar sind.
- **Meine Karten** – Durchsucht alle Standardkarten, markiert Favoriten oder blendet Begriffe aus. Eigene Karten zählen als Mittel, haben kein Thema und werden ohne Themenfilter auf einem Gerät mitgemischt. Ist ein Begriff schon als Standardkarte vorhanden, kommt er nur einmal in die Auswahl. Die eigene Karte bleibt erhalten.

## Spielvarianten

- **Freies Spiel** – Ein Handy, alle raten. Karten lassen sich überspringen, merken und ausblenden. „Zur vorigen Karte“ holt die übersprungene Karte zurück. Auch das Ausblenden lässt sich sofort rückgängig machen.
- **Teamspiel** – Pro Runde bekommt jedes Team eine Karte derselben Stufe. Die Personen in jedem Team wechseln automatisch. Bei einer Revanche läuft die Reihenfolge weiter. Über „Teamspiel“ lässt sich eine pausierte Partie fortsetzen oder der letzte Endstand ansehen.
- **Mehrere Handys** – Die Spielleitung lädt per Link oder QR-Code ein. Die Reihenfolge folgt dem Beitritt. Nur die aktive Person erhält die Karte. Bei ausreichend verfügbaren Karten sind die drei Stufen pro Person möglichst gleichmäßig verteilt. Alle zehn Wertungen sind im Raum sichtbar. Die Spielleitung kann Züge überspringen und den Raum schließen. Nach zehn Karten kann die Spielleitung eine Revanche mit denselben Handys starten. Der Stapel wird neu gemischt und der erste Zug wechselt. Ein Raum ist einschließlich aller Revanchen zwei Stunden ab Erstellung verfügbar. Abgelaufene Einträge werden bei der nächsten Raumerstellung bereinigt. Im selben Tab führt „Mehrere Handys“ zurück in den letzten offenen Raum. Nach jedem gewerteten Zug entfernt der Server die gespielte Karte aus dem Raum.

Über „?“ im Hauptmenü könnt ihr kurz üben. Beim Raten zählt der Kern des Begriffs. Auf der Karte steht nur die Aufgabe. Das Spiel trennt ähnliche Geräusche nach Möglichkeit und verteilt bei ungleichen Stapeln die Schwierigkeitsstufen im freien Spiel über die Partie. Im Teamspiel bleibt die Auswahl einer pausierten Partie erhalten. Bei einer direkten Revanche bevorzugt das Spiel noch nicht verwendete Karten. Das funktioniert, solange die Seite auf dem Spielgerät bzw. bei der Spielleitung geöffnet bleibt.

## Daten

Jede Partie startet frisch gemischt. Der Kartenverlauf existiert nur während des Spiels im Arbeitsspeicher. Beim Neuladen wird neu gemischt. Favoriten, ausgeblendete und eigene Karten, Einstellungen, Punkte und das letzte Teamspiel bleiben ohne gespielte Begriffe erhalten. Unter „Statistik“ kann man eine Sicherung übertragen. Beim Laden älterer Sicherungen wird der Kartenverlauf verworfen. Unter „Meine Karten“ enthält ein geteiltes Paket nur die eingeblendeten eigenen Begriffe. Ein Paket fügt neue Karten hinzu und überschreibt keinen Spielstand. „Mehrere Handys“ verwendet nur Standardkarten und zählt separat. Die Aufgaben werden vor Ort vorgemacht. Mikrofon oder Kamera sind im Spiel nicht erforderlich.

## Stapel pflegen

Die Wortliste enthält auch frühere und ungenutzte Begriffe. Nur die 480 ausgewählten Karten kommen ins Spiel. Die Zahlen in `src/deck.js` verweisen auf feste Positionen in der Wortliste in `src/index.html`. Behalte diese Positionen bei, damit Favoriten, ausgeblendete Karten und offene Räume ihre Bedeutung behalten. `topics` bestimmt die aktiven Karten und ihre Stufe. Die Reihenfolge der Themen bleibt für gespeicherte Filter stabil. `featured` und die Stufen für den Server werden daraus abgeleitet. `classics` enthält die ursprünglichen 240 Karten. `soundGroups` hält akustisch verwandte Karten nach Möglichkeit auseinander. Titel haben höchstens drei Wörter und 25 Zeichen. Bei einer Präzisierung des Titels die bisherige Bezeichnung unter `previousTitles` für die Dublettenprüfung erhalten. Bei kombinierten Szenen müssen beide Geräusche erkennbar sein. Varianten mit identischer Lösung vermeiden.

## Entwicklung

Node.js 24 und zip werden benötigt. Mit `node scripts/build.mjs` den Worker bauen, danach `npm test` ausführen. Mit `node scripts/dev.mjs` die lokale Vorschau starten. Die lokale Vorschau nutzt eine separate SQLite-Datenbank im Arbeitsspeicher. Die `index.html` im Hauptverzeichnis des GitHub-Projekts entsteht mit `node scripts/build.mjs --html`. Beim Öffnen dieser Datei führt „Mehrere Handys“ zum veröffentlichten Spiel mit Raumserver. Für die Veröffentlichung ist die D1-Bindung DB mit den Migrationen aus drizzle erforderlich. Der QR-Code wird lokal mit der JavaScript-Bibliothek von Kazuhiko Arase aus qrcode-terminal erzeugt. Hinweise im Quellcode und in src/QR-LICENSE.
