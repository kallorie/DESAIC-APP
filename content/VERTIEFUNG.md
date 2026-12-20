# Vertiefung auf EDAIC-Niveau: priorisierte Liste und Status

Diese Datei steuert die tägliche Vertiefung der Kapitel. Jeden Tag werden fünf Kapitel bearbeitet. Auf Wunsch des
Nutzers werden zuerst alle Kapitel mit Status **prüfen** abgearbeitet, von oben nach unten, und erst danach die
Kapitel mit Status **offen**. Nach der Bearbeitung steht dort **vertieft** mit Datum und
Pull Request. Sind alle Zeilen vertieft, ist die Aufgabe beendet.

## Maßstab „EDAIC-Tiefe“

Ein Kapitel gilt als vertieft, wenn alle Punkte erfüllt sind:

1. **Inhalt gegen die Lehrbücher geprüft.** Die zugehörigen Kapitel in Zwißler (Anästhesiologie), Morgan & Mikhail
   (Clinical Anesthesiology, 7. Aufl.) und, für Grundlagen und Allgemeinanästhesie, Striebel (Die Anästhesie, Bd. 1)
   sind gelesen. Was dort prüfungsrelevant ist und im Kapitel fehlte, ist ergänzt; Zahlen, Dosen und Grenzwerte sind
   abgeglichen und gegebenenfalls auf aktuelle Leitlinien gebracht. Länge allein ist kein Kriterium.
2. **Umfang als Richtwert.** Klinische Kapitel und Grundlagenkapitel etwa 4.000 Wörter oder mehr in `content.mdx`,
   sechs bis acht Abschnitte, jeder mit `<Kurz>`, `<Lang>` und wo sinnvoll `<Vertiefung>`.
3. **Abbildungen.** Jeder Abschnitt hat mindestens eine eigene Abbildung (`STIL.md`, Abschnitt Abbildungen).
4. **Fragen und Karten.** Mindestens zwölf Fragen (MTF und SBA) mit Begründungen, die auch die falschen Aussagen
   erklären; 20 bis 35 Lernkarten. Neue Abschnitte bekommen eigene Fragen und Karten.
5. **Glossar.** Neue Fachbegriffe stehen im Glossar des Kapitels, ohne Doppelungen im Projekt.
6. `meta.ts`: Quellen mit Kapitel und Seiten ergänzt, `version` erhöht, `minutes` angepasst.

## Vorgehen je Kapitel

1. Kapitel lesen, Lehrbuchkapitel aus `meta.ts` und dem Inhaltsverzeichnis heraussuchen und lesen.
2. Fehlende Themen als neue Abschnitte oder Unterabschnitte ergänzen, bestehende Abschnitte in `<Lang>` und
   `<Vertiefung>` vertiefen, Angaben korrigieren.
3. Abbildungen, Fragen, Karten und Glossar ergänzen; Rechenlogik mit Tests unter `src/__tests__/`.
4. `npm test`, `npx tsc --noEmit`, `npm run lint`, `npm run build`; neue Abbildungen im Build ansehen.
5. Zeile unten auf **vertieft** setzen, Wörter nachher eintragen.

## Liste

Bewertung vom 16.12.2026, Stand `main` bei Commit `da2090e`. Wörter = Wörter in `content.mdx`. Die Reihenfolge
folgt dem Abstand zur EDAIC-Tiefe und dem Prüfungsgewicht; Kapitel über 4.000 Wörter stehen am Ende und werden gegen
die Lehrbücher **geprüft** und gezielt ergänzt.

