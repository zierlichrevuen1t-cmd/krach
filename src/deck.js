// Stable IDs in the standard deck. Each row is an internal difficulty tier.
const featured=[
 [
  0, 1, 2, 3, 5, 7, 8, 9, 11, 12, 13, 14, 16, 17, 20, 21,
  22, 23, 27, 28, 30, 31, 32, 36, 37, 40, 43, 44, 46, 47, 48, 50,
  51, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 65, 66, 67, 71,
  72, 74, 76, 79, 84, 85, 87, 97, 104, 107, 124, 134, 141, 205, 271, 282,
  291, 321, 322, 325, 328, 330, 331, 333, 334, 336, 337, 368, 369, 387, 939, 1243
 ],
 [
  15, 18, 24, 25, 26, 29, 33, 34, 41, 42, 49, 68, 69, 70, 73, 77,
  78, 81, 91, 100, 130, 138, 142, 144, 151, 156, 158, 177, 181, 187, 193, 198,
  202, 204, 209, 218, 221, 228, 229, 245, 246, 257, 259, 274, 278, 280, 286, 287,
  295, 313, 314, 323, 327, 335, 346, 352, 356, 366, 371, 375, 380, 390, 401, 403,
  409, 430, 464, 628, 641, 663, 717, 894, 941, 945, 990, 999, 1015, 1051, 1228, 1390
 ],
 [
  75, 108, 146, 154, 160, 161, 169, 179, 191, 192, 201, 212, 222, 251, 261, 266,
  267, 276, 279, 293, 303, 319, 320, 354, 359, 363, 365, 385, 391, 392, 405, 425,
  428, 432, 471, 483, 544, 553, 581, 594, 651, 654, 660, 674, 780, 793, 810, 846,
  849, 861, 890, 898, 921, 927, 997, 998, 1036, 1052, 1081, 1093, 1133, 1137, 1144, 1229,
  1245, 1287, 1329, 1348, 1356, 1371, 1372, 1381, 1394, 1405, 1412, 1424, 1428, 1431, 1437, 1440
 ]
]

