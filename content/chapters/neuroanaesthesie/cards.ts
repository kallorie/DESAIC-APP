import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'monro',
    front: 'Monro-Kellie-Doktrin?',
    back: 'Fester Schädelraum aus Hirn (etwa 80 %), Blut und Liquor (je etwa 10 %). Zunahme eines Anteils wird durch Verdrängung der anderen kompensiert, danach steigt der ICP steil.',
  },
  {
    id: 'icp',
    front: 'Normaler ICP und Behandlungsschwelle?',
    back: 'Normal unter 10–15 mmHg; Behandlung ab etwa 20–22 mmHg.',
  },
  {
    id: 'cpp',
    front: 'CPP?',
    back: 'CPP = MAD − ICP (oder ZVD, wenn höher). Ziel bei erhöhtem ICP 60–70 mmHg. Druckaufnehmer auf Höhe des Foramen Monroi.',
  },
  {
    id: 'cushing-reflex',
    front: 'Cushing-Reflex?',
    back: 'Hypertension, Bradykardie und unregelmäßige Atmung bei steigendem ICP: Zeichen drohender Einklemmung.',
  },
  {
    id: 'cbf',
    front: 'Hirndurchblutung?',
    back: 'Etwa 50 ml/100 g/min (750 ml/min, 15–20 % HZV). Grau etwa 80, weiß etwa 20. Unter 20: EEG-Veränderungen; unter 10: irreversibler Schaden.',
  },
  {
    id: 'cmro2',
    front: 'Zerebraler O₂-Verbrauch?',
    back: 'Etwa 3–3,5 ml/100 g/min; Fluss an Stoffwechsel gekoppelt. Hypnotika senken die CMRO₂ maximal um etwa 50 % (isoelektrisches EEG).',
  },
  {
    id: 'autoreg',
    front: 'Zerebrale Autoregulation?',
    back: 'CBF konstant bei MAD etwa 60–150 mmHg. Chronische Hypertonie: Rechtsverschiebung. Aufgehoben durch Trauma, Ischämie, hohe Volatila-Dosen.',
  },
  {
    id: 'co2',
    front: 'CO₂-Reaktivität?',
    back: '20–80 mmHg: 2–4 % CBF je mmHg paCO₂, CBV etwa 1 % je mmHg. Wirkung lässt nach 6–24 h nach.',
  },
  {
    id: 'hyperventilation',
    front: 'Hyperventilation bei erhöhtem ICP?',
    back: 'Nur kurz bei drohender Einklemmung, paCO₂ 30–35 mmHg. Darunter Ischämiegefahr. Sonst Normokapnie 35–40 mmHg.',
  },
  {
    id: 'o2-cbf',
    front: 'paO₂ und CBF?',
    back: 'Kein Einfluss oberhalb von etwa 50–60 mmHg; darunter steiler Anstieg des CBF.',
  },
  {
    id: 'iv',
    front: 'Intravenöse Hypnotika und Gehirn?',
    back: 'Propofol, Barbiturate, Etomidat: CMRO₂, CBF, ICP ↓ (gekoppelt); Autoregulation und CO₂-Reaktivität erhalten. Blutdruckabfall kann CPP senken.',
  },
  {
    id: 'volatila',
    front: 'Volatile Anästhetika und Gehirn?',
    back: 'CMRO₂ ↓, aber direkte Vasodilatation; über etwa 1–1,5 MAC CBF und ICP ↑, Autoregulation ↓. Desfluran > Isofluran > Sevofluran.',
  },
  {
    id: 'lachgas',
    front: 'Lachgas in der Neuroanästhesie?',
    back: 'CMRO₂, CBF und ICP ↑; dehnt Pneumozephalus und Luftblasen aus; dämpft evozierte Potenziale. Vermeiden.',
  },
  {
    id: 'ketamin',
    front: 'Ketamin und ICP?',
    back: 'Allein: CBF ↑. Unter Beatmung und mit GABAergen Hypnotika kein relevanter ICP-Anstieg.',
  },
  {
    id: 'oedeme',
    front: 'Formen des Hirnödems?',
    back: 'Vasogen (Schrankenstörung, Tumor; Dexamethason), zytotoxisch (Ischämie), osmotisch (Hyponatriämie), hydrozephal (Liquorstau; Drainage).',
  },
  {
    id: 'infusion',
    front: 'Infusion bei Kraniotomie?',
    back: 'Isoton: NaCl 0,9 % oder isotone balancierte Lösung. Keine Glukose, keine hypotonen Lösungen; Ringer-Laktat nur wenig.',
  },
  {
    id: 'mannit',
    front: 'Mannit?',
    back: '20 %, 0,25–1 g/kg über 15–30 min; Wirkung nach Minuten, Maximum 30–45 min. Nebenwirkungen: kurz Hypotension, Diurese, Hypovolämie, Rebound bei gestörter Schranke. Osmolalität bis etwa 320 mosmol/kg.',
  },
  {
    id: 'nacl-hyperton',
    front: 'Hypertone Kochsalzlösung?',
    back: 'Vergleichbar wirksam wie Mannit, hebt eher den Blutdruck; geeignet bei Hypovolämie. Kein Vorteil im Outcome belegt.',
  },
  {
    id: 'tight-brain',
    front: 'Pralles Gehirn intraoperativ?',
    back: 'Ursachen prüfen (O₂, CO₂, Narkosetiefe), Kopf hoch und gerade, Volatila → TIVA, Osmotherapie, Liquordrainage, kurz Hyperventilation, Thiopental.',
  },
  {
    id: 'mayfield',
    front: 'Mayfield-Klemme?',
    back: 'Schmerzreiz wie Hautschnitt: Opioidbolus, Lokalanästhesie der Pinstellen, Blutdruckspitzen vermeiden.',
  },
  {
    id: 'wach',
    front: 'Wachkraniotomie?',
    back: 'Eloquente Areale, funktionelle Eingriffe. Kooperativer Patient, Skalpblock, Remifentanil-Propofol oder Dexmedetomidin, asleep–awake–asleep. Krampf: kalte Spülung.',
  },
  {
    id: 'wach-ki',
    front: 'Kontraindikationen der Wachkraniotomie?',
    back: 'Fehlende Kooperation, Kinder, schwere Aphasie, Angst- und psychiatrische Störungen, schwere Schlafapnoe, schwieriger Atemweg, hohes Blutungsrisiko.',
  },
  {
    id: 'hintere-sg',
    front: 'Hintere Schädelgrube: Gefahren?',
    back: 'Hirnstammmanipulation: Bradykardie, Asystolie, Hypertension. Kaudale Hirnnerven: Schluckstörung, Aspiration. Vorsichtige Extubation.',
  },
  {
    id: 'sitzend',
    front: 'Sitzende Position: Monitoring?',
    back: 'TEE (empfindlichstes Verfahren) oder präkordialer Doppler, Kapnographie, ZVK an der Mündung der V. cava superior, arterielle Messung auf Ohrhöhe; PFO vorher ausschließen; kein Lachgas.',
  },
  {
    id: 'sab-kompl',
    front: 'Komplikationen der SAB?',
    back: 'Rezidivblutung (ersten 24 h), Hydrozephalus, verzögerte Ischämie durch Vasospasmus (Tag 4–14), Hyponatriämie, kardiale Störungen, neurogenes Lungenödem.',
  },
  {
    id: 'transmural',
    front: 'Transmuraler Druck am Aneurysma?',
    back: 'MAD minus ICP. Blutdruckspitzen und abrupte ICP-Senkung erhöhen das Rupturrisiko.',
  },
  {
    id: 'temp-clip',
    front: 'Temporärer Clip?',
    back: 'MAD um 10–20 % anheben (Kollateralen); ggf. Hypnotikabolus. Vor Freigabe Ausgangsdruck wiederherstellen.',
  },
  {
    id: 'nimodipin',
    front: 'Nimodipin nach SAB?',
    back: 'Kalziumantagonist über 21 Tage; senkt ischämische Defizite. Bei Vasospasmus Normovolämie und induzierte Hypertension, keine Triple-H-Therapie mehr.',
  },
  {
    id: 'akromegalie',
    front: 'Akromegalie: Anästhesie?',
    back: 'Makroglossie, Weichteile, Schlafapnoe → schwieriger Atemweg; Kardiomyopathie, Hypertonie, Diabetes.',
  },
  {
    id: 'di',
    front: 'Zentraler Diabetes insipidus?',
    back: 'Polyurie über 2–3 ml/kg/h, Urinosmolalität unter 300, Na über 145 mmol/l. Desmopressin, Verluste ersetzen, Na langsam senken.',
  },
  {
    id: 'siadh',
    front: 'SIADH?',
    back: 'Hyponatriämie, konzentrierter Urin, Urin-Na über 30 mmol/l, Euvolämie. Flüssigkeitsrestriktion, bei schweren Symptomen hypertone NaCl.',
  },
  {
    id: 'csw',
    front: 'Zerebrales Salzverlustsyndrom?',
    back: 'Hyponatriämie mit Natriurese und Hypovolämie (natriuretische Peptide), v. a. nach SAB. Volumen und Natrium ersetzen, nie restringieren.',
  },
  { id: 'an-okulokardial', front: 'Okulokardialer Reflex?', back: 'Afferenz V1 (N. trigeminus), Efferenz N. vagus; Bradykardie bis Asystolie. Zug beenden, Atropin.' },
  {
    id: 'neuro-spinaler-vs-neurogener-schock',
    front: 'Spinaler gegen neurogenen Schock?',
    back: 'Spinaler Schock: Verlust aller Reflexe unterhalb der Läsion, neurologisches Phänomen ohne eigene Kreislaufwirkung, endet mit Rückkehr des Bulbocavernosus-Reflexes.\nNeurogener Schock: nur bei Läsionen oberhalb Th6, Ausfall des Sympathikotonus – hypoton, warm, bradykard.',
  },
  {
    id: 'neuro-neurogener-schock-therapie',
    front: 'Therapie des neurogenen Schocks?',
    back: 'Maßvolle Volumengabe plus Vasopressor; Noradrenalin deckt Gefäßtonus und Chronotropie ab.\nReine Volumentherapie führt ins Lungenödem.\nZielkorridor: MAP 85–90 mmHg für 5–7 Tage (schwache Evidenz).\nHochdosierte Kortikosteroide werden nicht mehr empfohlen.',
  },
  {
    id: 'neuro-succinylcholin-fenster',
    front: 'Succinylcholin nach Denervierung: Zeitfenster?',
    back: 'Erste 24 Stunden: noch sicher.\nAb 24–48 Stunden bis über Monate: kontraindiziert, Gefahr der Hyperkaliämie mit Herzstillstand.\nUrsache: hochregulierte extrajunktionale Acetylcholinrezeptoren – ebenso nach Verbrennung, bei Immobilisation und neuromuskulären Erkrankungen.\nAb der chronischen Phase droht zusätzlich die autonome Dysreflexie: ausreichend tiefe Anästhesie als Prophylaxe.',
  },
  {
    id: 'neuro-mep-anaesthesie',
    front: 'Welche Narkose erlaubt MEP-Monitoring?',
    back: 'TIVA mit Propofol und Remifentanil, kein Lachgas, Relaxierung nur zur Intubation.\nRangfolge der Dämpfung: Lachgas und volatile Anästhetika stark (schon 0,5 MAC), Propofol deutlich schwächer, Relaxans dämpft die muskuläre Antwort unmittelbar.\nUnter 30 % der Ausgangsamplitude ist das Signal nicht mehr beurteilbar.\nBei Abfall (MEP −50 %, SSEP-Latenz +10 %) zuerst Narkose, Blutdruck, Temperatur und Hämoglobin prüfen, dann den Chirurgen informieren.',
  },
  {
    id: 'neuro-ecog-anaesthetika',
    front: 'Welche Substanzen stören die Elektrokortikographie?',
    back: 'Unterdrückend: Benzodiazepine am stärksten, dann Propofol und volatile Anästhetika über 0,5 MAC.\nPropofol 15–20 min vor der Ableitung reduzieren oder beenden.\nAktivierend in niedriger Dosis: Etomidat, Methohexital, Alfentanil.',
  },
  {
    id: 'neuro-aed-perioperativ',
    front: 'Antiepileptika perioperativ?',
    back: 'Dauertherapie fortführen, auch am Morgen des Eingriffs – ein Entzug provoziert Anfälle.\nEnzyminduktoren (Phenytoin, Carbamazepin, Phenobarbital): Resistenz gegen nichtdepolarisierende Relaxanzien, Wirkdauer etwa halbiert.\nValproat: keine Induktion, aber Thrombozytenfunktionsstörung und Hyperammonämie möglich. Levetiracetam: praktisch interaktionsfrei.',
  },
  {
    id: 'neuro-dbs-sedierung',
    front: 'Tiefe Hirnstimulation: Besonderheiten der Anästhesie?',
    back: 'Mikroelektrodenableitung und Testung von Rigor und Tremor verlangen einen wachen oder leicht sedierten Patienten.\nAntiparkinsonmedikation pausiert: Patient steif, Schluckstörung, eingeschränkte Atemmechanik.\nDexmedetomidin niedrig dosiert stört weniger als Propofol.\nStereotaktischer Rahmen: Atemwegsplan und Rahmenschlüssel bereit.\nImplantierte Stimulatoren vor Elektrochirurgie ausschalten, bipolar koagulieren, danach prüfen lassen.',
  },
]

export default cards
