import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'ruhepotenzial',
    front: 'Ruhemembranpotenzial: Wert und Zustandekommen?',
    back: '−70 bis −90 mV.\nIonengradienten durch die Na⁺/K⁺-ATPase (3 Na⁺ raus, 2 K⁺ rein) und eine in Ruhe fast nur für Kalium durchlässige Membran.\nDeshalb liegt das Potenzial nahe am Kaliumgleichgewicht von −90 mV.',
  },
  {
    id: 'nernst',
    front: 'Nernst-Gleichung bei 37 °C: Kurzform und Gleichgewichtspotenziale?',
    back: 'E = (61 mV / z) · log([außen]/[innen])\nK⁺ −90 mV · Na⁺ +60 mV · Cl⁻ −65 mV · Ca²⁺ über +120 mV',
  },
  {
    id: 'ap-phasen',
    front: 'Aktionspotenzial: Ablauf und Ionenbewegungen?',
    back: 'Schwelle −55 mV → schneller Na⁺-Einstrom bis etwa +35 mV → Inaktivierung der Na⁺-Kanäle und verzögerter K⁺-Ausstrom (Repolarisation) → Nachhyperpolarisation.\nAlles-oder-nichts; die Reizstärke wird über die Frequenz kodiert.',
  },
  {
    id: 'refraktaer',
    front: 'Absolute und relative Refraktärzeit: Ursache?',
    back: 'Absolut: Natriumkanäle inaktiviert, keine Erregung möglich, am Nerv etwa 1 ms.\nRelativ: Ein Teil der Kanäle ist wieder aktivierbar, eine Erregung gelingt nur mit stärkerem Reiz und kleinerer Amplitude.',
  },
  {
    id: 'la-mechanismus',
    front: 'Warum wirken Lokalanästhetika an häufig erregten Fasern besser?',
    back: 'Sie binden von innen bevorzugt am offenen und am inaktivierten Natriumkanal. Je häufiger der Kanal diese Zustände einnimmt, desto stärker die Blockade (gebrauchsabhängiger Block).\nIm sauren, entzündeten Gewebe liegt mehr protonierte Form vor, die die Membran schlechter durchdringt: schlechtere Wirkung.',
  },
  {
    id: 'fasertypen',
    front: 'Nervenfasertypen: Geschwindigkeit und Funktion?',
    back: 'Aα 70–120 m/s Motorik und Propriozeption\nAβ 30–70 m/s Berührung\nAδ 12–30 m/s schneller Schmerz, Kälte\nB 3–15 m/s präganglionär sympathisch\nC 0,5–2 m/s langsamer Schmerz, Wärme, postganglionär sympathisch',
  },
  {
    id: 'blockadereihenfolge',
    front: 'Blockadereihenfolge im Regionalblock?',
    back: 'Sympathikus (B) → Temperatur und Schmerz (Aδ, C) → Berührung (Aβ) → Motorik (Aα).\nDas sympathische Niveau liegt in der Spinalanästhesie zwei bis sechs Segmente über dem sensiblen.',
  },
  {
    id: 'saltatorisch',
    front: 'Warum leiten markhaltige Fasern schneller?',
    back: 'Myelin erhöht den Membranwiderstand und senkt die Kapazität; umgeladen wird nur an den Schnürringen, wo die Natriumkanäle dicht stehen (saltatorische Leitung).\nFaustregel: etwa 6 m/s je Mikrometer Durchmesser; marklose Fasern wachsen nur mit der Wurzel des Durchmessers.',
  },
  {
    id: 'endplatte-ablauf',
    front: 'Motorische Endplatte: Ablauf in fünf Schritten?',
    back: '1. Aktionspotenzial erreicht die Endigung\n2. Spannungsabhängige Ca²⁺-Kanäle (P/Q-Typ) öffnen\n3. Quantale Freisetzung: etwa 200 Vesikel zu je 10 000 Molekülen ACh\n4. Bindung an beide α-Untereinheiten des nikotinergen Rezeptors, Kanalöffnung, Endplattenpotenzial\n5. Acetylcholinesterase spaltet ACh binnen Millisekunden',
  },
  {
    id: 'sicherheitsreserve',
    front: 'Sicherheitsreserve der Endplatte: Zahl und Konsequenz?',
    back: 'Etwa 75 Prozent der Rezeptoren können blockiert sein, ohne dass die Einzelzuckung abnimmt.\nUmgekehrt: Eine normale Einzelzuckung schließt eine erhebliche Restblockade nicht aus, deshalb ist die TOF-Ratio das empfindlichere Maß.',
  },
  {
    id: 'extrajunktional',
    front: 'Extrajunktionale Rezeptoren: Auslöser und klinische Folgen?',
    back: 'Hochregulation nach Denervierung, Verbrennung, Immobilisation, Sepsis und langer Relaxierung, ab etwa 24 bis 48 Stunden für Monate.\nFolgen: lebensbedrohliche Hyperkaliämie nach Succinylcholin und Resistenz gegenüber nichtdepolarisierenden Relaxanzien.',
  },
  {
    id: 'phase1-vs-nd',
    front: 'Phase-I-Block gegen nichtdepolarisierende Blockade: vier Unterschiede?',
    back: 'Faszikulationen: ja / nein\nFade im TOF: nein / ja\nPosttetanische Potenzierung: nein / ja\nNeostigmin: verstärkt / antagonisiert',
  },
  {
    id: 'fade-ursache',
    front: 'Woher kommt der Fade im Train-of-four?',
    back: 'Nichtdepolarisierende Relaxanzien blockieren auch präsynaptische nikotinerge Rezeptoren, die die Mobilisierung weiterer Vesikel fördern. Bei 2 Hz fällt die Freisetzung deshalb von Reiz zu Reiz ab.',
  },
  {
    id: 'dibucain',
    front: 'Dibucainzahl: Was misst sie?',
    back: 'Die Qualität der Plasmacholinesterase, nicht ihre Menge.\nNormaltyp etwa 80, heterozygot 40–60, homozygot atypisch um 20 mit Wirkverlängerung von Succinylcholin auf Stunden.',
  },
  {
    id: 'tof-grenzwerte',
    front: 'TOF: Reizmuster und Grenzwerte?',
    back: 'Vier Reize mit 2 Hz; beurteilt werden Zahl der Antworten und Ratio T4/T1.\nExtubation ab gemessener Ratio ≥ 0,9.\nNeostigmin erst ab zwei bis drei Antworten zuverlässig, Sugammadex unabhängig von der Tiefe.\nOhne TOF-Antwort: Post-Tetanic Count.',
  },
  {
    id: 'messort',
    front: 'Warum am M. adductor pollicis messen?',
    back: 'Er erholt sich später als Zwerchfell und Larynx. Ist der Daumen erholt, ist es der Rest ebenfalls.\nFür die Intubationsbedingungen bildet der M. orbicularis oculi das Zwerchfell besser ab.',
  },
  {
    id: 'restblockade',
    front: 'Warum ist eine TOF-Ratio von 0,7 gefährlich?',
    back: 'Beeinträchtigte Schluck- und Schutzreflexe mit Aspirationsgefahr und abgeschwächte hypoxische Atemantwort über die Carotiskörperchen.\nKlinische Zeichen wie Kopfheben schließen die Restblockade nicht aus.',
  },
  {
    id: 'myasthenie-lems',
    front: 'Myasthenia gravis und Lambert-Eaton: Angriffspunkt und Relaxanzienverhalten?',
    back: 'Myasthenie: postsynaptische Rezeptorantikörper, empfindlich gegenüber nichtdepolarisierenden, relativ resistent gegenüber Succinylcholin.\nLambert-Eaton: präsynaptische Calciumkanalantikörper, empfindlich gegenüber beiden Typen, Kraftzunahme nach Betätigung.',
  },
  {
    id: 'synapse-quanten',
    front: 'Quantale Transmitterfreisetzung?',
    back: 'Ein Vesikel gleich ein Quant, an der Endplatte etwa 0,5 mV Miniaturpotenzial; Quantenzahl steil calciumabhängig.',
  },
  {
    id: 'synapse-latenz',
    front: 'Synaptische Verzögerung?',
    back: 'Etwa 0,5 ms durch Freisetzung und Diffusion; summiert sich bei polysynaptischen Bahnen.',
  },
  {
    id: 'synapse-rezeptortypen',
    front: 'Ionotrop und metabotrop?',
    back: 'Ionotrop: nAChR, GABA-A, Glycin, AMPA, NMDA, Wirkung in ms. Metabotrop: mAChR, adrenerg, Opioid, GABA-B über G-Proteine.',
  },
  {
    id: 'synapse-anaesthetika',
    front: 'Wo greifen Anästhetika synaptisch an?',
    back: 'Propofol, Barbiturate, Etomidat, Benzodiazepine, Volatile verstärken GABA-A; Ketamin und Lachgas blockieren NMDA.',
  },
  {
    id: 'synapse-mg-aminoglykoside',
    front: 'Was schwächt die präsynaptische Freisetzung?',
    back: 'Magnesium, Aminoglykoside und Calciumantagonisten; sie verstärken die Wirkung von Relaxanzien.',
  },
  {
    id: 'synapse-summation',
    front: 'Zeitliche und räumliche Summation?',
    back: 'Zeitlich: Eingänge rascher als die Zeitkonstante von 15 ms. Räumlich: viele Synapsen gleichzeitig. Entscheidung am Axonhügel.',
  },
  {
    id: 'reflex-mono-poly',
    front: 'Dehnungsreflex und Beugereflex?',
    back: 'Mono: Ia-Afferenz direkt auf α-Motoneuron, kurze Latenz. Poly: Interneurone, mehrere Segmente, Antagonistenhemmung, ermüdbar.',
  },
  {
    id: 'reflex-mac-spinal',
    front: 'Wo entsteht die mit der MAC gemessene Immobilität?',
    back: 'Überwiegend im Rückenmark durch Dämpfung des nozizeptiven Beugereflexes, nicht im Kortex.',
  },
  {
    id: 'reflex-gamma',
    front: 'Aufgabe der γ-Motoneurone?',
    back: 'Sie spannen die intrafusalen Fasern vor, sodass die Muskelspindel auch bei verkürztem Muskel messfähig bleibt.',
  },
  {
    id: 'reflex-vegetativ',
    front: 'Welche Reflexe bleiben in tiefer Narkose erhalten?',
    back: 'Reflexe mit vegetativer Efferenz, etwa okulokardialer Reflex und Bradykardie bei Peritonealzug; Abhilfe durch Reizende oder Atropin.',
  },
  {
    id: 'endplatte-extrajunktional',
    front: 'Extrajunktionale Rezeptoren: Folgen?',
    back: 'Nach Denervierung, Verbrennung, Immobilisation, Sepsis: Hyperkaliämie durch Succinylcholin, Resistenz gegen nicht depolarisierende Relaxanzien.',
  },
  {
    id: 'endplatte-sicherheitsfaktor',
    front: 'Sicherheitsfaktor der Endplatte?',
    back: 'Zuckung fällt erst ab etwa 70 % Rezeptorbesetzung ab, verschwindet bei 90 %; deshalb TOF-Ratio statt Einzelzuckung.',
  },
  {
    id: 'kanalerkrankung-myotonie',
    front: 'Myotonien und Anästhesie?',
    back: 'Succinylcholin, Kälte und Zittern lösen generalisierte Myotonie aus, die Relaxanzien nicht lösen; Normothermie entscheidend.',
  },
  {
    id: 'kanalerkrankung-paralyse',
    front: 'Periodische Paralysen: Auslöser?',
    back: 'Hypokaliäme Form: Kohlenhydrate, Insulin, Katecholamine. Hyperkaliäme Form: Kaliumzufuhr, Fasten, Kälte.',
  },
]

export default cards