// Sound families keep similar performances apart, even across different names.
// A card may belong to several families. These are never menu filters.
const soundGroups=[
 [0,7,401,1372], // Hund · Löwe brüllt · Feuerspeiender Drache · Monster frisst Chips
 [0,1390], // Hund · Seehund klatscht
 [1,9,14,76,97], // Katze · Hahn · Schwein · Quietscheente · Maus piepst
 [3,81,1405], // Schaf · Truthahn · Esel beim Zahnarzt
 [5,104], // Pferd wiehert · Hufgetrappel
 [8,108,945], // Affe · Gorilla trommelt · Wutanfall
 [9,107,483], // Hahn · Hühner gackern · Küken schlüpft
 [11,40,41,271,641,651], // Biene · Bohrmaschine · Mixer · Handy vibriert · Schlaflied summen · Staubsauger frisst Socke
 [12,16,32,72,91], // Eule · Wolf · Wind heult · Gespenst · Walgesang
 [12,84], // Eule · Taube
 [13,32,198,251,401,1394], // Schlange · Wind heult · Dose öffnen · Rasensprenger · Feuerspeiender Drache · Schlauchboot sinkt
 [14,81,107], // Schwein · Truthahn · Hühner gackern
 [15,33,158,1051,1052,1394], // Möwe · Meeresrauschen · Ruderboot · Bauchklatscher · Wasserrutsche · Schlauchboot sinkt
 [15,85,87,464], // Möwe · Krähe · Vogelgezwitscher · Vögel flattern auf
 [15,85,1287], // Möwe · Krähe · Papagei imitiert Telefon
 [17,79,191,192,780], // Specht · Türklopfen · Gemüse hacken · Eier aufschlagen · Hammer trifft Daumen
 [17,79,191,320,328,780], // Specht · Türklopfen · Gemüse hacken · Mikrofon pfeift · Zähneklappern · Hammer trifft Daumen
 [17,104,328,337], // Specht · Hufgetrappel · Zähneklappern · Zunge schnalzen
 [18,87,97,100,483], // Delfin · Vogelgezwitscher · Maus piepst · Grille · Küken schlüpft
 [20,1133,1137], // Martinshorn · Einbruch mit Alarm · Polizeifunk
 [21,24,26,142,169,594,1036], // Motorrad · Rennwagen · Traktor · Motor stottert · Müllabfuhr · Eiswagen · Boxenstopp
 [22,25,29,405], // Hubschrauber · Flugzeug · Rakete · Ufo landet
 [23,154,553], // Dampflok · Bahnschranke · Schnarchen im Zug
 [27,37,44,278,594,1287], // Fahrradklingel · Türklingel · Telefon klingelt · Fahrstuhl kommt an · Eiswagen · Papagei imitiert Telefon
 [28,48,156,387,581,1356], // Autohupe · Trompete · Schiffshorn · Partytröte · Schiff rammt Eisberg · Elefant niest
 [29,30,66,74,890], // Rakete · Gewitter · Ballon platzt · Feuerwerk · Peitschenknall
 [31,33,130,146,221,251], // Regen · Meeresrauschen · Schritte im Schnee · Waschstraße · Dusche · Rasensprenger
 [34,187,198,674,990], // Feuer knistert · Spiegelei brutzelt · Dose öffnen · Feuerzeug · Brausetablette
 [34,401,674], // Feuer knistert · Feuerspeiender Drache · Feuerzeug
 [36,44,47,663], // Wecker · Telefon klingelt · Kuckucksuhr · Wanduhr tickt
 [37,161,278,286], // Türklingel · U-Boot-Sonar · Fahrstuhl kommt an · Triangel
 [40,41,70,320,1405], // Bohrmaschine · Mixer · Kettensäge · Mikrofon pfeift · Esel beim Zahnarzt
 [41,179,266], // Mixer · Espressomaschine · Drucker
 [42,87,141,261,320,368], // Wasserkessel pfeift · Vogelgezwitscher · Bremsen quietschen · Kreide quietscht · Mikrofon pfeift · Trillerpfeife
 [43,57,222,375,1394,1431], // Toilettenspülung · Gurgeln · Abfluss gluckert · Taucher atmet · Schlauchboot sinkt · Strohhalm blubbert
 [43,63,204,1431], // Toilettenspülung · Schlürfen · Durstiges Trinken · Strohhalm blubbert
 [44,271,1287], // Telefon klingelt · Handy vibriert · Papagei imitiert Telefon
 [46,76,138,141,261,385,1440], // Tür quietscht · Quietscheente · Scheibenwischer · Bremsen quietschen · Kreide quietscht · Schaukel knarzt · Einkaufswagen eiert
 [48,303,387,1356], // Trompete · Dudelsack · Partytröte · Elefant niest
 [49,91,295,405], // Geige · Walgesang · E-Gitarre · Ufo landet
 [50,108,314,321], // Schlagzeug · Gorilla trommelt · Beatboxen · Trommelwirbel
 [51,553,641,927], // Operngesang · Schnarchen im Zug · Schlaflied summen · Spieluhr wird langsamer
 [51,921,1329,1437], // Operngesang · Stimmbruch · Frosch singt Oper · Glas zersingen
 [53,54,58,330,331,1356], // Niesen · Schluckauf · Husten · Räuspern · Nase putzen · Elefant niest
 [54,1348], // Schluckauf · Ente mit Schluckauf
 [55,325,327,997], // Gähnen · Seufzen · Keuchen · Gewichtheben
 [56,138,193,245,793], // Zähneputzen · Scheibenwischer · Messer wetzen · Handsäge · Radieren und wegpusten
 [57,212,375,990,1431], // Gurgeln · Ketchupflasche spritzt · Taucher atmet · Brausetablette · Strohhalm blubbert
 [59,346,1243], // Lachen · Baby brabbelt · Weihnachtsmann
 [60,323,346], // Baby weint · Schluchzen · Baby brabbelt
 [61,428,663], // Herzschlag · Herzmonitor · Wanduhr tickt
 [62,205,209,336,354,1372], // Kuss · Apfelbiss · Kaugummi platzt · Schmatzen · Matschige Schritte · Monster frisst Chips
 [65,369,371,1390], // Applaus · Torjubel · Seilspringen · Seehund klatscht
 [66,67,209,212,717,1428], // Ballon platzt · Popcorn poppt · Kaugummi platzt · Ketchupflasche spritzt · Korken ziehen · Pfeil mit Saugnapf
 [68,363,366,1015], // Tischtennis · Tennisaufschlag · Billardkugeln · Gummiball hüpft
 [68,1015,1412,1428], // Tischtennis · Gummiball hüpft · Trampolin reißt · Pfeil mit Saugnapf
 [69,77,259,276,674,849], // Schreibmaschine · Fotoapparat · Kuli klickt · Geldautomat · Feuerzeug · Tresor knacken
 [69,154,218,266,267], // Schreibmaschine · Bahnschranke · Nähmaschine · Drucker · Papierschredder
 [70,218,246,266,267], // Kettensäge · Nähmaschine · Presslufthammer · Drucker · Papierschredder
 [71,73,405,846], // Roboter · Laser · Ufo landet · Morsezeichen
 [75,1081,1093,1229], // Flipperautomat · Kugelbahn mit Glocke · Springteufel · Jackpot
 [76,107,1348], // Quietscheente · Hühner gackern · Ente mit Schluckauf
 [78,160,201,202,1144,1371], // Schlüsselbund · Anker werfen · Cocktailshaker · Gläser anstoßen · Kettenrasseln · Ritter auf Treppe
 [104,279,352,356,359,1133,1371], // Hufgetrappel · Rollkoffer auf Treppen · Stöckelschuhe · Marschieren · Stepptanz · Einbruch mit Alarm · Ritter auf Treppe
 [108,356,654,945], // Gorilla trommelt · Marschieren · Waschmaschine hüpft · Wutanfall
 [124,158,179,222], // Wasserhahn tropft · Ruderboot · Espressomaschine · Abfluss gluckert
 [130,354,356,359], // Schritte im Schnee · Matschige Schritte · Marschieren · Stepptanz
 [130,354,544,1381], // Schritte im Schnee · Matschige Schritte · Skateboard springt · Schlittschuhsturz
 [138,151,251], // Scheibenwischer · Fahrradpumpe · Rasensprenger
 [141,1036,1381], // Bremsen quietschen · Boxenstopp · Schlittschuhsturz
 [144,177,274,276,428,846,861,1228], // Einparkhilfe · Mikrowelle piept · Supermarktkasse · Geldautomat · Herzmonitor · Morsezeichen · Snackautomat · Quizbuzzer
 [146,179,218,267,651,654], // Waschstraße · Espressomaschine · Nähmaschine · Papierschredder · Staubsauger frisst Socke · Waschmaschine hüpft
 [154,280,291,322,1137], // Bahnschranke · Bahnhofsdurchsage · Gong · Flüstern · Polizeifunk
 [156,160,581], // Schiffshorn · Anker werfen · Schiff rammt Eisberg
 [160,1051,1052,1394], // Anker werfen · Bauchklatscher · Wasserrutsche · Schlauchboot sinkt
 [161,278,282,286,594], // U-Boot-Sonar · Fahrstuhl kommt an · Kirchenglocken · Triangel · Eiswagen
 [169,279,1440], // Müllabfuhr · Rollkoffer auf Treppen · Einkaufswagen eiert
 [177,181,274,278], // Mikrowelle piept · Toast springt hoch · Supermarktkasse · Fahrstuhl kommt an
 [181,717,1093,1428], // Toast springt hoch · Korken ziehen · Springteufel · Pfeil mit Saugnapf
 [187,192,205,471], // Spiegelei brutzelt · Eier aufschlagen · Apfelbiss · Biber fällt Baum
 [193,245,409], // Messer wetzen · Handsäge · Schwertkampf
 [198,251,660], // Dose öffnen · Rasensprenger · Spraydose schütteln
 [198,660,717,990], // Dose öffnen · Spraydose schütteln · Korken ziehen · Brausetablette
 [201,202,390,660], // Cocktailshaker · Gläser anstoßen · Würfeln · Spraydose schütteln
 [205,209,336,471,1372], // Apfelbiss · Kaugummi platzt · Schmatzen · Biber fällt Baum · Monster frisst Chips
 [212,354,1431], // Ketchupflasche spritzt · Matschige Schritte · Strohhalm blubbert
 [228,229,430,628,1245,1412], // Reißverschluss · Klettverschluss · Pflaster abziehen · Hose reißt · Geschenk auspacken · Trampolin reißt
 [229,257,267,391], // Klettverschluss · Papier zerknüllen · Papierschredder · Karten mischen
 [257,266,267,793,1245], // Papier zerknüllen · Drucker · Papierschredder · Radieren und wegpusten · Geschenk auspacken
 [274,276,861,1440], // Supermarktkasse · Geldautomat · Snackautomat · Einkaufswagen eiert
 [276,849,861,1229,1424], // Geldautomat · Tresor knacken · Snackautomat · Jackpot · Sparschwein zerschlagen
 [279,380,1052], // Rollkoffer auf Treppen · Achterbahn · Wasserrutsche
 [279,544,1440], // Rollkoffer auf Treppen · Skateboard springt · Einkaufswagen eiert
 [282,286,291,594,998], // Kirchenglocken · Triangel · Gong · Eiswagen · Boxkampf
 [287,898,927], // Xylophon · Pianist verspielt sich · Spieluhr wird langsamer
 [291,293,409,997], // Gong · Becken krachen · Schwertkampf · Gewichtheben
 [313,921], // Jodeln · Stimmbruch
 [314,319,321,425], // Beatboxen · DJ scratcht · Trommelwirbel · Sendersuche
 [322,425,810,1137], // Flüstern · Sendersuche · Um Ruhe bitten · Polizeifunk
 [330,810], // Räuspern · Um Ruhe bitten
 [333,334,335], // Rülpsen · Pupsen · Bauchknurren
 [352,356,359,371,1133], // Stöckelschuhe · Marschieren · Stepptanz · Seilspringen · Einbruch mit Alarm
 [363,939,945,999], // Tennisaufschlag · Angstschrei · Wutanfall · Karateschrei
 [365,366,390,392,861,1081], // Strike beim Bowling · Billardkugeln · Würfeln · Dominosteine fallen · Snackautomat · Kugelbahn mit Glocke
 [369,894,939,941,945], // Torjubel · Publikum buht · Angstschrei · Verblüfftes Staunen · Wutanfall
 [390,391,392,1081], // Würfeln · Karten mischen · Dominosteine fallen · Kugelbahn mit Glocke
 [401,403,1372], // Feuerspeiender Drache · Zombie · Monster frisst Chips
 [430,628,780], // Pflaster abziehen · Hose reißt · Hammer trifft Daumen
 [890,1428], // Peitschenknall · Pfeil mit Saugnapf
 [997,998,999], // Gewichtheben · Boxkampf · Karateschrei
 [1015,1093,1412], // Gummiball hüpft · Springteufel · Trampolin reißt
 [1229,1424,1437], // Jackpot · Sparschwein zerschlagen · Glas zersingen
 [1329,1348,1356,1405], // Frosch singt Oper · Ente mit Schluckauf · Elefant niest · Esel beim Zahnarzt
]

