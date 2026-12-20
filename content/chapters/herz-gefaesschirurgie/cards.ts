import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  { id: 'hlm-aufbau', front: 'Herz-Lungen-Maschine: Komponenten in Flussrichtung?', back: 'Venöse Kanüle (rechter Vorhof) → Reservoir → Pumpe (Rolle/Zentrifugal) → Membranoxygenator mit Wärmetauscher → arterieller Filter → Aortenkanüle.\nZusätzlich Kardioplegie, Sauger, Vent.' },
  { id: 'ekz-zielwerte', front: 'EKZ: typische Zielwerte?', back: 'Fluss 2,2–2,5 l/min/m² · MAP 50–80 mmHg · Hkt 21–25 % · SvO₂ > 65–70 %.\nTemperatur: normotherm bis 32–34 °C; tiefe Hypothermie 18–28 °C für Kreislaufstillstand.' },
  { id: 'kardioplegie', front: 'Wirkprinzip der Kardioplegie?', back: 'Kaliumreiche Lösung depolarisiert das Myokard, Na⁺-Kanäle inaktiviert → diastolischer Stillstand.\nAntegrad in die Aortenwurzel oder retrograd über den Sinus coronarius; mit Kühlung sinkt der O₂-Bedarf um etwa 90 %.' },
  { id: 'heparin-ekz', front: 'Heparin für die EKZ: Dosis und Ziel?', back: '300–400 IE/kg vor Kanülierung.\nZiel-ACT > 480 s, Kontrolle alle 20–30 min.\nACT-Normalwert 100–130 s.' },
  { id: 'heparinresistenz', front: 'Heparinresistenz: Ursache und Therapie?', back: 'Meist Antithrombinmangel (z. B. nach längerer Heparintherapie), außerdem Thrombozytose, hoher Faktor VIII, Infektion.\nTherapie: Antithrombinkonzentrat, ACT erneut messen.' },
  { id: 'protamin', front: 'Protamin: Dosis und Gabe?', back: '1 mg je 100 IE Heparin (oft weniger ausreichend), langsam über etwa 10 min.\nKardiotomiesauger stoppen.\nÜberdosis wirkt selbst antikoagulatorisch.' },
  { id: 'protaminreaktion', front: 'Protaminreaktionen Typ I–III?', back: 'I: Hypotonie durch Histaminfreisetzung bei schneller Gabe.\nII: anaphylaktisch/anaphylaktoid (Fischallergie, NPH-Insulin, Vasektomie).\nIII: katastrophale pulmonale Vasokonstriktion, akutes Rechtsherzversagen.' },
  { id: 'hit-ekz', front: 'HIT II und EKZ: Vorgehen?', back: 'Antikörper negativ (meist > 100 Tage): einmalig Heparin für die EKZ, postoperativ kein Heparin.\nAntikörper positiv und dringlich: Bivalirudin (HWZ etwa 25 min, nicht antagonisierbar).' },
  { id: 'cpp-koronar', front: 'Koronarperfusionsdruck: Formel und Konsequenz?', back: 'Diastolischer Aortendruck − LVEDP.\nDer linke Ventrikel wird in der Diastole perfundiert: niedrige Frequenz und hoher diastolischer Druck sichern die Perfusion.' },
  { id: 'as-ziele', front: 'Aortenstenose: hämodynamische Ziele?', back: '„Langsam, voll, eng“: Frequenz 50–70/min, Sinusrhythmus, hohe Vorlast, hoher SVR, Kontraktilität erhalten.\nHypotonie sofort mit Vasokonstriktor behandeln.' },
  { id: 'ai-mi-ziele', front: 'Aorten- und Mitralinsuffizienz: hämodynamische Ziele?', back: '„Schnell, voll, weit“: Frequenz hoch-normal, Vorlast normal bis hoch, SVR niedrig.\nBradykardie und Vasokonstriktion vergrößern die Regurgitation.' },
  { id: 'ms-ziele', front: 'Mitralstenose: hämodynamische Ziele?', back: 'Niedrige Frequenz, Sinusrhythmus (VHF frequenzkontrollieren), normale Vorlast ohne Überinfusion.\nPVR nicht erhöhen: Hypoxie, Hyperkapnie, Azidose, Lachgas meiden.' },
  { id: 'as-schwer', front: 'Hochgradige Aortenstenose: Kriterien?', back: 'Öffnungsfläche < 1 cm² (normal 3–4 cm²), mittlerer Gradient > 40 mmHg, Vmax > 4 m/s.\nBernoulli vereinfacht: Δp = 4 · v².' },
  { id: 'weaning-voraussetzungen', front: 'Voraussetzungen für die Entwöhnung von der HLM?', back: 'Temperatur ≥ 36 °C · Rhythmus/Frequenz (ggf. Schrittmacher) · Beatmung aufgenommen · Labor: K⁺, Ca²⁺, Hb, pH · Herz entlüftet · Monitoring kalibriert.' },
  { id: 'weaning-ddx', front: 'Instabilität nach EKZ: vier Hauptursachen und Therapie?', back: 'Hypovolämie → Volumen.\nLV-Versagen → Inotropika, IABP.\nRV-Versagen → iNO, Milrinon, Perfusionsdruck.\nVasoplegie → Noradrenalin, Vasopressin, Methylenblau.' },
  { id: 'iabp', front: 'IABP: Prinzip und Kontraindikationen?', back: 'Inflation in der Diastole → diastolischer Druck und Koronarperfusion ↑; Deflation vor der Systole → Nachlast ↓.\nKontraindiziert bei relevanter Aorteninsuffizienz und Aortendissektion.' },
  { id: 'tee-kontra', front: 'TEE: absolute Kontraindikationen?', back: 'Ösophagusstriktur, -tumor, -perforation, frische Ösophagus- oder Magenoperation, aktive obere GI-Blutung.' },
  { id: 'tee-tg-sax', front: 'Transgastrale kurze Achse: Koronargebiete?', back: 'Inferior (Bild oben) → RCA · lateral → Ramus circumflexus · anterior und septal → RIVA.\nWandbewegungsstörungen zeigen Ischämie früher als das EKG.' },
  { id: 'aortenklemme', front: 'Supracoeliakale Aortenklemme: hämodynamische Folgen?', back: 'MAP etwa +50 %, PCWP etwa +40 %, enddiastolische Fläche etwa +30 %, EF etwa −40 %, neue Wandbewegungsstörungen bei fast allen Patienten.\nInfrarenal: nur geringe Veränderungen.' },
  { id: 'declamping', front: 'Öffnen der Aortenklemme: Prophylaxe der Hypotonie?', back: 'Volumen vorher, Narkose abflachen, Ventilation vor Freigabe erhöhen, schrittweise öffnen, Vasopressor bereit.\nUrsachen: SVR ↓, reaktive Hyperämie, Laktat, K⁺, CO₂.' },
  { id: 'scpp', front: 'Spinaler Perfusionsdruck und Rückenmarksprotektion?', back: 'SCPP = MAP − Liquordruck (bzw. ZVD, wenn höher).\nMAP ≥ 80–90 mmHg, Liquordruck um 10 mmHg, Drainage höchstens 10–15 ml/h, MEP-Monitoring, distale Perfusion.' },
  { id: 'cea-monitoring', front: 'Karotis-TEA: Nachweis der zerebralen Minderperfusion?', back: 'Wachpatient: Sprache, Bewusstsein, kontralaterale Handkraft (Goldstandard).\nIn Narkose: EEG/SSEP (Amplitude −50 %), NIRS (rSO₂ −20 %), Stumpfdruck (< 40–50 mmHg), TCD.' },
  {
    id: 'cs-lvad-grundlagen',
    front: 'Patient mit LVAD: was ist anders?',
    back: 'Kontinuierlicher Fluss: kein tastbarer Puls, keine verwertbare Pulsoxymetrie, Manschette misst oft nicht.\nZielgröße mittlerer arterieller Druck 70–90 mmHg, invasiv oder per Doppler. Defibrillation ist möglich, Gerät bleibt angeschlossen.',
  },
  {
    id: 'cs-lvad-gefahren',
    front: 'LVAD: die beiden Gefahren?',
    back: 'Saugereignis: Ventrikel kollabiert um die Kanüle bei Hypovolämie, Blutung, hohem Beatmungsdruck oder Rechtsherzversagen → Volumen, Ursache beseitigen, Drehzahl senken.\nRechtsherzversagen: Der nicht unterstützte rechte Ventrikel füllt die Pumpe → Hypoxie, Hyperkapnie, Azidose und hohen PEEP vermeiden.',
  },
  {
    id: 'cs-support-vergleich',
    front: 'IABP, Impella, VA-ECMO und LVAD im Vergleich?',
    back: 'IABP: braucht Eigenauswurf und Rhythmus, +0,5–1 l/min.\nImpella: entlastet den linken Ventrikel, braucht eine durchgängige Aortenklappe.\nVA-ECMO: 3–6 l/min, übernimmt die Oxygenierung, erhöht aber die Nachlast.\nLVAD: Dauerlösung, abhängig vom rechten Ventrikel.',
  },
  {
    id: 'cs-tavi-ablauf',
    front: 'TAVI: Ablauf und Anästhesie?',
    back: 'Transfemoral meist Analgosedierung, andere Zugänge Allgemeinanästhesie.\nArterielle Druckmessung, großlumiger Zugang, Blutprodukte, Defibrillationselektroden, passagerer Schrittmacher.\nRapid Pacing 160–200/min während der Entfaltung.',
  },
  {
    id: 'cs-tavi-komplikationen',
    front: 'TAVI: Druck bleibt nach dem Pacing unten – woran denken?',
    back: 'Anulusruptur mit Tamponade, Verlegung eines Koronarostiums (ST-Hebung), akute Klappeninsuffizienz, Blutung am Zugangsgefäß.\nKlärung mit Echokardiographie, EKG und Angiographie; parallel behandeln, Umstieg auf die offene Operation vorbereiten.',
  },
  {
    id: 'cs-tavi-schrittmacher',
    front: 'TAVI und Erregungsleitung?',
    back: 'Neuer Linksschenkelblock kündigt den AV-Block an; der passagere Schrittmacher bleibt zunächst liegen. Etwa jeder zehnte Patient braucht einen dauerhaften Schrittmacher.',
  },
]

export default cards
