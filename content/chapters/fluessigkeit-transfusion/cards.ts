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
  {
    id: 'sid-prinzip',
    front: 'Warum wirkt eine Infusionslösung auf den Säure-Basen-Haushalt?',
    back: 'Über ihre Differenz der starken Ionen, nicht über ihren pH-Wert.\nSID unter etwa 24 mmol/l azidifiziert, deutlich darüber alkalisiert.',
  },
  {
    id: 'sid-neutral',
    front: 'Welche Ionendifferenz ist säure-basen-neutral?',
    back: 'Etwa 24 mmol/l, entsprechend dem Bikarbonat des Plasmas.\nPlasma selbst hat etwa 40 mmol/l, davon binden Albumin und Phosphat rund 16 mmol/l.',
  },
  {
    id: 'nacl-azidose',
    front: 'Säure-Basen-Wirkung von NaCl 0,9 %?',
    back: 'SID null → hyperchlorämische Azidose mit normaler Anionenlücke.\nChlorid 154 mmol/l; relevant ab etwa 2–3 l.',
  },
  {
    id: 'kein-bikarbonat',
    front: 'Warum enthält keine Infusionslösung Bikarbonat?',
    back: 'Es fällt mit Kalzium als Calciumcarbonat aus und entweicht als Kohlendioxid durch den Beutel.\nErsatz: Acetat, Laktat, Malat, Gluconat.',
  },
  {
    id: 'acetat-vs-laktat',
    front: 'Acetat gegenüber Laktat als Puffer?',
    back: 'Acetat: Abbau in allen Geweben, HWZ Minuten, weniger Sauerstoffbedarf, stört die Laktatmessung nicht.\nLaktat: nur Leber, HWZ etwa 1 h, kumuliert bei Schock und Leberinsuffizienz.',
  },
  {
    id: 'ringer-laktat-osmo',
    front: 'Nachteil von Ringer-Laktat beim Schädel-Hirn-Trauma?',
    back: '273 mosmol/l, also leicht hypoton → begünstigt das Hirnödem.\nZusätzlich Störung der Laktatmessung.',
  },
  {
    id: 'malat-gluconat',
    front: 'Malat und Gluconat als Pufferanionen?',
    back: 'Malat: zweiwertig, verbraucht zwei Protonen, kombiniert mit Acetat.\nGluconat: nur teilweise metabolisiert, Rest renal; erhöht die SID der Lösung.',
  },
  {
    id: 'kalzium-citrat-zugang',
    front: 'Kalziumhaltige Lösung und Blutkonserve über einen Zugang?',
    back: 'Klassisch verboten: Kalzium neutralisiert Citrat → Gerinnsel im Schlauch.\nIn Studien kaum nachweisbar, Trennung bleibt aber einfach und sicher.',
  },
  {
    id: 'albumin-safe',
    front: 'Ergebnis der SAFE-Studie?',
    back: 'Albumin 4 % gegen NaCl 0,9 % bei etwa 7.000 Intensivpatienten: kein Unterschied in der Sterblichkeit, Volumenverhältnis etwa 1 : 1,4.\nUntergruppe Schädel-Hirn-Trauma: Sterblichkeit unter Albumin erhöht.',
  },
  {
    id: 'albumin-hepatologie',
    front: 'Belegte Albuminindikationen in der Hepatologie?',
    back: 'Großvolumige Parazentese über 5 l: etwa 8 g je entferntem Liter.\nSpontan bakterielle Peritonitis: Vorbeugung des hepatorenalen Syndroms.\nHepatorenales Syndrom: mit Terlipressin.',
  },
  {
    id: 'ppv-bedingungen',
    front: 'Voraussetzungen für Pulsdruck- und Schlagvolumenvariation?',
    back: 'Kontrollierte Beatmung ohne Spontanatmung, Atemzugvolumen mindestens 8 ml/kg, Sinusrhythmus, geschlossener Thorax, normaler intraabdomineller Druck.',
  },
  {
    id: 'plr',
    front: 'Passiver Beinhebetest?',
    back: 'Reversibler Eigenvolumenbolus von etwa 300 ml.\nAuch bei Spontanatmung und Vorhofflimmern verwertbar; Messung in der ersten Minute nötig.\nNicht bei erhöhtem intrakraniellem Druck.',
  },
  {
    id: 'volumenreagibel-nicht-indikation',
    front: 'Ist Volumenreagibilität eine Indikation für Volumen?',
    back: 'Nein. Etwa die Hälfte gesunder Menschen ist volumenreagibel.\nEin Bolus ist erst mit einem Zeichen unzureichender Perfusion begründet.',
  },
  {
    id: 'hb-im-verlauf',
    front: 'Warum ist der Hämoglobinwert bei akuter Blutung unzuverlässig?',
    back: 'Er bildet das Defizit erst nach Umverteilung ab: bei raschem Verlust zu hoch, bei fehlendem Volumenersatz durch Hämokonzentration verfälscht.\nEntscheidend sind Verlauf, Blutungsgeschwindigkeit und physiologische Zeichen.',
  },
  {
    id: 'physiologische-trigger',
    front: 'Physiologische Transfusionstrigger?',
    back: 'Neue ST-Veränderung oder Rhythmusstörung, neue Wandbewegungsstörung, ScvO₂ unter 60 %, Sauerstoffextraktion über 50 %, unerklärter Laktatanstieg.',
  },
  {
    id: 'ek-einzeln',
    front: 'Wie wird im Korridor transfundiert?',
    back: 'Einzeln und nach jeder Einheit neu bewerten; ein EK hebt das Hb ohne laufende Blutung um etwa 1 g/dl.\nBei Massivblutung gilt der Korridor nicht.',
  },
]

export default cards
