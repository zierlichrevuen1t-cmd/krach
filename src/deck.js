// IDs are permanent. Each topic contains easy, medium and tricky prompts.
// Both the browser and the room server derive their tiers from this table.
const topics=[
 {name:"Tiere", rows:[
  [0, 1, 2, 3, 5, 7, 8, 9, 11, 12, 13, 14, 16, 17, 82, 84, 85, 87, 97, 104, 107],
  [15, 18, 81, 88, 91, 95, 100, 103, 108, 448, 464, 1390],
  [113, 115, 468, 471, 474, 478, 483, 1287, 1329, 1348, 1356, 1359, 1391, 1405],
 ]},
 {name:"Natur & Wetter", rows:[
  [30, 31, 32, 33, 34, 119, 123, 124, 126, 131, 134, 136],
  [121, 125, 128, 130, 487, 500, 505, 510, 1046, 1056],
  [159, 498, 504, 507, 878, 1061, 1078, 1206, 1384, 1386],
 ]},
 {name:"Unterwegs", rows:[
  [20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 138, 141, 144, 156, 176],
  [139, 140, 142, 145, 151, 157, 158, 168, 171, 174, 280, 547, 551, 593, 594],
  [146, 154, 160, 161, 163, 169, 279, 519, 536, 553, 563, 581, 1036, 1037, 1136, 1261, 1338, 1341],
 ]},
 {name:"Zu Hause", rows:[
  [36, 37, 39, 40, 43, 44, 45, 46, 47, 76, 79, 221, 228, 229, 234, 242, 255, 256, 675],
  [70, 78, 218, 219, 225, 226, 232, 238, 241, 243, 245, 246, 254, 257, 430, 611, 628, 629, 635, 650, 662, 663, 669, 759, 1245],
  [222, 249, 251, 604, 612, 620, 622, 651, 652, 654, 660, 672, 674, 780, 1315, 1316, 1424],
 ]},
 {name:"Essen & Trinken", rows:[
  [41, 42, 63, 67, 177, 181, 187, 188, 198, 200, 202, 204, 205, 209, 336, 713],
  [180, 185, 193, 199, 208, 211, 213, 235, 236, 681, 688, 705, 711, 717, 721, 726, 730, 735, 990],
  [179, 191, 192, 195, 196, 201, 212, 685, 695, 738, 861, 1284, 1314, 1431, 1432, 1437],
 ]},
 {name:"Körper & Gefühle", rows:[
  [53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 322, 323, 325, 327, 328, 330, 331, 333, 334, 335, 337, 346, 360, 939, 945],
  [329, 343, 351, 352, 353, 354, 356, 920, 921, 941, 946, 960, 975],
  [432, 810, 948, 958, 964, 969, 976, 979, 1299, 1436],
 ]},
 {name:"Musik & Bühne", rows:[
  [48, 49, 50, 51, 65, 282, 286, 291, 295, 313, 314, 316, 321, 387, 641, 894, 922],
  [284, 285, 287, 289, 290, 298, 302, 303, 304, 307, 309, 310, 318, 905, 924, 1009, 1172, 1249, 1254],
  [288, 293, 301, 319, 320, 359, 896, 898, 914, 927, 929, 1235, 1251, 1253, 1265, 1324, 1327, 1332, 1416],
 ]},
 {name:"Technik & Alltag", rows:[
  [77, 259, 264, 265, 271, 272, 274, 278, 281, 427, 1228],
  [69, 261, 262, 266, 267, 273, 599, 790, 800, 815, 823, 827, 847, 852, 866, 1138, 1421],
  [270, 276, 425, 426, 428, 771, 793, 795, 817, 829, 834, 846, 849, 867, 980, 985, 1133, 1137, 1269, 1281, 1309, 1440],
 ]},
 {name:"Sport & Spiele", rows:[
  [66, 68, 368, 369, 371, 373, 380, 390, 399, 888, 999, 1015, 1051, 1084],
  [363, 365, 366, 370, 375, 382, 385, 392, 396, 886, 997, 998, 1005, 1025, 1034, 1050, 1052, 1055],
  [75, 391, 394, 544, 1012, 1019, 1031, 1043, 1063, 1081, 1093, 1103, 1104, 1114, 1345, 1381, 1394, 1412, 1428, 1429],
 ]},
 {name:"Film & Fantasie", rows:[
  [71, 72, 73, 74, 402, 403, 409, 416, 1144, 1243],
  [401, 404, 405, 406, 421, 890, 1149, 1154, 1183, 1197, 1244, 1372],
  [415, 1125, 1140, 1168, 1181, 1184, 1204, 1214, 1224, 1226, 1229, 1361, 1366, 1371],
 ]},
 ]
