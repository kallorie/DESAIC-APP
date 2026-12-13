import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'raeume',
    front: 'Flüssigkeitsräume des Erwachsenen?',
    back: 'Gesamtkörperwasser etwa 60 % (Mann).\n2/3 intrazellulär, 1/3 extrazellulär.\nExtrazellulär: 3/4 Interstitium, 1/4 Plasma.',
  },
  {
    id: 'glykokalyx',
    front: 'Endotheliale Glykokalyx?',
    back: 'Proteoglykan-Schicht auf dem Endothel, bindet Albumin; bildet mit dem Endothel die Gefäßbarriere. Geschädigt durch Trauma, Ischämie, Sepsis, Hypervolämie.',
  },
  {
    id: 'starling',
    front: 'Revidiertes Starling-Prinzip?',
    back: 'Onkotischer Gradient wirkt nur über der Glykokalyx; geringe Nettofiltration in allen Kapillarabschnitten, Rückfluss über die Lymphe, kaum venöse Rückresorption.',
  },
  {
    id: 'dritter-raum',
    front: 'Dritter Raum?',
    back: 'Postulierter nicht funktioneller Raum; nie sicher belegt. Flüssigkeit verschiebt sich ins Interstitium (Ödem).',
  },
  {
    id: 'verteilung',
    front: 'Verteilung von 1 l Infusion?',
    back: 'Glukose 5 %: etwa 80 ml intravasal.\nKristalloid: etwa 200 ml.\nIsoonkotisches Kolloid: bei Hypovolämie etwa 1000 ml, bei Normovolämie etwa 400 ml.',
  },
  {
    id: 'nacl',
    front: 'Isotone Kochsalzlösung: Problem?',
    back: '154 mmol/l Chlorid → Abnahme der SID → hyperchlorämische Azidose; Assoziation mit Nierenfunktionsstörung.',
  },
  {
    id: 'balanciert',
    front: 'Balancierte Kristalloide?',
    back: 'Physiologisches Chlorid, metabolisierbare Anionen (Acetat, Laktat, Malat) → Bikarbonat. Standardlösung.',
  },
  {
    id: 'hes',
    front: 'HES: Kontraindikationen?',
    back: 'Sepsis, kritisch Kranke, Nierenfunktionsstörung, Verbrennung, Koagulopathie, schwere Lebererkrankung. Nur bei akutem Blutverlust, max. 30 ml/kg/d (HES 130/0,4).',
  },
  {
    id: 'kontext',
    front: 'Kontextsensitiver Volumeneffekt?',
    back: 'Kolloid bei Hypovolämie etwa 100 % intravasal, bei Normo- oder Hypervolämie nur etwa 40 %. Deshalb kein prophylaktisches Kolloid-Preloading.',
  },
  {
    id: 'perspiratio',
    front: 'Perspiratio insensibilis in Narkose?',
    back: 'Etwa 0,5 ml/kg/h über Haut und Atemwege, mit großer Wundfläche bis etwa 1 ml/kg/h.',
  },
  {
    id: 'nuechtern',
    front: 'Volumendefizit nach Nüchternheit?',
    back: 'Bei modernen Nüchternheitsregeln (klare Flüssigkeit bis 2 h) kein relevantes Defizit; keine routinemäßige Auffüllung.',
  },
  {
    id: 'bilanz',
    front: 'Restriktiv oder liberal?',
    back: 'Ziel ist eine annähernd ausgeglichene Bilanz. Zu restriktiv: akute Nierenschädigung. Zu liberal: Ödem, Darmatonie, Lungenkomplikationen.',
  },
  {
    id: 'gdt',
    front: 'Zielgerichtete Volumentherapie?',
    back: 'Bolus 200–250 ml; wiederholen, solange das Schlagvolumen um mehr als 10 % steigt. Sonst Vasopressor oder Inotropikum.',
  },
  {
    id: 'do2',
    front: 'Sauerstoffangebot?',
    back: 'DO₂ = HZV × CaO₂.\nCaO₂ = 1,34 × Hb × SaO₂ + 0,003 × paO₂ (mmHg).\nNormal etwa 1000 ml/min.',
  },
  {
    id: 'anaemie-komp',
    front: 'Kompensation der normovolämen Anämie?',
    back: 'Viskosität ↓, Vorlast und Schlagvolumen ↑, Nachlast ↓, HZV ↑, Umverteilung zu Herz und Gehirn, O₂-Extraktion ↑.',
  },
  {
    id: 'herz',
    front: 'Warum ist das Herz das kritische Organ bei Anämie?',
    back: 'Es extrahiert in Ruhe bereits etwa 70 % des O₂; Mehrbedarf nur über mehr Koronarfluss. Bei KHK Ischämie schon bei Hb 7–10 g/dl.',
  },
  {
    id: 'ebv',
    front: 'Blutvolumen?',
    back: 'Mann etwa 70 ml/kg, Frau etwa 65 ml/kg, Kind etwa 80 ml/kg, Neugeborenes etwa 85–90 ml/kg.',
  },
  {
    id: 'mabl',
    front: 'Tolerabler Blutverlust?',
    back: 'Bei Normovolämie: Blutvolumen × ln(Hb₀ / Hb_min). Linear genähert: Blutvolumen × (Hb₀ − Hb_min) / mittleres Hb.',
  },
  {
    id: 'pbm',
    front: 'Drei Säulen des PBM?',
    back: '1. Präoperative Anämie erkennen und behandeln.\n2. Blutverlust minimieren.\n3. Anämietoleranz nutzen, rational transfundieren.',
  },
  {
    id: 'anaemie-who',
    front: 'Anämie nach WHO?',
    back: 'Mann: Hb unter 13 g/dl.\nFrau: Hb unter 12 g/dl.\nSchwangere: unter 11 g/dl.',
  },
  {
    id: 'eisenmangel',
    front: 'Eisenmangel im Labor?',
    back: 'Hypochrom, mikrozytär; Ferritin unter 30 ng/ml, Transferrinsättigung unter 20 %. Bei Entzündung Ferritin trotz Mangel normal möglich.',
  },
  {
    id: 'eisen-iv',
    front: 'Wann Eisen i.v.?',
    back: 'Wenn bis zur Operation weniger als 6–8 Wochen bleiben, bei Unverträglichkeit oder Resorptionsstörung.',
  },
  {
    id: 'mat',
    front: 'Maschinelle Autotransfusion?',
    back: 'Wundblut absaugen, waschen, Erythrozyten zurückgeben; bis etwa 50 % zurückgewonnen. Keine Faktoren, keine Thrombozyten. Tumor: mit Filter oder Bestrahlung.',
  },
  {
    id: 'anh',
    front: 'Akute normovoläme Hämodilution?',
    back: 'Vollblutentnahme nach Einleitung mit zellfreiem Ersatz; Rückgabe nach Blutstillung mit Faktoren und Thrombozyten.',
  },
  {
    id: 'verduennung',
    front: 'Reihenfolge der Verdünnungskoagulopathie?',
    back: '1. Fibrinogen unter 1,5 g/l (etwa 0,7 Blutvolumina)\n2. Faktoren (Quick unter 40 %)\n3. Thrombozyten unter 50/nl',
  },
  {
    id: 'rahmen',
    front: 'Rahmenbedingungen der Hämostase?',
    back: 'Kern über 35 °C, pH über 7,2, ionisiertes Ca über 1 mmol/l (besser über 1,15), Hb 8–10 g/dl bei Massivblutung.',
  },
  {
    id: 'dosen',
    front: 'Dosierungen bei Massivblutung?',
    back: 'Tranexamsäure 10–15 mg/kg (1 g).\nFibrinogen 2–4 g.\nPPSB 20–25 IE/kg.\nPlasma mindestens 30 ml/kg.\nDesmopressin 0,3 µg/kg über 30 min.\nFaktor XIII 10–20 IE/kg.',
  },
  {
    id: 'verhaeltnis',
    front: 'Plasma zu EK ohne POC-Diagnostik?',
    back: 'Etwa 1 : 1 bis 1 : 2. Massivtransfusion: mindestens 10 EK in 24 h oder Ersatz eines Blutvolumens.',
  },
  {
    id: 'citrat',
    front: 'Citratintoxikation?',
    back: 'Citrat bindet Ca²⁺ → Hypotension, verminderte Kontraktilität, QT-Verlängerung, Gerinnungsstörung. Verstärkt bei Leberinsuffizienz, Hypothermie. Ca ersetzen.',
  },
  {
    id: 'notfall',
    front: 'Blutprodukte im Notfall ohne Blutgruppe?',
    back: 'EK Gruppe 0 (Rh-negativ bei Frauen im gebärfähigen Alter), Plasma Gruppe AB.',
  },
]

export default cards
