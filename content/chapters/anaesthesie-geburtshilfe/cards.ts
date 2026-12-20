import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'plazenta',
    front: 'Welche Substanzen passieren die Plazenta bevorzugt?',
    back: 'Klein, lipophil, nichtionisiert (Fick-Diffusion).\nAlle Anästhetika außer Muskelrelaxanzien treten rasch über.',
  },
  {
    id: 'fm',
    front: 'F/M-Ratio systemischer Opioide?',
    back: 'Pethidin 1,0 · Nalbuphin 0,97 · Morphin 0,92 · Remifentanil 0,88 · Sufentanil 0,81 · Fentanyl 0,57 · Alfentanil 0,3.',
  },
  {
    id: 'ionenfalle',
    front: 'Was ist die Ionenfalle?',
    back: 'Schwache Basen (LA, Opioide) werden bei fetaler Azidose stärker ionisiert und können nicht zurückdiffundieren → Anreicherung beim Feten.',
  },
  {
    id: 'schmerz',
    front: 'Leitung des Geburtsschmerzes?',
    back: 'Eröffnung: viszeral, C-Fasern, Th10–L1.\nAustreibung: zusätzlich somatisch, Aδ-Fasern, N. pudendus S2–S4.',
  },
  {
    id: 'pda',
    front: 'Periduralanalgesie unter der Geburt: Dosierung?',
    back: 'Ropivacain 0,1–0,175 % oder Bupivacain 0,1–0,125 % + Sufentanil 0,5–0,75 µg/ml.\nPCEA-Bolus 4–6 ml, Sperrzeit 10–15 min oder programmierte Boli.',
  },
  {
    id: 'testdosis',
    front: 'Warum keine klassische Testdosis in der Geburtshilfe?',
    back: 'Sie übersteigt die analgetische Dosis (motorischer Block), und Adrenalin ist bei wehenbedingter Herzfrequenzvariabilität unzuverlässig. Stattdessen fraktionierte Gabe.',
  },
  {
    id: 'spinalanalgesie',
    front: 'Wann eignet sich eine Spinalanalgesie zur vaginalen Geburt?',
    back: 'Mehrgebärende ab etwa 6 cm, Geburt in 1–2 h erwartet.\nBupivacain 2,5 mg oder Ropivacain 4–5 mg + Sufentanil 5 µg; Dauer 1,5–2 h.',
  },
  {
    id: 'remi',
    front: 'Remifentanil-PCA unter der Geburt?',
    back: 'Nur bei Kontraindikation gegen rückenmarknahe Verfahren.\nBolus 0,25–1 µg/kg; kontinuierliche Pulsoxymetrie, Sauerstoff, Fachpersonal ständig anwesend.',
  },
  {
    id: 'rcog',
    front: 'Dringlichkeitskategorien der Sectio (RCOG)?',
    back: '1: akute Lebensgefahr · 2: Gefährdung ohne Lebensgefahr · 3: frühe Entbindung ohne Gefährdung · 4: elektiv.\nNotfallsectio in Deutschland: E-E-Zeit höchstens 20 min.',
  },
  {
    id: 'spinal-sectio',
    front: 'Spinalanästhesie zur Sectio: Dosierung?',
    back: 'Bupivacain 0,5 % hyperbar 1,5–1,6 ml + Sufentanil 5 µg, Morphin 100–150 µg für postoperative Analgesie. Ziel Th4.',
  },
  {
    id: 'hypotonie',
    front: 'Hypotonie nach Spinalanästhesie: Definition und Prophylaxe?',
    back: 'Abfall über 20 % oder unter 100 mmHg systolisch.\nLinksseitenlage 15–30°, Kohydratation, Phenylephrin (prophylaktische Infusion etwa 25–50 µg/min, Ziel ≥ 90 % des Ausgangswerts).',
  },
  {
    id: 'ephedrin',
    front: 'Warum Phenylephrin statt Ephedrin?',
    back: 'Ephedrin passiert die Plazenta, aktiviert den fetalen Sympathikus und ist mit fetaler Azidose verbunden.',
  },
  {
    id: 'ita-sectio',
    front: 'Ablauf der Allgemeinanästhesie zur Sectio?',
    back: 'Natriumcitrat, Linksseitenlage, Team schnittbereit, Präoxygenierung, RSI (Thiopental 4–5 mg/kg oder Propofol 2 mg/kg + Succinylcholin 1 mg/kg), volatil 1 MAC, Opioid nach Abnabelung.',
  },
  {
    id: 'intubation',
    front: 'Fehlgeschlagene Intubation in der Geburtshilfe?',
    back: 'Etwa 1:443. Keine wiederholten Versuche; Oxygenierung über Maske oder supraglottischen Atemweg, gemeinsame Entscheidung über Fortsetzung oder Aufwachen.',
  },
  {
    id: 'pdph',
    front: 'Postpunktioneller Kopfschmerz nach Duraperforation?',
    back: 'Duraperforation bei 0,5–3 % der PDA; Kopfschmerz danach 50–70 %.\nAnalgetika, Koffein; nach 24–48 h Blutpatch 15–25 ml Eigenblut.',
  },
  {
    id: 'haematom',
    front: 'Peridurales Hämatom in der Schwangerschaft?',
    back: 'Selten (etwa 1:200 000), meist bei HELLP oder Antikoagulation. Verdacht: sofort MRT und operative Entlastung.',
  },
  {
    id: 'praeeklampsie',
    front: 'Definition der Präeklampsie?',
    back: 'Hypertonie über 140/90 mmHg ab der 20. Woche mit Proteinurie oder Organbeteiligung.\nSchwer: ≥ 160 systolisch oder ≥ 110 diastolisch.',
  },
  {
    id: 'mg',
    front: 'Magnesiumsulfat bei Präeklampsie?',
    back: 'Bolus 4–6 g über 20 min, dann 1–2 g/h.\nTherapeutisch 2–3,5 mmol/l; Reflexe erlöschen etwa ab 4–5, Atemlähmung ab etwa 6–7,5 mmol/l.\nAntidot Calcium.',
  },
  {
    id: 'ita-pe',
    front: 'Allgemeinanästhesie bei Präeklampsie: Besonderheiten?',
    back: 'Blutdruckanstieg bei Laryngoskopie verhindern (Remifentanil 1 µg/kg oder Magnesium 40 mg/kg), kein Ketamin, Larynxödem, verlängerte Relaxanswirkung unter Magnesium.',
  },
  {
    id: 'hellp',
    front: 'HELLP-Syndrom?',
    back: 'Hämolyse (LDH ↑, Haptoglobin ↓), Leberwerte ↑, Thrombozyten unter 100/nl.\nKomplikationen: DIC, Abruptio, Nierenversagen, Leberhämatom.',
  },
  {
    id: 'pph',
    front: 'Definition und Ursachen der PPH?',
    back: 'Über 500 ml vaginal, über 1000 ml Sectio (schwer über 1000/1500 ml).\n4 T: Tonus, Tissue, Trauma, Thrombin.',
  },
  {
    id: 'uterotonika',
    front: 'Uterotonika bei PPH?',
    back: 'Oxytocin (nie schneller Bolus) → Sulproston (max. 500 µg/h, 1500 µg/Tag).\nCarbetocin 100 µg zur Prophylaxe.\nMethylergometrin: Vasokonstriktion, nicht bei Präeklampsie.',
  },
  {
    id: 'gerinnung-pph',
    front: 'Gerinnungstherapie bei PPH?',
    back: 'Tranexamsäure 1 g früh, Fibrinogen 2–4 g, EK:FFP etwa 1:1, Thrombozyten; Normothermie, Kalzium, pH.',
  },
  {
    id: 'fruchtwasser',
    front: 'Fruchtwasserembolie?',
    back: 'Etwa 1:50 000, meist bei der Kindsentwicklung. Hypoxie, Hypotonie, Krampfanfall, Kreislaufstillstand, DIC. Letalität 11–43 %. Supportiv, bei Reanimation sofortige Entbindung.',
  },
  {
    id: 'ob-ctg-normal',
    front: 'Kardiotokogramm: Normwerte?',
    back: 'Basisfrequenz 110–160/min, Variabilität 5–25/min, keine oder frühe Dezelerationen.\nSuspekt: ein Kriterium abweichend. Pathologisch: Variabilität unter 5/min über 50 min, Basisfrequenz unter 100 oder über 180/min, späte Dezelerationen.',
  },
  {
    id: 'ob-dezelerationen',
    front: 'Drei Arten von Dezelerationen?',
    back: 'Früh: spiegelbildlich zur Wehe, Kopfkompression, harmlos.\nVariabel: wechselnd, Nabelschnurkompression.\nSpät: nach dem Wehengipfel, uteroplazentare Minderversorgung – das Warnmuster.',
  },
  {
    id: 'ob-intrauterin',
    front: 'Intrauterine Reanimation?',
    back: 'Linksseitenlage bzw. Uterus verlagern, Oxytocin stoppen, Hypotonie mit Vasopressor beheben, Nabelschnurvorfall ausschließen, bei Überstimulation akute Tokolyse.\nSauerstoff nur bei mütterlicher Hypoxämie.',
  },
  {
    id: 'ob-mbu',
    front: 'Mikroblutuntersuchung: Grenzwerte?',
    back: 'pH über 7,25 normal, 7,20–7,25 Kontrolle nach 30 min, unter 7,20 rasche Entbindung. Setzt eröffneten Muttermund voraus, im Notfall nicht verfügbar.',
  },
  {
    id: 'ob-tokolytika',
    front: 'Tokolytika und Anästhesie?',
    back: 'Atosiban: kreislaufneutral, Mittel der Wahl bei Herzerkrankung.\nNifedipin: Hypotonie, Reflextachykardie, verstärkt Magnesium.\nIndometacin: nur vor der 32. Woche, Ductusverschluss.\nβ₂-Mimetika: Tachykardie, Hypokaliämie, Lungenödem.',
  },
  {
    id: 'ob-lungenreife',
    front: 'Lungenreife und Neuroprotektion?',
    back: 'Betamethason 2 × 12 mg im Abstand von 24 h, 24.–34. Woche: weniger Atemnotsyndrom, Hirnblutung, Sterblichkeit; Blutzucker der Mutter steigt.\nMagnesiumsulfat vor der 32. Woche: weniger Zerebralparese; verstärkt Relaxanzien, senkt den Blutdruck.',
  },
  {
    id: 'ob-akuttokolyse',
    front: 'Akute Tokolyse im Kreißsaal?',
    back: 'Nitroglycerin 50–100 µg i.v. oder sublingual, Wirkung nach etwa 1 min für wenige Minuten; Alternative Terbutalin 250 µg s.c.\nVorbereiten: Vasopressor gegen den Blutdruckabfall, Oxytocin gegen die anschließende Atonie.',
  },
]

export default cards