const featured=[0,1,2].map(k=>topics.flatMap(t=>t.rows[k]).sort((a,b)=>a-b))
const topicOf=new Map(topics.flatMap((t,k)=>t.rows.flat().map(id=>[id,k])))
// Keep the familiar deck available as an optional selection.
const classics=new Set(
[0, 1, 2, 3, 5, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 36, 37, 40, 41, 42, 43, 44, 46, 47, 48, 49, 50, 51, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 81, 84, 85, 87, 91, 97, 100, 104, 107, 108, 124, 130, 134, 138, 141, 142, 144, 146, 151, 154, 156, 158, 160, 161, 169, 177, 179, 181, 187, 191, 192, 193, 198, 201, 202, 204, 205, 209, 212, 218, 221, 222, 228, 229, 245, 246, 251, 257, 259, 261, 266, 267, 271, 274, 276, 278, 279, 280, 282, 286, 287, 291, 293, 295, 303, 313, 314, 319, 320, 321, 322, 323, 325, 327, 328, 330, 331, 333, 334, 335, 336, 337, 346, 352, 354, 356, 359, 363, 365, 366, 368, 369, 371, 375, 380, 385, 387, 390, 391, 392, 401, 403, 405, 409, 425, 428, 430, 432, 464, 471, 483, 544, 553, 581, 594, 628, 641, 651, 654, 660, 663, 674, 717, 780, 793, 810, 846, 849, 861, 890, 894, 898, 921, 927, 939, 941, 945, 990, 997, 998, 999, 1015, 1036, 1051, 1052, 1081, 1093, 1133, 1137, 1144, 1228, 1229, 1243, 1245, 1287, 1329, 1348, 1356, 1371, 1372, 1381, 1390, 1394, 1405, 1412, 1424, 1428, 1431, 1437, 1440])