// One short sound cue per active card, visible only when revealed.
const cues={
 0:"Zweimal bellen, dann leise knurren.", // Hund
 1:"Ein langes Miau, ein kurzes hinterher.", // Katze
 2:"Tief muhen und den Ton hochziehen.", // Kuh
 3:"Ein langes Mäh mit zitternder Stimme.", // Schaf
 5:"Hoch ansetzen, flatternd wiehern.", // Pferd wiehert
 7:"Leise grollen, dann voll losbrüllen.", // Löwe brüllt
 8:"Kurze Uh-Laute, dann hoch kreischen.", // Affe
 9:"Weit ausholen, dann hoch krähen.", // Hahn
 11:"Heransummen und leiser wegfliegen.", // Biene
 12:"Zweimal hohl rufen, dann lange warten.", // Eule
 13:"Luft durch die Zähne zischen lassen.", // Schlange
 14:"Nasal grunzen, dann kurz quieken.", // Schwein
 15:"Helle, klagende Schreie über den Wellen.", // Möwe
 16:"Mit einem langen Heulen höher steigen.", // Wolf
 17:"Ein kurzer Wirbel aus harten Klopfern.", // Specht
 18:"Hoch quietschen, dann rasch klicken.", // Delfin
 20:"Tatü, tata im gleichmäßigen Wechsel.", // Martinshorn
 21:"Zweimal Gas geben, dann losbrausen.", // Motorrad
 22:"Schnelles Wupp-wupp über tiefem Brummen.", // Hubschrauber
 23:"Im Takt schnaufen, dann lang pfeifen.", // Dampflok
 24:"Hoch aufdrehen, im Vorbeifahren tiefer.", // Rennwagen
 25:"Tiefes Dröhnen schwillt beim Start an.", // Flugzeug
 26:"Tief und gleichmäßig tuckern.", // Traktor
 27:"Zwei helle Triller kurz nacheinander.", // Fahrradklingel
 28:"Zwei kurze, ungeduldige Huptöne.", // Autohupe
 29:"Erst grollen, dann nach oben pfeifen.", // Rakete
 30:"Ein Knall, dann rollt der Donner weg.", // Gewitter
 31:"Leise tippen, dann dichter prasseln.", // Regen
 32:"Luft mal sanft, mal pfeifend ausblasen.", // Wind heult
 33:"Lang anrauschen, zischend zurückweichen.", // Meeresrauschen
 34:"Leise rauschen, trocken knacken lassen.", // Feuer knistert
 36:"Schrill rasseln, ein Klaps, dann Ruhe.", // Wecker
 37:"Ein hohes Ding, ein tieferes Dong.", // Türklingel
 40:"Fein surren, bei Druck tiefer brummen.", // Bohrmaschine
 41:"In drei Stufen immer schneller surren.", // Mixer
 42:"Vom Blubbern zum hohen Pfeifton.", // Wasserkessel pfeift
 43:"Wasser rauscht, am Ende schlürft es.", // Toilettenspülung
 44:"Ring-ring, Pause, wieder ring-ring.", // Telefon klingelt
 46:"Lang quietschen, zum Schluss klack!", // Tür quietscht
 47:"Erst ticken, dann zweimal Kuckuck rufen.", // Kuckucksuhr
 48:"Mit den Lippen eine Fanfare tröten.", // Trompete
 49:"Hoch summen, den Ton vibrieren lassen.", // Geige
 50:"Bum, ts, klack, ts im selben Takt.", // Schlagzeug
 51:"Einen Vokal hoch und kräftig schmettern.", // Operngesang
 53:"Zweimal Luft holen, dann hatschi!", // Niesen
 54:"Mitten im Atem kurz hicksen.", // Schluckauf
 55:"Mit offenem Mund seufzend ausatmen.", // Gähnen
 56:"Mit kurzen Sch-Lauten schrubben.", // Zähneputzen
 57:"Ein rollendes R wie mit Wasser im Mund.", // Gurgeln
 58:"Zwei kurze Huster, ein langer hinterher.", // Husten
 59:"Erst kichern, dann laut losprusten.", // Lachen
 60:"Hell wimmern, Luft holen, losheulen.", // Baby weint
 61:"Immer zwei dumpfe Schläge, dann Pause.", // Herzschlag
 62:"Lippen spitzen und laut schmatzen.", // Kuss
 63:"Hörbar Luft durch die Lippen saugen.", // Schlürfen
 65:"Erst zögernd, dann begeistert klatschen.", // Applaus
 66:"In Schüben pusten, ein lauter Knall.", // Ballon platzt
 67:"Erst nur ein Plopp, dann ganz viele.", // Popcorn poppt
 68:"Ping und Pong im Wechsel, immer flotter.", // Tischtennis
 69:"Tasten klappern, am Ende klingelt es.", // Schreibmaschine
 70:"Grob knattern, beim Sägen aufheulen.", // Kettensäge
 71:"Abgehackt und blechern Laute formen.", // Roboter
 72:"Ein hohles Huuu leise verhallen lassen.", // Gespenst
 73:"Helle Piu-Laute, blitzschnell abwärts.", // Laser
 74:"Hochpfeifen, knallen und nachknistern.", // Feuerwerk
 75:"Kugel losschießen, dann wild bimmeln.", // Flipperautomat
 76:"Ein hohes Quiek und gleich noch eins.", // Quietscheente
 77:"Kurz surren, dann klick und klack.", // Fotoapparat
 78:"Viele kleine Metalltöne durcheinander.", // Schlüsselbund
 79:"Dreimal hohl klopfen, warten, noch mal.", // Türklopfen
 81:"Schnell und tief im Hals glucksen.", // Truthahn
 84:"Mit geschlossenem Mund tief gurren.", // Taube
 85:"Dreimal heiser krächzen.", // Krähe
 87:"Zwitschern, kurze Pausen, weiterpfeifen.", // Vogelgezwitscher
 91:"Tief singen, sanft auf und ab gleiten.", // Walgesang
 97:"Sehr hoch und ganz kurz fiepen.", // Maus piepst
 100:"Kurz zirpen, Pause, zweimal zirpen.", // Grille
 104:"Mit der Zunge im Galopp klackern.", // Hufgetrappel
 107:"Laut gackern, ein Ton sticht heraus.", // Hühner gackern
 108:"Auf die Brust trommeln und tief grunzen.", // Gorilla trommelt
 124:"Plipp, lange Pause, plopp.", // Wasserhahn tropft
 130:"Bei jedem Schritt knirscht es trocken.", // Schritte im Schnee
 134:"Denselben Ruf immer leiser wiederholen.", // Echo
 138:"Einmal wischen, kurz quietschen, zurück.", // Scheibenwischer
 141:"Vom Rollen ins schrille Kreischen.", // Bremsen quietschen
 142:"Anlassen, stottern, abrupt verstummen.", // Motor stottert
 144:"Immer schneller piepen, dann Dauerton.", // Einparkhilfe
 146:"Wasser zischt, Bürsten brummen vorbei.", // Waschstraße
 151:"Kurze Luftstöße, am Ende ein Zischen.", // Fahrradpumpe
 154:"Erst bimmeln, dann rattert der Zug.", // Bahnschranke
 156:"Ein langer, tiefer Ton mit viel Luft.", // Schiffshorn
 158:"Plätschern, tropfen, wieder eintauchen.", // Ruderboot
 160:"Kette rasselt, ein schwerer Platsch.", // Anker werfen
 161:"Ein heller Ping mit langem Echo.", // U-Boot-Sonar
 169:"Motor brummt, Tonne kippt und scheppert.", // Müllabfuhr
 177:"Leise brummen, dann dreimal piepen.", // Mikrowelle piept
 179:"Mahlen, brummen, tröpfeln.", // Espressomaschine
 181:"Leise ticken, dann ein helles Klack!", // Toast springt hoch
 187:"Stetig zischen, zwischendurch spritzen.", // Spiegelei brutzelt
 191:"Auf Holz klopfen, immer schneller.", // Gemüse hacken
 192:"Zweimal klopfen, knacken, platsch.", // Eier aufschlagen
 193:"Zwei lange, scharfe Schabgeräusche.", // Messer wetzen
 198:"Lasche knackt, ein kurzes Zischen.", // Dose öffnen
 201:"Eiswürfel im Takt klappern lassen.", // Cocktailshaker
 202:"Ein heller Doppelklang mit Nachhall.", // Gläser anstoßen
 204:"Große Schlucke, dann zufrieden seufzen.", // Durstiges Trinken
 205:"Laut abbeißen, knackig weiterkauen.", // Apfelbiss
 209:"Erst kauen, Blase pusten, dann plopp.", // Kaugummi platzt
 212:"Erst pff, noch mal pff, dann platsch!", // Ketchupflasche spritzt
 218:"Rattern, stoppen, weiterrattern.", // Nähmaschine
 221:"Hahn aufdrehen, prasseln, zudrehen.", // Dusche
 222:"Hohl gluckern, am Ende Luft einsaugen.", // Abfluss gluckert
 228:"Surrend hoch und wieder runter.", // Reißverschluss
 229:"Erst Knistern, dann ein raues Ratsch.", // Klettverschluss
 245:"Beim Ziehen und Schieben rau schaben.", // Handsäge
 246:"Dumpf und ohne Pause drauflosrattern.", // Presslufthammer
 251:"Im Takt zischen, dann zurückrattern.", // Rasensprenger
 257:"Mit jedem Knüllen leiser knistern.", // Papier zerknüllen
 259:"Zweimal klicken, dann kurz kritzeln.", // Kuli klickt
 261:"Erst kratzen, dann ganz hoch quietschen.", // Kreide quietscht
 266:"Hin und her surren, Papier raschelt.", // Drucker
 267:"Papier knirscht, der Motor ächzt.", // Papierschredder
 271:"Kurz brummen, Pause, länger brummen.", // Handy vibriert
 274:"Piep, piep, dann springt die Kasse auf.", // Supermarktkasse
 276:"Tasten piepen, Scheine rascheln heraus.", // Geldautomat
 278:"Ein heller Ton, Türen gleiten auf.", // Fahrstuhl kommt an
 279:"Rollen, dann über Stufen poltern.", // Rollkoffer auf Treppen
 280:"Ein Gong, dann blechern murmeln.", // Bahnhofsdurchsage
 282:"Zwei tiefe Glocken versetzt läuten.", // Kirchenglocken
 286:"Ein sehr helles Ting lange halten.", // Triangel
 287:"Kurze, helle Töne wie auf Holzstäben.", // Xylophon
 291:"Ein Schlag hallt tief und lange nach.", // Gong
 293:"Laut scheppern und lange nachzischen.", // Becken krachen
 295:"Verzerrt jaulen und den Ton verbiegen.", // E-Gitarre
 303:"Tief brummen, dann lang nasal quäken.", // Dudelsack
 313:"Schnell in die Kopfstimme und zurück.", // Jodeln
 314:"Bass, Zischen und Trommel im Wechsel.", // Beatboxen
 319:"Kurze Wik-wik-Laute, vor und zurück.", // DJ scratcht
 320:"Zweimal klopfen, dann hoch fiepen.", // Mikrofon pfeift
 321:"Immer schneller trommeln, dann Schluss.", // Trommelwirbel
 322:"Ganz leise murmeln, ohne Wörter.", // Flüstern
 323:"Stockend Luft holen und leise wimmern.", // Schluchzen
 325:"Lang ausatmen, die Stimme sinkt ab.", // Seufzen
 327:"In kurzen Stößen außer Atem schnaufen.", // Keuchen
 328:"Kleine Klacklaute in schnellen Schüben.", // Zähneklappern
 330:"Ein trockenes, kehliges Hm-hm.", // Räuspern
 331:"Schniefen und dann kräftig trompeten.", // Nase putzen
 333:"Einen tiefen, rauen Ton hochdrücken.", // Rülpsen
 334:"Locker die Lippen flattern lassen.", // Pupsen
 335:"Tief im Hals gluckern und rumoren.", // Bauchknurren
 336:"Laut kauen, die Lippen kleben zusammen.", // Schmatzen
 337:"Zunge am Gaumen festsaugen und lösen.", // Zunge schnalzen
 346:"Mit lockeren Lippen ba, da, ga mischen.", // Baby brabbelt
 352:"Hart und spitz auf Fliesen klackern.", // Stöckelschuhe
 354:"Im Takt schmatzen und klebrig saugen.", // Matschige Schritte
 356:"Stramm im Takt stampfen, links betonen.", // Marschieren
 359:"Mit den Fingern einen Rhythmus steppen.", // Stepptanz
 363:"Ball auftippen, stöhnen, satt treffen.", // Tennisaufschlag
 365:"Kugel rollt, alle Kegel poltern um.", // Strike beim Bowling
 366:"Ein Stoß, dann prallen Kugeln zusammen.", // Billardkugeln
 368:"Ein scharfer Pfiff mit rollendem R.", // Trillerpfeife
 369:"Erst gespannt raunen, dann losjubeln.", // Torjubel
 371:"Surren und Klatschen pro Sprung.", // Seilspringen
 375:"Tief einatmen, blubbernd ausatmen.", // Taucher atmet
 380:"Ratternd hoch, kreischend runter.", // Achterbahn
 385:"Bei jedem Schwung auf und ab knarzen.", // Schaukel knarzt
 387:"Kurz tröten, den Ton abwärts biegen.", // Partytröte
 390:"Schütteln, rollen, auf Holz klackern.", // Würfeln
 391:"Zwei Stapel ineinanderrattern lassen.", // Karten mischen
 392:"Klack für Klack in einer langen Kette.", // Dominosteine fallen
 401:"Knurren, dann lange wie Feuer zischen.", // Feuerspeiender Drache
 403:"Ein langes Stöhnen, Füße schleifen.", // Zombie
 405:"Ein schwebender Ton wird immer tiefer.", // Ufo landet
 409:"Klingen sausen, treffen sich, klirren.", // Schwertkampf
 425:"Zwischen dem Rauschen kurz summen.", // Sendersuche
 428:"Ein heller Piepton je Herzschlag.", // Herzmonitor
 430:"Kurz reißen, dann scharf Luft holen.", // Pflaster abziehen
 432:"Schnipp, schnipp, dann rauscht der Föhn.", // Haarschnitt beim Friseur
 464:"Wild flattern, dabei leiser werden.", // Vögel flattern auf
 471:"Nagen, knacken, dann kracht der Baum.", // Biber fällt Baum
 483:"Leise klopfen, Schale knackt, piepsen!", // Küken schlüpft
 544:"Rollen, abspringen, hart aufsetzen.", // Skateboard springt
 553:"Im Takt der ratternden Räder schnarchen.", // Schnarchen im Zug
 581:"Horn, langes Schrammen, Eis bricht.", // Schiff rammt Eisberg
 594:"Ein Glöckchen bimmelt über Motorbrummen.", // Eiswagen
 628:"Beim Bücken ächzen, dann ratsch!", // Hose reißt
 641:"Sanft summen, wiegend und immer leiser.", // Schlaflied summen
 651:"Saugen, stocken, dumpf weiterbrummen.", // Staubsauger frisst Socke
 654:"Erst schleudern, dann im Takt poltern.", // Waschmaschine hüpft
 660:"Metallkugel klackert, Farbe zischt.", // Spraydose schütteln
 663:"Langsames Tick und Tack, immer gleich.", // Wanduhr tickt
 674:"Mehrmals klicken, dann leise fauchen.", // Feuerzeug
 717:"Erst quietscht es, dann macht es plopp.", // Korken ziehen
 780:"Gleichmäßig klopfen, plötzlich jaulen.", // Hammer trifft Daumen
 793:"Schnell rubbeln, dann zweimal pusten.", // Radieren und wegpusten
 810:"Kurz räuspern, dann ein langes Pssst!", // Um Ruhe bitten
 846:"Einen hellen Ton mal kurz, mal lang.", // Morsezeichen
 849:"Zahlenrad klickt, schwerer Riegel fällt.", // Tresor knacken
 861:"Münze klirrt, Motor surrt, Tüte fällt.", // Snackautomat
 890:"Ein Luftzug, dann ein scharfer Knall.", // Peitschenknall
 894:"Tief Luft holen und lange buhen.", // Publikum buht
 898:"Pling, plong, schiefer Ton, Neustart.", // Pianist verspielt sich
 921:"Die Stimme kippt von tief zu hoch.", // Stimmbruch
 927:"Hell klingeln, die Pausen werden länger.", // Spieluhr wird langsamer
 939:"Nach Luft schnappen, dann hell schreien.", // Angstschrei
 941:"Kurz Luft holen, dann ein langes Ooooh!", // Verblüfftes Staunen
 945:"Laut stampfen und wütend kreischen.", // Wutanfall
 990:"Plumps ins Glas, dann fein sprudeln.", // Brausetablette
 997:"Angestrengt stöhnen, Metall scheppert.", // Gewichtheben
 998:"Gong, schnelle Fausthiebe, Gong.", // Boxkampf
 999:"Ein kurzes, scharfes Haa beim Ausatmen.", // Karateschrei
 1015:"Immer schneller und leiser aufprallen.", // Gummiball hüpft
 1036:"Bremsen, viermal rattern, Vollgas.", // Boxenstopp
 1051:"Flach aufs Wasser patschen, dann jaulen.", // Bauchklatscher
 1052:"Juchzend abwärts sausen, dann platsch!", // Wasserrutsche
 1081:"Rollen, klackern, am Ende bimmeln.", // Kugelbahn mit Glocke
 1093:"Leise kurbeln, plötzlich boing!", // Springteufel
 1133:"Leise Schritte, dann heult die Sirene.", // Einbruch mit Alarm
 1137:"Knacken, dumpf murmeln, wieder knacken.", // Polizeifunk
 1144:"Metall schleift rasselnd über Stein.", // Kettenrasseln
 1228:"Ein tiefer, langer Fehlerton.", // Quizbuzzer
 1229:"Drei helle Töne, dann regnet es Münzen.", // Jackpot
 1243:"Dreimal ein tiefes, fröhliches Ho.", // Weihnachtsmann
 1245:"Papier aufreißen, dann hörbar staunen.", // Geschenk auspacken
 1287:"Klingeln, krächzen, wieder klingeln.", // Papagei imitiert Telefon
 1329:"Das Quaken wird zum langen, hohen Ton.", // Frosch singt Oper
 1348:"Quaken und Hicksen im Wechsel.", // Ente mit Schluckauf
 1356:"Beim Tröten plötzlich niesen.", // Elefant niest
 1371:"Bei jedem Schritt klappert Metall.", // Ritter auf Treppe
 1372:"Tief knurren, laut knuspern.", // Monster frisst Chips
 1381:"Auf Eis schaben, rutschen, plumps!", // Schlittschuhsturz
 1390:"Heiser rufen, im Takt dazu klatschen.", // Seehund klatscht
 1394:"Luft entweicht, Wasser blubbert.", // Schlauchboot sinkt
 1405:"Hoch surren, Pause, laut I-ah rufen.", // Esel beim Zahnarzt
 1412:"Zweimal federn, dann reißt der Stoff.", // Trampolin reißt
 1424:"Es kracht, dann klimpern die Münzen.", // Sparschwein zerschlagen
 1428:"Erst sausen, dann festploppen.", // Pfeil mit Saugnapf
 1431:"Wie im fast leeren Glas blubbern.", // Strohhalm blubbert
 1437:"Ein hoher Ton, dann klirren Scherben.", // Glas zersingen
 1440:"Beim Rollen quietscht ein Rad im Takt.", // Einkaufswagen eiert
}
