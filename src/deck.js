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
 [1,9,14,76,97], // Katze · Hahn kräht · Schwein · Quietscheente · Maus piepst
 [3,81,1405], // Schaf · Truthahn · Esel beim Zahnarzt
 [5,104], // Pferd wiehert · Hufgetrappel
 [8,108,945], // Affe · Gorilla trommelt · Wutanfall
 [9,107,483], // Hahn kräht · Hühner gackern · Küken schlüpft
 [11,40,41,271,641,651], // Biene · Bohrmaschine · Küchenmixer · Handy vibriert · Schlaflied summen · Staubsauger frisst Socke
 [12,16,32,72,91], // Eule · Wolf · Wind heult · Gespenst · Walgesang
 [12,84], // Eule · Taube
 [13,32,198,251,401,1394], // Schlange · Wind heult · Getränkedose öffnen · Rasensprenger · Feuerspeiender Drache · Schlauchboot sinkt
 [14,81,107], // Schwein · Truthahn · Hühner gackern
 [15,33,158,1051,1052,1394], // Möwe · Meeresrauschen · Ruderboot · Bauchklatscher · Wasserrutsche · Schlauchboot sinkt
 [15,85,87,464], // Möwe · Krähe · Vogelgezwitscher · Vögel flattern auf
 [15,85,1287], // Möwe · Krähe · Papagei imitiert Telefon
 [17,79,191,192,780], // Specht · Türklopfen · Gemüse hacken · Eier aufschlagen · Hammer trifft Daumen
 [17,79,191,320,328,780], // Specht · Türklopfen · Gemüse hacken · Mikrofon pfeift · Zähneklappern · Hammer trifft Daumen
 [17,104,328,337], // Specht · Hufgetrappel · Zähneklappern · Zunge schnalzen
 [18,87,97,100,483], // Delfin · Vogelgezwitscher · Maus piepst · Grille zirpt · Küken schlüpft
 [20,1133,1137], // Martinshorn · Einbruch mit Alarm · Polizeifunk
 [21,24,26,142,169,594,1036], // Motorrad · Rennwagen · Traktor · Motor stottert · Müllabfuhr · Eiswagen klingelt · Boxenstopp
 [22,25,29,405], // Hubschrauber · Flugzeug · Rakete · Ufo landet
 [23,154,553], // Dampflok · Bahnschranke schließt · Schnarchen im Zug
 [27,37,44,278,594,1287], // Fahrradklingel · Türklingel · Telefon klingelt · Fahrstuhl kommt an · Eiswagen klingelt · Papagei imitiert Telefon
 [28,48,156,387,581,1356], // Autohupe · Trompete · Schiffshorn · Partytröte · Schiff rammt Eisberg · Elefant niest
 [29,30,66,74,890], // Rakete · Gewitter · Ballon platzt · Feuerwerk · Peitschenknall
 [31,33,130,146,221,251], // Regen · Meeresrauschen · Schritte im Schnee · Waschstraße · Dusche · Rasensprenger
 [34,187,198,674,990], // Feuer knistert · Spiegelei brutzelt · Getränkedose öffnen · Feuerzeug · Brausetablette
 [34,401,674], // Feuer knistert · Feuerspeiender Drache · Feuerzeug
 [36,44,47,663], // Wecker · Telefon klingelt · Kuckucksuhr · Wanduhr tickt
 [37,161,278,286], // Türklingel · U-Boot-Sonar · Fahrstuhl kommt an · Triangel
 [40,41,70,320,1405], // Bohrmaschine · Küchenmixer · Kettensäge · Mikrofon pfeift · Esel beim Zahnarzt
 [41,179,266], // Küchenmixer · Espressomaschine · Drucker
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
 [62,205,209,336,354,1372], // Kuss · Apfelbiss · Kaugummiblase platzt · Schmatzen · Matschige Schritte · Monster frisst Chips
 [65,369,371,1390], // Applaus · Torjubel · Seilspringen · Seehund klatscht
 [66,67,209,212,717,1428], // Ballon platzt · Popcorn poppt · Kaugummiblase platzt · Ketchupflasche spritzt · Korken ziehen · Pfeil mit Saugnapf
 [68,363,366,1015], // Tischtennis · Tennisaufschlag · Billardkugeln · Gummiball hüpft
 [68,1015,1412,1428], // Tischtennis · Gummiball hüpft · Trampolin reißt · Pfeil mit Saugnapf
 [69,77,259,276,674,849], // Schreibmaschine · Fotoapparat · Kugelschreiber klickt · Geldautomat zählt Scheine · Feuerzeug · Tresor knacken
 [69,154,218,266,267], // Schreibmaschine · Bahnschranke schließt · Nähmaschine · Drucker · Papierschredder
 [70,218,246,266,267], // Kettensäge · Nähmaschine · Presslufthammer · Drucker · Papierschredder
 [71,73,405,846], // Roboter · Laserschuss · Ufo landet · Morsezeichen
 [75,1081,1093,1229], // Flipperautomat · Kugelbahn mit Glocke · Springteufel im Kasten · Jackpot am Spielautomaten
 [76,107,1348], // Quietscheente · Hühner gackern · Ente mit Schluckauf
 [78,160,201,202,1144,1371], // Schlüsselbund · Anker werfen · Cocktailshaker · Gläser anstoßen · Kettenrasseln · Ritter auf Treppe
 [104,279,352,356,359,1133,1371], // Hufgetrappel · Rollkoffer auf Treppen · Stöckelschuhe · Marschieren · Stepptanz · Einbruch mit Alarm · Ritter auf Treppe
 [108,356,654,945], // Gorilla trommelt · Marschieren · Waschmaschine hüpft · Wutanfall
 [124,158,179,222], // Wasserhahn tropft · Ruderboot · Espressomaschine · Abfluss gluckert
 [130,354,356,359], // Schritte im Schnee · Matschige Schritte · Marschieren · Stepptanz
 [130,354,544,1381], // Schritte im Schnee · Matschige Schritte · Sprung mit Skateboard · Schlittschuhsturz
 [138,151,251], // Scheibenwischer · Fahrradpumpe · Rasensprenger
 [141,1036,1381], // Bremsen quietschen · Boxenstopp · Schlittschuhsturz
 [144,177,274,276,428,846,861,1228], // Einparkhilfe · Mikrowelle piept · Supermarktkasse · Geldautomat zählt Scheine · Herzmonitor · Morsezeichen · Snackautomat · Quizbuzzer
 [146,179,218,267,651,654], // Waschstraße · Espressomaschine · Nähmaschine · Papierschredder · Staubsauger frisst Socke · Waschmaschine hüpft
 [154,280,291,322,1137], // Bahnschranke schließt · Bahnhofsdurchsage · Gong · Flüstern · Polizeifunk
 [156,160,581], // Schiffshorn · Anker werfen · Schiff rammt Eisberg
 [160,1051,1052,1394], // Anker werfen · Bauchklatscher · Wasserrutsche · Schlauchboot sinkt
 [161,278,282,286,594], // U-Boot-Sonar · Fahrstuhl kommt an · Kirchenglocken · Triangel · Eiswagen klingelt
 [169,279,1440], // Müllabfuhr · Rollkoffer auf Treppen · Einkaufswagen eiert
 [177,181,274,278], // Mikrowelle piept · Toast springt hoch · Supermarktkasse · Fahrstuhl kommt an
 [181,717,1093,1428], // Toast springt hoch · Korken ziehen · Springteufel im Kasten · Pfeil mit Saugnapf
 [187,192,205,471], // Spiegelei brutzelt · Eier aufschlagen · Apfelbiss · Biber fällt Baum
 [193,245,409], // Messer wetzen · Handsäge · Schwertkampf
 [198,251,660], // Getränkedose öffnen · Rasensprenger · Spraydose schütteln
 [198,660,717,990], // Getränkedose öffnen · Spraydose schütteln · Korken ziehen · Brausetablette
 [201,202,390,660], // Cocktailshaker · Gläser anstoßen · Würfeln · Spraydose schütteln
 [205,209,336,471,1372], // Apfelbiss · Kaugummiblase platzt · Schmatzen · Biber fällt Baum · Monster frisst Chips
 [212,354,1431], // Ketchupflasche spritzt · Matschige Schritte · Strohhalm blubbert
 [228,229,430,628,1245,1412], // Reißverschluss · Klettverschluss · Pflaster abziehen · Hose reißt · Geschenk auspacken · Trampolin reißt
 [229,257,267,391], // Klettverschluss · Papier zerknüllen · Papierschredder · Karten mischen
 [257,266,267,793,1245], // Papier zerknüllen · Drucker · Papierschredder · Radieren und wegpusten · Geschenk auspacken
 [274,276,861,1440], // Supermarktkasse · Geldautomat zählt Scheine · Snackautomat · Einkaufswagen eiert
 [276,849,861,1229,1424], // Geldautomat zählt Scheine · Tresor knacken · Snackautomat · Jackpot am Spielautomaten · Sparschwein zerschlagen
 [279,380,1052], // Rollkoffer auf Treppen · Achterbahn · Wasserrutsche
 [279,544,1440], // Rollkoffer auf Treppen · Sprung mit Skateboard · Einkaufswagen eiert
 [282,286,291,594,998], // Kirchenglocken · Triangel · Gong · Eiswagen klingelt · Boxkampf
 [287,898,927], // Xylophon · Pianist verspielt sich · Spieluhr wird langsamer
 [291,293,409,997], // Gong · Schlagzeugbecken · Schwertkampf · Gewichtheben
 [313,921], // Jodeln · Stimmbruch
 [314,319,321,425], // Beatboxen · DJ scratcht · Trommelwirbel · Radio sucht Sender
 [322,425,810,1137], // Flüstern · Radio sucht Sender · Um Ruhe bitten · Polizeifunk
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
 [1015,1093,1412], // Gummiball hüpft · Springteufel im Kasten · Trampolin reißt
 [1229,1424,1437], // Jackpot am Spielautomaten · Sparschwein zerschlagen · Glas zersingen
 [1329,1348,1356,1405], // Frosch singt Oper · Ente mit Schluckauf · Elefant niest · Esel beim Zahnarzt
]

// Keep former titles as aliases for imports and user-added cards.
const previousTitles={
 9:"Hahn",
 41:"Mixer",
 73:"Laser",
 100:"Grille",
 154:"Bahnschranke",
 198:"Dose öffnen",
 209:"Kaugummi platzt",
 259:"Kuli klickt",
 276:"Geldautomat",
 293:"Becken krachen",
 425:"Sendersuche",
 544:"Skateboard springt",
 594:"Eiswagen",
 1093:"Springteufel",
 1229:"Jackpot",
}