// Sound families keep similar performances apart, even across different names.
// A card may belong to several families.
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
 // Cross-topic sounds in the expanded selection.
 [82, 15, 1391, 84, 85],
 [88, 17, 288, 259],
 [103, 13, 290, 289],
 [95, 16, 468, 1197],
 [448, 5, 157],
 [113, 327, 1055, 375],
 [474, 91, 115, 1356],
 [478, 1329, 11, 1359, 1078],
 [18, 87, 316, 1436],
 [31, 119, 30, 505, 878],
 [123, 124, 222, 498, 622],
 [131, 1338, 1051, 504, 510],
 [125, 136, 500, 471, 759],
 [121, 487, 1206, 1386, 128],
 [1056, 487, 1431, 990],
 [130, 1046, 1384, 1381],
 [126, 257, 735, 208],
 [134, 1386, 1197],
 [157, 26, 21, 24, 142, 519, 1037],
 [176, 20, 468, 243, 1316, 1133],
 [139, 144, 145, 551, 154, 177, 278, 823, 867],
 [168, 551, 23, 547, 553],
 [174, 104, 1034, 5],
 [28, 593, 888, 387, 1183],
 [159, 505, 32, 878],
 [141, 382, 1136, 1005],
 [25, 563, 22, 405],
 [151, 241, 1084, 242, 1394],
 [39, 45, 651, 652, 612, 1429],
 [43, 222, 1315, 1309],
 [226, 78, 849, 1138],
 [46, 232, 385, 635, 261],
 [37, 611, 866, 281, 599],
 [40, 219, 218, 427, 979],
 [245, 70, 759, 1140],
 [256, 254, 430, 628, 229],
 [255, 432, 228, 536],
 [234, 1437, 1424, 1005, 662],
 [669, 259, 265, 262, 790, 1125],
 [629, 604, 1428, 1093],
 [620, 209, 396, 399, 66],
 [650, 211, 212, 847, 660],
 [187, 249, 180, 185, 188, 42],
 [200, 202, 201, 1265, 681],
 [681, 235, 236, 695, 1332],
 [193, 195, 196, 685],
 [205, 726, 213, 1284, 1372],
 [198, 721, 717, 1314, 1235],
 [199, 204, 711, 990],
 [191, 705, 17, 79],
 [738, 336, 63, 730, 713],
 [351, 593, 334, 316],
 [946, 60, 346, 948, 1299],
 [960, 1341, 780, 939],
 [329, 328, 360, 56],
 [353, 354, 352, 356, 958],
 [327, 958, 997, 1345, 976],
 [964, 54, 59, 1348],
 [969, 331, 58, 1361, 1416],
 [975, 553, 36, 55],
 [920, 921, 97],
 [48, 1172, 310, 309, 914, 370, 1416],
 [49, 295, 298, 929],
 [304, 302, 303, 307, 301],
 [285, 663, 139, 61, 846],
 [51, 922, 924, 896, 1329],
 [50, 905, 321, 293, 1324, 1332],
 [314, 1214, 1254, 1253],
 [318, 319, 1327, 1226],
 [641, 1249, 1009, 815],
 [65, 894, 369, 1251],
 [264, 69, 266, 267, 817, 800],
 [273, 270, 425, 829, 1137],
 [44, 272, 827, 1287, 1309],
 [77, 1269, 1125],
 [274, 852, 276, 861, 1421, 1229],
 [428, 980, 985, 243, 823],
 [834, 71, 405, 406, 421],
 [373, 1055, 375, 1052],
 [1015, 1012, 68, 363, 1104],
 [365, 886, 392, 1103],
 [1025, 1019, 1043, 998],
 [1050, 1412, 1224, 604],
 [402, 416, 7, 1372],
 [72, 404, 1154, 1361],
 [1144, 1149, 1371, 1168, 409],
 [1183, 1184, 1181],
 [403, 1366, 278],
 [73, 1204, 405, 406],
 [1244, 282, 284],
 [290, 391, 394, 390],
 [163, 847, 185, 211],
 [251, 249, 675, 674],
 [611, 356, 958],
 [795, 351, 604],
 [771, 1206, 74],
 [507, 354, 620],
 [1061, 131, 1051],
 [1235, 1251, 387],
 [426, 266, 218],
 [280, 829, 1137],
 [1281, 1440, 279],
 [1114, 1254, 1253],
 [1063, 536, 196],
 [125, 360, 136],
 [1031, 354, 1381],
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
 113:"Fisch schnappt nach Luft",
 145:"Rückwärtsfahrender Lkw",
 159:"Segel flattert",
 168:"Bus öffnet die Türen",
 421:"Spiel vorbei",
 468:"Wolf heult mit einer Sirene",
 504:"Schneeball trifft Fenster",
 507:"Sumpf saugt Schuh ein",
 612:"Ventilator schlägt bei jeder Drehung an",
 681:"Löffel in der Tasse",
 800:"Stifte kratzen auf Papier",
 867:"Hotelkarte piept, Schloss klickt",
 896:"Orchester stimmt sich ein",
 920:"Sehr hohe Piepsstimme",
 985:"Klopfender Magnet im MRT",
 1061:"Kiesel hüpft auf Wasser",
 1114:"Musik stoppt, Stühle scharren",
 1168:"Ritter fällt vom Pferd",
 1197:"Dschungelschrei beim Schwingen",
 1224:"Comicfigur hüpft auf einer Feder",
 1226:"Spielmusik bleibt hängen",
 1235:"Sektkorken knallt, Menschen jubeln",
 1265:"Besteck ans Glas klopfen",
 1281:"Einkaufstüte reißt, Äpfel kullern weg",
 1299:"Baby mag Brei nicht",
 1309:"Handy in der Badewanne",
 1315:"Zahnbürste fällt ins Klo",
 1316:"Toaster löst Alarm aus",
 1338:"Fahrrad fährt in Pfütze",
 1341:"Autotür auf Finger",
 1361:"Hexe hustet",
 1386:"Lawine nach einem Ruf",
 1429:"Springseil im Ventilator",
}
