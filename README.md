# Krach! – Geräusche raten

[Jetzt spielen](https://krach-solo-8k3p.tealbroom64.chatgpt.site/)

Spielt mit einem gemeinsamen Handy oder über eine QR-Einladung mit zwei bis acht Handys im selben Raum. Die Website benötigt zum Laden eine Internetverbindung. Sie installiert keinen Offline-Cache.

## 351 Geräusche zum Raten

Tippe unter dem Titel auf **Auswahl ändern**. Du kannst einen Stapel und eine Schwierigkeit wählen oder mit allen Karten losspielen. Unabhängig vom Stapel zählt der Kern des Begriffs. Bei „Ente mit Schluckauf“ sollen zum Beispiel das Quaken und die Hickser zu erkennen sein.

- **Stapel** – 236 Klassiker und 115 neuere Karten. Ihr könnt auch nur Favoriten oder eigene Karten spielen.
- **Schwierigkeit** – Leicht, Mittel und Knifflig mit je 117 Standardkarten. Die Anzeige beim Übernehmen berücksichtigt ausgeblendete und eigene Karten.
- **Meine Karten** – Durchsucht alle Standardkarten, markiert Favoriten oder blendet Begriffe aus. Eigene Karten spielen auf einem Gerät in der Stufe Mittel mit. Ist ein Begriff schon als Standardkarte vorhanden, bleibt die eigene Karte erhalten, aber die Lösung kommt nur einmal in die Auswahl.

## Spielvarianten

- **Freies Spiel** – Ein Handy, alle raten. Karten lassen sich überspringen, merken und ausblenden. „Zur vorigen Karte“ holt die übersprungene Karte zurück. Auch das Ausblenden lässt sich sofort rückgängig machen.
- **Teamspiel** – Pro Runde bekommt jedes Team eine Karte derselben Stufe. Die Personen in jedem Team wechseln automatisch. Bei einer Revanche läuft die Reihenfolge weiter. Über „Teamspiel“ lässt sich eine pausierte Partie fortsetzen oder der letzte Endstand ansehen.
- **Mehrere Handys** – Die Spielleitung lädt per Link oder QR-Code ein. Die Reihenfolge folgt dem Beitritt. Nur die aktive Person erhält die Karte. Bei ausreichend verfügbaren Karten sind die drei Stufen pro Person möglichst gleichmäßig verteilt. Alle zehn Wertungen sind im Raum sichtbar. Die Spielleitung kann Züge überspringen und den Raum schließen. Nach zehn Karten kann die Spielleitung eine Revanche mit denselben Handys starten. Der Stapel wird neu gemischt und der erste Zug wechselt. Ein Raum ist einschließlich aller Revanchen zwei Stunden ab Erstellung verfügbar. Abgelaufene Einträge werden bei der nächsten Raumerstellung bereinigt. Im selben Tab führt „Mehrere Handys“ zurück in den letzten offenen Raum. Nach jedem gewerteten Zug entfernt der Server die gespielte Karte aus dem Raum.

Über „?“ im Hauptmenü könnt ihr kurz üben. Beim Raten zählt der Kern des Begriffs. Auf der Karte steht nur die Aufgabe. Das Spiel trennt ähnliche Geräusche nach Möglichkeit und verteilt bei ungleichen Stapeln die Schwierigkeitsstufen im freien Spiel über die Partie. Im Teamspiel bleibt die Auswahl einer pausierten Partie erhalten. Bei einer direkten Revanche bevorzugt das Spiel noch nicht verwendete Karten. Das funktioniert, solange die Seite auf dem Spielgerät bzw. bei der Spielleitung geöffnet bleibt.

## Daten

Jede Partie startet frisch gemischt. Der Kartenverlauf existiert nur während des Spiels im Arbeitsspeicher. Beim Neuladen wird neu gemischt. Favoriten, ausgeblendete und eigene Karten, Einstellungen, Punkte und das letzte Teamspiel bleiben ohne gespielte Begriffe erhalten. Unter „Statistik“ kann man eine Sicherung übertragen. Beim Laden älterer Sicherungen wird der Kartenverlauf verworfen. Unter „Meine Karten“ enthält ein geteiltes Paket nur die eingeblendeten eigenen Begriffe. Ein Paket fügt neue Karten hinzu und überschreibt keinen Spielstand. „Mehrere Handys“ verwendet nur Standardkarten und zählt separat. Die Aufgaben werden vor Ort vorgemacht. Mikrofon oder Kamera sind im Spiel nicht erforderlich.

## Stapel pflegen

Die [Prüfliste](docs/Kartenpruefung.csv) dokumentiert alle 480 zuvor spielbaren Karten. Für 129 Karten gibt es keine eindeutige hörbare Lösung oder die Aufgabe klingt einer anderen zu ähnlich. Diese Karten werden nicht mehr ausgeteilt. 60 der 351 verbliebenen Aufgaben haben einen präziseren Titel. Es handelt sich um eine redaktionelle Einschätzung und automatisierte Spieltests. Die tatsächliche Lösungsquote wurde nicht mit Spielgruppen gemessen.

Die Nummern in `src/deck.js` verweisen auf feste Positionen in der Wortliste in `src/index.html`. Behalte diese Positionen bei, damit gespeicherte Favoriten, ausgeblendete Karten und offene Räume ihre Bedeutung behalten. Der Kartensatz besteht aus drei Stufen pro interner Gruppe. Die Gruppen dienen nur dazu, ähnliche Aufgaben beim Mischen auseinanderzuhalten. Alte Filter für diese Gruppen werden beim Laden verworfen. `featured` und die Stufen für den Server werden aus dem Kartensatz abgeleitet. `classics` kennzeichnet die verbliebenen Klassiker. `soundGroups` hält klanglich verwandte Karten nach Möglichkeit auseinander. Titel haben höchstens drei Wörter und 25 Zeichen. Bei einer Präzisierung die bisherigen Bezeichnungen in der Liste unter `previousTitles` für die Suche und die Dublettenprüfung erhalten.

## Entwicklung

Node.js 24 und zip werden benötigt. Mit `node scripts/build.mjs` den Worker bauen, danach `npm test` ausführen. Mit `node scripts/dev.mjs` die lokale Vorschau starten. Die lokale Vorschau nutzt eine separate SQLite-Datenbank im Arbeitsspeicher. Die `index.html` im Hauptverzeichnis des GitHub-Projekts entsteht mit `node scripts/build.mjs --html`. Beim Öffnen dieser Datei führt „Mehrere Handys“ zum veröffentlichten Spiel mit Raumserver. Für die Veröffentlichung ist die D1-Bindung DB mit den Migrationen aus drizzle erforderlich. Der QR-Code wird lokal mit der JavaScript-Bibliothek von Kazuhiko Arase aus qrcode-terminal erzeugt. Hinweise im Quellcode und in src/QR-LICENSE.
