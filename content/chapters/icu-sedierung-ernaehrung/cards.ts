import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'ie-analg-first',
    front: 'Analgesie-zuerst-Konzept?',
    back: 'Schmerz mit NRS oder Behavioral Pain Scale erfassen und behandeln, bevor sediert wird; Opioide als Basis.',
  },
  {
    id: 'ie-rass-ziel',
    front: 'Ziel-RASS ohne besondere Indikation?',
    back: '0 bis −1: wach, ruhig, kooperativ. Dokumentation mindestens einmal pro Schicht.',
  },
  {
    id: 'ie-tief-ind',
    front: 'Indikationen für tiefe Sedierung?',
    back: 'Erhöhter Hirndruck, schweres ARDS mit Bauchlage oder Relaxierung, Status epilepticus, Lebensende.',
  },
  {
    id: 'ie-tief-folgen',
    front: 'Folgen tiefer Frühsedierung?',
    back: 'Längere Beatmung und Liegedauer, mehr Delir, höhere Letalität.',
  },
  {
    id: 'ie-pris',
    front: 'Propofol-Infusionssyndrom?',
    back: 'Metabolische Azidose, Rhabdomyolyse, Hypertriglyzeridämie, Rhythmusstörungen, Herzversagen; Dosis unter etwa 4 mg/kg/h.',
  },
  {
    id: 'ie-benzo',
    front: 'Benzodiazepine auf der Intensivstation?',
    back: 'Kumulation, Delirrisiko; Domäne Krampfanfälle und Alkohol- oder Benzodiazepinentzug.',
  },
  {
    id: 'ie-alpha2',
    front: 'α₂-Agonisten zur Sedierung?',
    back: 'Dexmedetomidin, Clonidin: erweckbar, kaum Atemdepression; Bradykardie, Hypotonie; keine tiefe Sedierung.',
  },
  {
    id: 'ie-inhal',
    front: 'Inhalative Sedierung?',
    back: 'Isofluran oder Sevofluran über Reflektorsystem; gut steuerbar, rasches Erwachen; Narkosegasabsaugung nötig.',
  },
  {
    id: 'ie-delir-def',
    front: 'Delir: Kennzeichen?',
    back: 'Akuter Beginn, fluktuierender Verlauf, gestörte Aufmerksamkeit und Bewusstsein; oft hypoaktiv.',
  },
  {
    id: 'ie-delir-folgen',
    front: 'Folgen eines Delirs?',
    back: 'Längere Beatmung und Liegedauer, höhere Letalität, langfristige kognitive Defizite.',
  },
  {
    id: 'ie-delir-risiko',
    front: 'Risikofaktoren für das Delir?',
    back: 'Alter, kognitive Vorschädigung, Alkohol, Sepsis, Hypoxie, Schmerz, Schlafentzug, Immobilisation, Fixierung, Benzodiazepine, Anticholinergika.',
  },
  {
    id: 'ie-cam',
    front: 'CAM-ICU positiv wenn?',
    back: 'Merkmal 1 (akut/fluktuierend) und 2 (Unaufmerksamkeit) plus Merkmal 3 (RASS ≠ 0) oder 4 (unorganisiertes Denken).',
  },
  {
    id: 'ie-cam-rass',
    front: 'Voraussetzung der CAM-ICU?',
    back: 'RASS −3 oder wacher; bei −4 und −5 nicht beurteilbar.',
  },
  {
    id: 'ie-delir-prev',
    front: 'Delirprävention?',
    back: 'Schmerztherapie, flache Sedierung, keine Benzodiazepine, Aufwach- und Spontanatmungsversuche, Frühmobilisation, Orientierung, Schlaf, Angehörige.',
  },
  {
    id: 'ie-delir-ther',
    front: 'Delirtherapie?',
    back: 'Auslöser behandeln; symptomatisch α₂-Agonisten oder niedrig dosierte Neuroleptika (EKG wegen QT); Benzodiazepine nur bei Entzug.',
  },
  {
    id: 'ie-akut-stoff',
    front: 'Stoffwechsel der Akutphase?',
    back: 'Stresshormone: Glukoneogenese, Proteolyse, Insulinresistenz; endogene Energie nicht unterdrückbar, daher Aufbau über etwa 3 Tage.',
  },
  {
    id: 'ie-kcal',
    front: 'Energie- und Proteinziel?',
    back: 'Etwa 20–25 kcal/kg/d, Protein 1,2–1,5 g/kg/d; bevorzugt indirekte Kalorimetrie.',
  },
  {
    id: 'ie-adip',
    front: 'Bezugsgewicht bei Adipositas?',
    back: 'Korrigiertes Gewicht: Sollgewicht plus ein Teil des Übergewichts, sonst Überschätzung.',
  },
  {
    id: 'ie-enteral',
    front: 'Enterale Ernährung: wann und warum?',
    back: 'Innerhalb von 24–48 h beim stabilen Patienten; erhält Mukosa, weniger Infektionen. Aufschub bei unkontrolliertem Schock, Ischämie.',
  },
  {
    id: 'ie-parenteral',
    front: 'Wann parenteral?',
    back: 'Ergänzend, wenn enteral das Ziel nicht erreicht wird; primär nur bei nicht nutzbarem Darm.',
  },
  {
    id: 'ie-refeeding',
    front: 'Refeeding-Syndrom?',
    back: 'Insulin verschiebt Phosphat, Kalium, Magnesium in Zellen; Rhythmusstörungen, Atemschwäche, Wernicke. Start mit etwa 10 kcal/kg/d, Thiamin vorher.',
  },
  {
    id: 'ie-bz',
    front: 'Blutzuckerziel?',
    back: 'Etwa 8–10 mmol/l (140–180 mg/dl); strenge Normoglykämie erhöht Hypoglykämien.',
  },
  {
    id: 'ie-gastroparese',
    front: 'Gastroparese: Therapie?',
    back: 'Auslöser reduzieren; Metoclopramid oder Erythromycin; postpylorische Sonde.',
  },
  {
    id: 'ie-sup',
    front: 'Stressulkusprophylaxe?',
    back: 'Nur bei Risiko (Koagulopathie, lange Beatmung, Schock); PPI oder H₂-Blocker; Nachteil Pneumonie, C.-difficile.',
  },
  {
    id: 'ie-ogilvie',
    front: 'Ogilvie-Syndrom?',
    back: 'Akute Pseudoobstruktion des Kolons mit Zökumdilatation und Perforationsgefahr; Neostigmin oder endoskopische Dekompression.',
  },
  {
    id: 'ie-iah',
    front: 'IAH-Grade?',
    back: 'I 12–15, II 16–20, III 21–25, IV über 25 mmHg; normal etwa 5–7 mmHg.',
  },
  {
    id: 'ie-acs',
    front: 'Abdominelles Kompartmentsyndrom?',
    back: 'IAP anhaltend über 20 mmHg mit neuer Organdysfunktion; APP = MAP − IAP mindestens 60 mmHg; Dekompression.',
  },
  {
    id: 'ie-alv',
    front: 'Akutes Leberversagen: Definition und Ursachen?',
    back: 'Koagulopathie und Enzephalopathie ohne vorbestehende Lebererkrankung; Paracetamol, Virushepatitis, Medikamente, Pilze.',
  },
  {
    id: 'ie-alv-hirn',
    front: 'Hirnödem beim Leberversagen?',
    back: 'Ammoniak wird zu Glutamin, Astrozyten schwellen; Atemweg sichern, Natrium hoch-normal, Ammoniak senken.',
  },
  {
    id: 'ie-alv-gerinnung',
    front: 'INR beim akuten Leberversagen?',
    back: 'Prognosemarker; trotz hohem INR wenig Blutungsneigung, Faktoren nur bei Blutung oder vor Eingriffen.',
  },
  {
    id: 'ie-mov',
    front: 'Multiorganversagen: Prognose?',
    back: 'Letalität steigt mit Zahl und Dauer der versagenden Organe; Verlauf mit SOFA beschreiben.',
  },
  {
    id: 'ie-doppel',
    front: 'Prinzip der Doppelwirkung?',
    back: 'Symptomlindernde Dosis ist gerechtfertigt, auch wenn sie als unbeabsichtigte Nebenwirkung das Leben verkürzen kann.',
  },
]

export default cards