| Nr. | Kapitel | Wörter vorher | Abschn. | Fragen | Karten | Wichtigste Lücken laut Lehrbuchabgleich | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | neurointensivmedizin | 2.251 | 5 | 20 | 30 | Subarachnoidalblutung auf der Intensivstation (Vasospasmus, verzögerte Ischämie), Meningitis und Enzephalitis; Abschnitte zum Hirndruck und Status ohne Vertiefung | vertieft 16.12.2026, #80, 4.336 Wörter |
| 2 | chronischer-schmerz | 1.990 | 5 | 20 | 32 | Medikamentöse Therapie neuropathischer Schmerzen mit Dosen und Evidenz, chronischer postoperativer Schmerz und Phantomschmerz, opioidinduzierte Hyperalgesie | vertieft 16.12.2026, #80, 3.925 Wörter |
| 3 | notfaelle | 2.196 | 5 | 20 | 32 | Metabolische Notfälle (Hypoglykämie, diabetische Ketoazidose, hyperosmolares Syndrom), Intra- und Interhospitaltransport, hypertensiver Notfall | vertieft 16.12.2026, #80, 4.065 Wörter |
| 4 | icu-sedierung-ernaehrung | 2.380 | 5 | 20 | 32 | Akute Pankreatitis, Stressulkusprophylaxe und GI-Blutung, Scores (SOFA, APACHE II, SAPS), Frühmobilisation und Post-Intensive-Care-Syndrom | vertieft 16.12.2026, #80, 4.010 Wörter |
| 5 | pharm-weitere | 1.521 | 7 | 9 | 22 | Pharmaka der Inneren Medizin: Psychopharmaka, Antiepileptika, Diuretika, Glukokortikoide und Immunsuppressiva, Interaktionen (Serotoninsyndrom, MAO-Hemmer); zu wenige Fragen | vertieft 16.12.2026, #80, 3.937 Wörter |
| 6 | begleiterkrankungen | 2.015 | 5 | 20 | 32 | PR 79 ist gemergt; ohne Doppelung zu den Innere-Kapiteln vertiefen: Niere und Leber, Hämatologie (Anämie, Polyzythämie, Methämoglobinämie), Transplantierte, Myopathien, Parkinson und MS | vertieft 17.12.2026, #81, 3.877 Wörter |
| 7 | pharm-gerinnung | 2.067 | 8 | 9 | 30 | Heparininduzierte Thrombozytopenie, Bridging, Dosierungstabellen DOAK bei Niereninsuffizienz, P2Y12-Hemmer und Stents; zu wenige Fragen | vertieft 17.12.2026, #81, 3.922 Wörter |
| 8 | physik-gase-fluss | 2.011 | 8 | 9 | 22 | SI-Einheiten und Druckumrechnung, Befeuchtung und Wärme-Feuchte-Tauscher, Henry, Graham und Fick, Poynting-Effekt; zu wenige Fragen | vertieft 17.12.2026, #81, 4.195 Wörter |
| 9 | pharm-vegetativ | 2.249 | 10 | 9 | 38 | Pharmakologie der Sympathomimetika und Sympatholytika knapp, Alpha2-Agonisten, Ganglienblocker, Organophosphatvergiftung; zu wenige Fragen | vertieft 17.12.2026, #81, 3.756 Wörter |
| 10 | physio-lebensphasen | 2.406 | 10 | 9 | 38 | Neugeborenenkreislauf und Umstellung, Pharmakokinetik in der Schwangerschaft und Stillzeit, Uteroplazentarer Blutfluss; zu wenige Fragen | vertieft 17.12.2026, #81, 3.958 Wörter |
| 11 | uro-ortho-laparoskopie | 2.510 | 5 | 20 | 32 | Viszeral- und bariatrische Chirurgie, Fast-Track/ERAS, Nierenchirurgie und Zystektomie, Endoprothetik und Gelenkersatz im Detail | vertieft 17.12.2026, #82, 4.374 Wörter |
| 12 | hno-auge-mkg | 2.571 | 5 | 20 | 32 | Tonsillektomie bei Kindern, Tracheotomie, Strabismus und PONV, Zahnheilkunde und Sedierung, Mittelohr und N2O | vertieft 17.12.2026, #82, 4.085 Wörter |
| 13 | physik-monitoring | 2.589 | 8 | 9 | 24 | Ultraschall- und Dopplerphysik, Messprinzipien des Herzzeitvolumens (Fick, Thermodilution, Pulskontur), Fiberoptik; zu wenige Fragen | vertieft 17.12.2026, #82, 4.005 Wörter |
| 14 | thermoregulation | 2.591 | 10 | 9 | 38 | Hitzschlag und Hypothermie in der Intensivmedizin, gezieltes Temperaturmanagement, Dantrolen-Pharmakologie; zu wenige Fragen | vertieft 17.12.2026, #82, 4.034 Wörter |
| 15 | neuro-erregung-endplatte | 2.603 | 6 | 7 | 18 | Synapsen und Neurotransmitter, Schmerzleitung, Rückenmark, autonome Reflexbögen, Kanalerkrankungen; zu wenige Fragen und Karten | vertieft 17.12.2026, #82, 3.951 Wörter |
| 16 | akutschmerztherapie | 2.636 | 7 | 10 | 24 | Dosierungstabellen Nichtopioide und Opioide, Ketamin und Lidocain i.v., Schmerztherapie bei Kindern und Opioidgewöhnten, Regionale Katheterverfahren | vertieft 17.12.2026, #83, 5.495 Wörter |
| 17 | pharm-lokalanaesthetika | 2.689 | 7 | 9 | 24 | Strukturklassen und Metabolismus (Ester, Amide), Pharmakokinetik nach Applikationsort, Methämoglobinämie, Lipidtherapie im Detail; zu wenige Fragen | vertieft 17.12.2026, #83, 4.674 Wörter |
| 18 | endokrinium-stoffwechsel | 2.769 | 10 | 9 | 38 | Diabetische Ketoazidose und hyperosmolares Syndrom, Karzinoid, Akromegalie, Glukokortikoid-Substitution mit Dosen; zu wenige Fragen | vertieft 17.12.2026, #83, 5.288 Wörter |
| 19 | physik-elektrizitaet | 2.787 | 8 | 9 | 24 | Mikroschock und Makroschock quantitativ, Impedanz und Wechselstrom, Schrittmacher und Elektrokauter; zu wenige Fragen | vertieft 17.12.2026, #83, 4.814 Wörter |
| 20 | physik-narkosegeraet | 2.848 | 8 | 9 | 23 | Niedrigflussnarkose und Gasbilanz, Zentrale Gasversorgung und Farbkodierung, Spülung und Gerätecheck im Detail, Beatmungsgerätetypen; zu wenige Fragen | vertieft 17.12.2026, #83, 4.777 Wörter |
| 21 | icu-sepsis | 2.864 | 9 | 10 | 24 | Infektfokus (Pneumonie, Peritonitis, Katheterinfektion), multiresistente Erreger und Hygiene, Pilzinfektionen, Steroide, Immunparalyse | vertieft 19.12.2026, #87, 4.178 Wörter |
| 22 | physik-statistik | 2.996 | 8 | 10 | 24 | Konfidenzintervalle, Überlebensanalyse, ROC-Kurve, Nichtunterlegenheit, Number Needed to Treat im Detail | vertieft 19.12.2026, #87, 3.813 Wörter |
| 23 | kreislauf-herzfunktion | 3.394 | 7 | 8 | 21 | EKG-Grundlagen und Ionenströme, Kreislaufregulation (Baroreflex, RAAS), Mikrozirkulation und Starling, Lungenkreislauf; zu wenige Fragen | vertieft 19.12.2026, #87, 4.733 Wörter |
| 24 | geriatrische-patienten | 3.140 | 7 | 10 | 20 | Demenz und Einwilligung, Sturzrisiko, präoperative Optimierung (Prähabilitation) | vertieft 20.12.2026, #88, 4.027 Wörter |
| 25 | neuroanaesthesie | 3.169 | 6 | 20 | 32 | Wirbelsäulen- und Rückenmarkverletzung, Epilepsiechirurgie, tiefe Hirnstimulation, Sitzende Position und Luftembolie | vertieft 20.12.2026, #88, 4.370 Wörter |
| 26 | pharm-iv-anaesthetika | 3.182 | 7 | 9 | 23 | Dexmedetomidin, Pharmakokinetik-Modelle für TCI (Marsh, Schnider, Eleveld), Propofolinfusionssyndrom im Detail; zu wenige Fragen | vertieft 20.12.2026, #88, 4.021 Wörter |
| 27 | pharm-relaxanzien | 3.208 | 7 | 9 | 27 | Pharmakokinetik der Einzelsubstanzen, Butyrylcholinesterase-Mangel mit Dibucainzahl, Relaxanzien bei neuromuskulären Erkrankungen; zu wenige Fragen | vertieft 20.12.2026, #88, 4.058 Wörter |
| 28 | perioperative-komplikationen | 3.230 | 6 | 20 | 32 | Anaphylaxie-Algorithmus, Nervenläsionen, Augenschäden, Zahnschäden, Awareness, Lokalanästhetikaintoxikation | vertieft 20.12.2026, #88, 3.963 Wörter |
| 29 | icu-nierenversagen | 3.247 | 7 | 20 | 34 | Hepatorenales Syndrom, Elektrolytnotfälle (Hyperkaliämie) und Dosierung von Antiinfektiva unter Nierenersatz | vertieft 20.12.2026, #90, 3.864 Wörter |
| 30 | leber-gastrointestinal | 3.304 | 10 | 9 | 38 | Akutes Leberversagen, Aszites, hepatische Enzephalopathie, portale Hypertension; zu wenige Fragen | vertieft 20.12.2026, #90, 3.965 Wörter |
| 31 | thoraxanaesthesie | 3.316 | 6 | 20 | 32 | Mediastinoskopie und Mediastinaltumor, Bronchoskopie und Stents, Lungentransplantation, Ösophaguschirurgie | vertieft 20.12.2026, #90, 4.187 Wörter |
| 32 | notfall-reanimation | 3.328 | 10 | 10 | 24 | Reanimation in Sondersituationen (Schwangerschaft, Hypothermie, Trauma), eCPR, Atemwegsstrategie | vertieft 20.12.2026, #90, 3.817 Wörter |
| 33 | regionalanaesthesie-peripher | 3.328 | 7 | 10 | 24 | Kopf- und Halsblockaden, Blockaden an Fuß und Knie, Kinder | vertieft 20.12.2026, #90, 4.154 Wörter |
| 34 | pharm-herz-kreislauf | 3.489 | 9 | 9 | 37 | Antihypertensiva, Nitrate und Phosphodiesterasehemmer, Levosimendan; zu wenige Fragen | vertieft 20.12.2026, #91, 4.104 Wörter |
| 35 | anaesthesie-geburtshilfe | 3.493 | 7 | 10 | 24 | Neugeborenenversorgung, Uterotonika und Tokolytika, Fetales Monitoring | vertieft 20.12.2026, #91, 3.841 Wörter |
| 36 | trauma-verbrennungen | 3.496 | 7 | 20 | 37 | Kinder- und Alterstrauma, Damage Control Surgery | vertieft 20.12.2026, #91, 3.940 Wörter |
| 37 | herz-gefaesschirurgie | 3.572 | 8 | 11 | 22 | Herztransplantation und Assist-Systeme, angeborene Herzfehler bei Erwachsenen, TAVI und Hybrid-OP, endovaskuläre Aortenchirurgie | vertieft 20.12.2026, #91, 4.049 Wörter |
| 38 | fluessigkeit-transfusion | 3.730 | 7 | 14 | 30 | Albumin, balancierte Lösungen im Detail, Transfusionstrigger nach Leitlinie | vertieft 17.12.2026, #84, 4.332 Wörter |
| 39 | icu-schock-haemodynamik | 3.784 | 7 | 10 | 23 | Messprinzipien des Herzzeitvolumens, Echokardiographie auf der Intensivstation, mechanische Kreislaufunterstützung | vertieft 17.12.2026, #84, 4.434 Wörter |
| 40 | aufwachraum | 4.191 | 8 | 15 | 29 | Abgleich mit Zwißler Kap. 71 | vertieft 17.12.2026, #84, 5.101 Wörter |
| 41 | regionalanaesthesie-rueckenmarknah | 4.315 | 8 | 12 | 18 | Abgleich mit Zwißler Kap. 51–53; zu wenige Karten | vertieft 17.12.2026, #84, 5.219 Wörter |
| 42 | pharm-opioide-analgetika | 4.320 | 8 | 9 | 34 | Abgleich mit Zwißler Kap. 19–20; zu wenige Fragen | vertieft 17.12.2026, #84, 5.140 Wörter |
| 43 | icu-beatmung-ards | 4.468 | 7 | 10 | 19 | Atemmechanik, ECMO, Bauchlage im Detail; zu wenige Karten | vertieft 17.12.2026, #85, 4.810 Wörter |
| 44 | atemwegsmanagement | 4.675 | 7 | 9 | 26 | Abgleich mit Zwißler Kap. 41–47; zu wenige Fragen | vertieft 17.12.2026, #85, 6.226 Wörter |
| 45 | blut-gerinnung | 4.715 | 10 | 9 | 38 | Immunsystem und perioperative Immunreaktion (Zwißler Kap. 65); zu wenige Fragen | vertieft 17.12.2026, #85, 4.962 Wörter |
| 46 | kinderanaesthesie | 5.020 | 9 | 13 | 22 | Abgleich mit Zwißler Kap. 89 | vertieft 17.12.2026, #85, 5.161 Wörter |
| 47 | niere-wasser-elektrolyte | 5.031 | 8 | 12 | 30 | Abgleich mit Zwißler Kap. 7–8; Kalzium, Magnesium, Phosphat | vertieft 17.12.2026, #85, 5.765 Wörter |
| 48 | praeop-evaluation | 5.086 | 9 | 12 | 19 | Abgleich mit Zwißler Kap. 1–11; zu wenige Karten | vertieft 18.12.2026, #86, 5.689 Wörter |
| 49 | saeure-basen-haushalt | 5.147 | 8 | 13 | 32 | Abgleich mit Zwißler Kap. 9 | vertieft 18.12.2026, #86, 5.584 Wörter |
| 50 | pharm-inhalationsanaesthetika | 5.162 | 9 | 15 | 33 | Abgleich mit Zwißler Kap. 21 | vertieft 18.12.2026, #86, 5.755 Wörter |
| 51 | pharm-pk-pd | 5.184 | 11 | 12 | 32 | Abgleich mit Zwißler Kap. 13 | vertieft 18.12.2026, #86, 5.783 Wörter |
| 52 | atmung-sauerstofftransport | 5.362 | 10 | 11 | 25 | Atemmechanik (Compliance, Resistance, Surfactant, Atemarbeit) und Atemregulation (CO₂-Antwortkurve) laut Abgleichsbericht nur gestreift | vertieft 18.12.2026, #86, 6.479 Wörter |
| 53 | narkosetiefe-eeg | 5.949 | 7 | 9 | 29 | Abgleich mit Zwißler Kap. 28; zu wenige Fragen | vertieft 19.12.2026, #87, 6.251 Wörter |
| 54 | innere-lunge | 2.559 | 6 | 11 | 19 | Neu aus PR 79: Lehrbuchabgleich (Morgan Kap. 24, Zwißler); Schlafapnoe, pulmonale Hypertonie, Lungenfunktion präoperativ vertiefen; zu wenige Fragen und Karten | vertieft 20.12.2026, #91, 3.205 Wörter |
| 55 | innere-herz-kreislauf | 2.589 | 5 | 14 | 21 | Neu aus PR 79: Lehrbuchabgleich (Morgan Kap. 21, ESC/ESAIC-Leitlinie 2022); Klappenvitien, Herzinsuffizienz, Schrittmacher und ICD | vertieft 20.12.2026, #92, 3.602 Wörter |
| 56 | innere-endokrin-neuromuskulaer | 2.642 | 6 | 13 | 20 | Neu aus PR 79: Lehrbuchabgleich (Morgan Kap. 34–35, Zwißler Kap. 85, 106); Schilddrüse, Phäochromozytom, Myasthenie | vertieft 20.12.2026, #92, 3.383 Wörter |
| 57 | befundinterpretation | 2.851 | 6 | 14 | 21 | Neu aus PR 79: Abgleich mit EDAIC-Teil-2-Format; Blutgase, Gerinnung, Echo vertiefen | vertieft 20.12.2026, #92, 3.220 Wörter |
| 58 | ethik-palliativmedizin | 3.135 | 6 | 12 | 22 | Neu aus PR 79: Lehrbuchabgleich (Zwißler, Morgan Kap. 58); Abbildungen ergänzen | vertieft 20.12.2026, #92, 3.424 Wörter |
| 59 | reanimation-neugeborene-kinder | 3.206 | 6 | 12 | 21 | Neu aus PR 79: Abgleich mit ERC 2025 und Zwißler; Kinderdosierungen, Neugeborenenversorgung | vertieft 20.12.2026, #92, 3.456 Wörter |
| 60 | allgemeinanaesthesie | 4.183 | 8 | 15 | 24 | Neu aus PR 79: Länge erreicht; Lehrbuchabgleich, Karten ergänzen | vertieft 19.12.2026, #87, 4.206 Wörter |

Die Kapitel aus PR 79 sind seit dem 16.12.2026 als Zeilen 54–60 aufgenommen. Spätere neue Kapitel werden nach ihrem Merge
bewertet und hier angehängt, bevor die Liste als abgeschlossen gilt.

## Quellenangaben

Beim Lehrbuchabgleich am 17.12.2026 fiel auf, dass die Zwißler-Quellen in vielen Kapiteln nicht stimmten: 14 Kapitel nannten eine Kapitelnummer, die es nicht gibt oder die zu einem anderen Thema gehört, und die Seitenzahlen aller 135 Zwißler-Quellen waren gegenüber der Druckausgabe verschoben. Beides wurde in PR 81 für die ganze App gegen das Inhaltsverzeichnis korrigiert. Für neue Quellen gilt: Kapitelnummer, Kapiteltitel und Seitenbereich aus `vertiefung/outline-zwissler.txt` übernehmen, nicht aus dem Gedächtnis.
