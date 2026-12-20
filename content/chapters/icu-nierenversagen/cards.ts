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
    front: 'Was schützt die Niere, was nicht?',
    back: 'Wirksam: Perfusionsdruck sichern, Volumen nach Bedarf, Überwässerung vermeiden.\nWirksam: HES meiden, Nephrotoxine absetzen, Dosierungen anpassen.\nUnwirksam: Dopamin in Nierendosis, Furosemid, Mannit.\nUnwirksam: Acetylcystein, Theophyllin.',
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
    front: 'Diffusion und Konvektion bei Nierenersatz?',
    back: 'Diffusion: Transport entlang des Konzentrationsgefälles zum Dialysat im Gegenstrom.\nDiffusion erreicht vor allem kleine Moleküle.\nKonvektion: druckgetriebener Wasserfluss nimmt gelöste Stoffe mit (solvent drag).\nKonvektion erreicht auch mittelgroße Moleküle; Ersatz durch Substitutionslösung.',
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
    id: 'nv-rca',
    front: 'Regionale Citratantikoagulation: Prinzip?',
    back: 'Citrat bindet ionisiertes Ca²⁺ vor dem Filter (postfilter 0,25–0,35 mmol/l), Ca-Ersatz vor Rückgabe; Abbau in der Leber zu Bikarbonat.',
  },
  {
    id: 'nv-rca-vorteil',
    front: 'Citrat oder Heparin zur Antikoagulation?',
    back: 'Citrat: längere Filterlaufzeit, weniger Blutungen, keine HIT; nach KDIGO bevorzugt.\nHeparin: systemische Wirkung mit Blutungsrisiko und HIT.\nHeparindosis: Bolus, dann etwa 10–20 IE/kg/h nach aPTT.\nBei HIT Argatroban.',
  },
  {
    id: 'nv-akkumulation',
    front: 'Citratakkumulation?',
    back: 'Bei Leberversagen oder Schock: Gesamt- zu ionisiertem Ca über 2,5, fallendes ionisiertes Ca, Azidose mit Anionenlücke. Citrat reduzieren.',
  },
  {
    id: 'nv-km',
    front: 'Kontrastmittelassoziierte AKI: Prophylaxe?',
    back: 'Isotone Hydrierung bei Risiko, Nephrotoxine pausieren, Menge minimieren; kein Acetylcystein, keine prophylaktische Dialyse.',
  },
  {
    id: 'nv-rhabdo',
    front: 'Rhabdomyolyse: Labor, Urin und Therapie?',
    back: 'CK stark erhöht, Hyperkaliämie, Hyperphosphatämie, frühe Hypokalzämie.\nUrin braun, Teststreifen positiv für Blut, keine Erythrozyten im Sediment.\nFrühe großzügige Kristalloide und hohe Diurese.\nKompartmente prüfen.',
  },
  {
    id: 'nv-acs',
    front: 'Abdominelles Kompartmentsyndrom?',
    back: 'Blasendruck über 20 mmHg mit neuem Organversagen; prärenale Nierenschädigung durch Perfusions- und Abflussstörung. Entlastung.',
  },
  {
    id: 'nv-intox',
    front: 'Welche Gifte sind dialysierbar?',
    back: 'Klein, wasserlöslich, gering proteingebunden, kleines Verteilungsvolumen: Lithium, Methanol, Ethylenglykol, Salicylate, Metformin.',
  },
  {
    id: 'hrs-mechanismus',
    front: 'Wie entsteht das hepatorenale Syndrom?',
    back: 'Pfortaderhochdruck und Stickstoffmonoxid führen zur splanchnischen Vasodilatation.\nDas effektive arterielle Volumen fällt trotz Überwässerung.\nSympathikus, RAAS und Vasopressin verengen die Nierengefäße.\nDie Niere ist dabei morphologisch gesund: ein funktionelles Versagen.',
  },
  {
    id: 'hrs-abgrenzung',
    front: 'Prärenal, hepatorenal oder Tubulusnekrose?',
    back: 'Prärenal: Urin-Na unter 20, FE_Na unter 1 %, Kreatinin fällt nach Volumen.\nHepatorenal: gleiche Werte, aber kein Ansprechen auf Albumin.\nTubulusnekrose: Urin-Na über 40, FE_Na über 2 %, granulierte Zylinder.\nTest: zwei Tage Albumin 1 g/kg/d ohne Diuretika.',
  },
  {
    id: 'hrs-therapie',
    front: 'Wie wird das hepatorenale Syndrom behandelt?',
    back: 'Albumin 1 g/kg am ersten Tag, dann 20–40 g täglich.\nTerlipressin 1 mg alle 4–6 h oder als Infusion; Ansprechen etwa 40 %.\nAuf der Intensivstation gleichwertig: Noradrenalin mit Albumin, MAD plus 10 mmHg.\nHeilend nur die Lebertransplantation; Dialyse überbrückt.',
  },
  {
    id: 'hrs-prophylaxe',
    front: 'Wie beugt man dem hepatorenalen Syndrom vor?',
    back: 'Albumin 8 g je Liter bei großvolumiger Parazentese.\nAlbumin 1,5 g/kg und 1 g/kg bei spontan bakterieller Peritonitis.\nKeine NSAR, keine Aminoglykoside.\nAuslöser früh behandeln: Infektion, Blutung, Diuretikaüberdosierung.',
  },
  {
    id: 'crrt-dosis-prinzip',
    front: 'Was bestimmt die Entfernung eines Medikaments durch CRRT?',
    back: 'Eiweißbindung: nur der freie Anteil wird gesiebt.\nVerteilungsvolumen: großes Volumen schützt vor Entfernung.\nMolekulargewicht und Wasserlöslichkeit.\nAnteil der nichtrenalen Elimination an der Gesamtclearance.',
  },
  {
    id: 'crrt-ladedosis',
    front: 'Ladedosis und Erhaltungsdosis unter CRRT?',
    back: 'Ladedosis nach Verteilungsvolumen, nie reduziert; bei Sepsis eher größer.\nVancomycin 25 mg/kg laden, Fluconazol 800 mg.\nErhaltungsdosis nach Clearance und, wo möglich, nach Spiegel.\n25 ml/kg/h bei 80 kg ersetzen rund 33 ml/min.',
  },
  {
    id: 'crrt-betalaktame',
    front: 'Wie werden Betalaktame unter CRRT dosiert?',
    back: 'Zeitabhängige Wirkung: Zeit über der MHK entscheidet.\nDosis nicht senken, sondern über 3–4 h infundieren.\nMeropenem 1 g alle 8 h, Piperacillin-Tazobactam 4,5 g alle 8 h.\nDie häufigste Fehldosierung ist die Reduktion wie bei chronischer Niereninsuffizienz.',
  },
]

export default cards
