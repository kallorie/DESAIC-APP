import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'nv-ursachen',
    front: 'Ursachen der AKI und Verteilung?',
    back: 'Prärenal etwa 70 %, renal etwa 20 %, postrenal etwa 10 %; auf der Intensivstation meist multifaktoriell (Sepsis, Hypoperfusion, Nephrotoxine).',
  },
  {
    id: 'nv-prognose',
    front: 'Prognose der AKI auf der Intensivstation?',
    back: 'Bestimmt durch die Grunderkrankung: isoliert niedrige, im Multiorganversagen hohe Letalität. Meist Erholung, Risiko chronischer Nierenerkrankung steigt.',
  },
  {
    id: 'nv-kreatinin-grenzen',
    front: 'Warum ist Kreatinin ein später Marker?',
    back: 'Steigt erst bei GFR-Verlust über etwa 50 % und verzögert; abhängig von Muskelmasse, durch Verdünnung falsch niedrig.',
  },
  {
    id: 'nv-phasen',
    front: 'Verlaufsphasen der AKI?',
    back: 'Schädigung, oligurische oder normourische Phase, polyurische Phase mit Wasser- und Kaliumverlust, Restitution.',
  },
  {
    id: 'nv-komplikationen',
    front: 'Komplikationen der AKI?',
    back: 'Überwässerung, Hyperkaliämie, metabolische Azidose, Hyperphosphatämie, Urämie (Enzephalopathie, Perikarditis, Blutung), Infektionen.',
  },
  {
    id: 'nv-oligurie',
    front: 'Vorgehen bei Oligurie?',
    back: 'Katheter prüfen, Obstruktion per Sonographie ausschließen, Volumenreagibilität und MAD, Nephrotoxine absetzen, Diuretika nur bei Überwässerung.',
  },
  {
    id: 'nv-wirksam',
    front: 'Was schützt die Niere nachweislich?',
    back: 'Perfusionsdruck sichern, Volumen nach Bedarf, Überwässerung vermeiden, HES meiden, Nephrotoxine absetzen, Dosierungen anpassen.',
  },
  {
    id: 'nv-unwirksam',
    front: 'Was schützt die Niere nicht?',
    back: 'Dopamin in Nierendosis, Furosemid, Mannit, Acetylcystein, Theophyllin.',
  },
  {
    id: 'nv-furosemid',
    front: 'Stellenwert von Furosemid bei AKI?',
    back: 'Kein Einfluss auf Prognose oder Erholung; nur zur Volumenkontrolle bei Ansprechen oder als Überbrückung.',
  },
  {
    id: 'nv-ernaehrung',
    front: 'Ernährung bei AKI?',
    back: 'Keine Proteinrestriktion; unter Nierenersatz 1,0–1,5 g/kg/d Aminosäuren; wasserlösliche Vitamine, Spurenelemente und Phosphat ersetzen.',
  },
  {
    id: 'nv-aeiou',
    front: 'Notfallindikationen zur Nierenersatztherapie?',
    back: 'AEIOU: refraktäre Azidose, Elektrolyte (Hyperkaliämie), Intoxikation, Overload, Urämie (Perikarditis, Enzephalopathie).',
  },
  {
    id: 'nv-hyperk',
    front: 'Akuttherapie der Hyperkaliämie?',
    back: 'Kalzium (Membranstabilisierung), Insulin-Glukose, β₂-Mimetika, ggf. Bikarbonat (Shift); Elimination durch Diuretika oder Dialyse.',
  },
  {
    id: 'nv-timing',
    front: 'Zeitpunkt des Nierenersatzes ohne Notfallindikation?',
    back: 'Früher stadienbasierter Beginn ohne Überlebensvorteil; verzögerte Strategie erspart einem Teil den Nierenersatz. Entscheidung nach Verlauf.',
  },
  {
    id: 'nv-diffusion',
    front: 'Diffusion bei Nierenersatz?',
    back: 'Stofftransport entlang des Konzentrationsgefälles zum Dialysat im Gegenstrom; effektiv für kleine Moleküle.',
  },
  {
    id: 'nv-konvektion',
    front: 'Konvektion bei Nierenersatz?',
    back: 'Druckgetriebener Wasserfluss nimmt gelöste Stoffe mit (solvent drag); erreicht mittelgroße Moleküle; Ersatz durch Substitutionslösung.',
  },
  {
    id: 'nv-verfahren',
    front: 'CVVH, CVVHD, CVVHDF?',
    back: 'Kontinuierliche venovenöse Hämofiltration (Konvektion), Hämodialyse (Diffusion), Hämodiafiltration (beides).',
  },
  {
    id: 'nv-ihd',
    front: 'Vor- und Nachteile der intermittierenden Hämodialyse?',
    back: 'Höchste Clearance kleiner Moleküle, ideal bei Hyperkaliämie und Intoxikation, Mobilisation möglich; Hypotension, kontraindiziert bei erhöhtem ICP.',
  },
  {
    id: 'nv-crrt',
    front: 'Vorteile kontinuierlicher Verfahren?',
    back: 'Kreislaufstabilität, gleichmäßige Volumen- und Elektrolytkontrolle, keine ICP-Spitzen. Nachteile: Antikoagulation, Kosten, Immobilisation.',
  },
  {
    id: 'nv-letalitaet',
    front: 'Kontinuierlich oder intermittierend: Letalität?',
    back: 'Kein Unterschied in Metaanalysen; Wahl nach Kreislauf, ICP und Verfügbarkeit.',
  },
  {
    id: 'nv-dosis',
    front: 'Dosis der CRRT?',
    back: 'Erreichte Effluentdosis 20–25 ml/kg/h; meist 25–30 ml/kg/h verordnen. Höhere Dosen ohne Vorteil.',
  },
  {
    id: 'nv-praepost',
    front: 'Prä- vs. Postdilution?',
    back: 'Prädilution: längere Filterlaufzeit, geringere Effizienz. Postdilution: effizienter, höhere Filtrationsfraktion und Gerinnungsgefahr.',
  },
  {
    id: 'nv-ff',
    front: 'Filtrationsfraktion?',
    back: 'Anteil des Plasmaflusses, der als Ultrafiltrat abgepresst wird; bei Postdilution unter etwa 20–25 % halten.',
  },
  {
    id: 'nv-zugang',
    front: 'Gefäßzugang für Nierenersatz?',
    back: 'Großlumiger Doppellumenkatheter, bevorzugt rechte V. jugularis interna, dann V. femoralis; V. subclavia meiden.',
  },
  {
    id: 'nv-pk',
    front: 'Pharmakokinetik unter CRRT?',
    back: 'Wasserlösliche, gering proteingebundene Medikamente (β-Laktame, Vancomycin) werden eliminiert; Unterdosierung droht. Spiegel und Tabellen nutzen.',
  },
  {
    id: 'nv-rca',
    front: 'Regionale Citratantikoagulation: Prinzip?',
    back: 'Citrat bindet ionisiertes Ca²⁺ vor dem Filter (postfilter 0,25–0,35 mmol/l), Ca-Ersatz vor Rückgabe; Abbau in der Leber zu Bikarbonat.',
  },
  {
    id: 'nv-rca-vorteil',
    front: 'Citrat vs. Heparin?',
    back: 'Citrat: längere Filterlaufzeit, weniger Blutungen, keine HIT; bevorzugt nach KDIGO. Heparin: systemische Wirkung, Blutung, HIT.',
  },
  {
    id: 'nv-akkumulation',
    front: 'Citratakkumulation?',
    back: 'Bei Leberversagen oder Schock: Gesamt- zu ionisiertem Ca über 2,5, fallendes ionisiertes Ca, Azidose mit Anionenlücke. Citrat reduzieren.',
  },
  {
    id: 'nv-heparin',
    front: 'Heparin bei CRRT?',
    back: 'Bolus, dann etwa 10–20 IE/kg/h nach aPTT; bei HIT Argatroban.',
  },
  {
    id: 'nv-km',
    front: 'Kontrastmittelassoziierte AKI: Prophylaxe?',
    back: 'Isotone Hydrierung bei Risiko, Nephrotoxine pausieren, Menge minimieren; kein Acetylcystein, keine prophylaktische Dialyse.',
  },
  {
    id: 'nv-rhabdo',
    front: 'Rhabdomyolyse: Labor und Therapie?',
    back: 'CK stark erhöht, Myoglobinurie, Hyperkaliämie, Hyperphosphatämie, frühe Hypokalzämie. Frühe großzügige Kristalloide, hohe Diurese, Kompartmente prüfen.',
  },
  {
    id: 'nv-rhabdo-urin',
    front: 'Urinbefund bei Myoglobinurie?',
    back: 'Brauner Urin, Teststreifen positiv für Blut, keine Erythrozyten im Sediment.',
  },
  {
    id: 'nv-acs',
    front: 'Abdominelles Kompartmentsyndrom?',
    back: 'Blasendruck über 20 mmHg mit neuem Organversagen; prärenale Nierenschädigung durch Perfusions- und Abflussstörung. Entlastung.',
  },
  {
    id: 'nv-hrs',
    front: 'Hepatorenales Syndrom?',
    back: 'Funktionelles Nierenversagen bei Leberzirrhose durch renale Vasokonstriktion; Albumin und Terlipressin, definitiv Transplantation.',
  },
  {
    id: 'nv-intox',
    front: 'Welche Gifte sind dialysierbar?',
    back: 'Klein, wasserlöslich, gering proteingebunden, kleines Verteilungsvolumen: Lithium, Methanol, Ethylenglykol, Salicylate, Metformin.',
  },
]

export default cards
