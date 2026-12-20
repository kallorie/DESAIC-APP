import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'bf-mtf-spirometrie',
    type: 'mtf',
    stem: 'Zur Spirometrie:',
    items: [
      { text: 'Ein FEV₁/FVC-Quotient unter 0,7 nach Bronchodilatation ist das GOLD-Kriterium der COPD.', correct: true, explanation: 'GOLD hält am festen Grenzwert fest, Lungenfunktionsgesellschaften bevorzugen die LLN.' },
      { text: 'Eine verminderte FVC beweist eine Restriktion.', correct: false, explanation: 'Beweisend ist eine verminderte TLC; die FVC sinkt auch bei Überblähung.' },
      { text: 'Ein FEV₁-Anstieg um 12 % und 200 ml nach Bronchodilatator spricht für Reversibilität.', correct: true, explanation: 'Typisch für Asthma, aber nicht spezifisch.' },
      { text: 'Der feste Grenzwert von 0,7 führt bei älteren Menschen zu Überdiagnosen.', correct: true, explanation: 'Der Quotient sinkt physiologisch mit dem Alter.' },
      { text: 'Der exspiratorische Teil der Kurve nach dem Spitzenfluss ist stark anstrengungsabhängig.', correct: false, explanation: 'Er ist weitgehend anstrengungsunabhängig durch dynamische Kompression.' },
    ],
  },
  {
    id: 'bf-mtf-flussvolumen',
    type: 'mtf',
    stem: 'Fluss-Volumen-Kurve bei Stenosen der großen Atemwege:',
    items: [
      { text: 'Eine variable extrathorakale Stenose zeigt ein inspiratorisches Plateau.', correct: true, explanation: 'Der Unterdruck im Lumen zieht die Stenose in der Inspiration zusammen.' },
      { text: 'Eine variable intrathorakale Stenose zeigt ein exspiratorisches Plateau.', correct: true, explanation: 'Der positive Pleuradruck komprimiert die Trachea in der Exspiration.' },
      { text: 'Eine fixierte Stenose zeigt Plateaus in beiden Phasen.', correct: true, explanation: 'Das Lumen ändert sich mit dem Druck nicht, beide Flüsse sind begrenzt.' },
      { text: 'Eine Stimmbandparese erzeugt typischerweise ein exspiratorisches Plateau.', correct: false, explanation: 'Sie ist eine variable extrathorakale Stenose mit inspiratorischem Plateau.' },
      { text: 'Ein Mediastinaltumor mit Trachealkompression kann sich in Rückenlage und Narkose verschlechtern.', correct: true, explanation: 'Verlust des Muskeltonus und Lagerung verstärken die Kompression.' },
    ],
  },
  {
    id: 'bf-mtf-dlco',
    type: 'mtf',
    stem: 'Zur Diffusionskapazität für Kohlenmonoxid (DLCO):',
    items: [
      { text: 'Sie ist beim Emphysem vermindert.', correct: true, explanation: 'Durch Verlust von Gasaustauschfläche.' },
      { text: 'Sie ist beim unkomplizierten Asthma vermindert.', correct: false, explanation: 'Sie ist normal oder erhöht.' },
      { text: 'Anämie senkt die gemessene DLCO.', correct: true, explanation: 'Deshalb wird sie für das Hämoglobin korrigiert.' },
      { text: 'Bei Kyphoskoliose ist die KCO typischerweise normal oder erhöht.', correct: true, explanation: 'Die Lunge selbst ist gesund, nur das Volumen ist kleiner.' },
      { text: 'Eine alveoläre Blutung senkt die DLCO.', correct: false, explanation: 'Hämoglobin in den Alveolen bindet CO und erhöht den Messwert.' },
    ],
  },
  {
    id: 'bf-sba-ppofev',
    type: 'sba',
    stem: 'Vor einer Lobektomie rechts unten (5 Segmente) beträgt die FEV₁ 60 % des Solls. Wie hoch ist die vorhergesagte postoperative FEV₁ etwa?',
    options: ['24 %', '36 %', '44 %', '50 %', '55 %'],
    answer: 2,
    explanation:
      'ppoFEV₁ = 60 % · (19 − 5) / 19 ≈ 44 %. Zwischen 30 und 60 % folgt ein einfacher Belastungstest; bei schlechtem Ergebnis die Spiroergometrie.',
  },
  {
    id: 'bf-sba-vo2',
    type: 'sba',
    stem: 'Welche Spitzensauerstoffaufnahme in der Spiroergometrie spricht vor Lungenresektion für ein hohes Risiko?',
    options: ['Unter 10 ml/kg/min', 'Unter 20 ml/kg/min', 'Unter 25 ml/kg/min', 'Unter 30 ml/kg/min', 'Unter 35 ml/kg/min'],
    answer: 0,
    explanation:
      'Unter 10 ml/kg/min ist das Risiko hoch, über 20 ml/kg/min gering. Dazwischen entscheidet die vorhergesagte postoperative Funktion.',
  },
  {
    id: 'bf-mtf-roentgen',
    type: 'mtf',
    stem: 'Zum Thoraxröntgenbild beim liegenden Intensivpatienten:',
    items: [
      { text: 'Ein Pneumothorax zeigt sich oft als vertiefter lateraler Rezessus.', correct: true, explanation: 'Deep-Sulcus-Zeichen, weil Luft ventral und basal steigt.' },
      { text: 'Ein Erguss bildet typischerweise einen lateralen Meniskus.', correct: false, explanation: 'Im Liegen läuft er dorsal aus und mindert die Transparenz diffus.' },
      { text: 'Die Tubusspitze liegt optimal 3–5 cm über der Carina.', correct: true, explanation: 'Bei neutraler Kopfhaltung; Beugung schiebt den Tubus nach distal.' },
      { text: 'Die a.-p.-Aufnahme vergrößert die Herzsilhouette.', correct: true, explanation: 'Das Herz liegt filmfern und wird stärker vergrößert projiziert.' },
      { text: 'Ein Spannungspneumothorax wird vor der Entlastung radiologisch gesichert.', correct: false, explanation: 'Es ist eine klinische Diagnose; die Entlastung hat Vorrang.' },
    ],
  },
  {
    id: 'bf-sba-silhouette',
    type: 'sba',
    stem: 'Im p.-a.-Bild ist der rechte Herzrand nicht abgrenzbar, die rechte Zwerchfellkuppel scharf. Wo liegt die Verschattung am wahrscheinlichsten?',
    options: ['Rechter Oberlappen', 'Mittellappen', 'Rechter Unterlappen', 'Hinteres Mediastinum', 'Linker Unterlappen'],
    answer: 1,
    explanation:
      'Der Mittellappen grenzt an den rechten Herzrand; der Verlust dieser Grenze ist ein Silhouettenzeichen. Eine Unterlappenverschattung verwischt die Zwerchfellkontur.',
  },
  {
    id: 'bf-mtf-ekg',
    type: 'mtf',
    stem: 'Zum EKG:',
    items: [
      { text: 'Positiver QRS in I und negativer in aVF mit schmalem QRS spricht für einen linksanterioren Hemiblock.', correct: true, explanation: 'Überdrehter Linkstyp ohne andere Ursache.' },
      { text: 'Eine PQ-Zeit über 200 ms entspricht einem AV-Block I. Grades.', correct: true, explanation: 'Jede Überleitung ist verzögert, aber erhalten.' },
      { text: 'Die Bazett-Formel unterkorrigiert bei Tachykardie.', correct: false, explanation: 'Sie überkorrigiert; die QTc erscheint zu lang.' },
      { text: 'Eine QTc über 500 ms bedeutet ein hohes Risiko für Torsade de pointes.', correct: true, explanation: 'QT-verlängernde Substanzen meiden, Kalium und Magnesium normalisieren.' },
      { text: 'Hypokaliämie zeigt spitze T-Wellen.', correct: false, explanation: 'Spitze T-Wellen zeigen die Hyperkaliämie; Hypokaliämie flache T und U-Wellen.' },
    ],
  },
  {
    id: 'bf-sba-qtc',
    type: 'sba',
    stem: 'QT-Zeit 360 ms bei einer Herzfrequenz von 120/min. Welche Aussage trifft zu?',
    options: [
      'QTc nach Bazett etwa 509 ms, nach Fridericia etwa 454 ms; Bazett überschätzt bei Tachykardie',
      'QTc nach Bazett etwa 360 ms, weil die Frequenz keine Rolle spielt',
      'QTc nach Fridericia etwa 509 ms, nach Bazett etwa 454 ms',
      'Beide Formeln ergeben bei 120/min denselben Wert',
      'Die QTc ist bei Tachykardie kürzer als die gemessene QT',
    ],
    answer: 0,
    explanation:
      'RR = 0,5 s. Bazett: 360 / √0,5 ≈ 509 ms. Fridericia: 360 / ∛0,5 ≈ 454 ms. Bei Tachykardie ist Fridericia genauer.',
  },
  {
    id: 'bf-mtf-echo',
    type: 'mtf',
    stem: 'Zum Echokardiographiebefund:',
    items: [
      { text: 'Eine LVEF von 45 % entspricht einer leicht reduzierten Ejektionsfraktion.', correct: true, explanation: 'HFmrEF bei 41–49 %.' },
      { text: 'E/e′ über 14 spricht für einen erhöhten linksventrikulären Füllungsdruck.', correct: true, explanation: 'Parameter der diastolischen Funktion.' },
      { text: 'Eine TAPSE von 12 mm ist normal.', correct: false, explanation: 'Unter 17 mm ist die rechtsventrikuläre Funktion eingeschränkt.' },
      { text: 'Eine normale EF schließt eine Herzinsuffizienz aus.', correct: false, explanation: 'Herzinsuffizienz mit erhaltener EF (HFpEF) ist häufig.' },
      { text: 'Eine Trikuspidalinsuffizienz mit 3,5 m/s spricht für pulmonale Hypertonie.', correct: true, explanation: 'Über 2,8 m/s; PASP ≈ 49 mmHg plus Vorhofdruck.' },
    ],
  },
  {
    id: 'bf-sba-pasp',
    type: 'sba',
    stem: 'Maximale Geschwindigkeit der Trikuspidalinsuffizienz 4 m/s, V. cava inferior weit ohne Atemvariabilität (RAP etwa 15 mmHg). Wie hoch ist der geschätzte systolische Pulmonalarteriendruck?',
    options: ['31 mmHg', '49 mmHg', '64 mmHg', '79 mmHg', '96 mmHg'],
    answer: 3,
    explanation: 'PASP = 4 · 4² + 15 = 64 + 15 = 79 mmHg; Hinweis auf eine ausgeprägte pulmonale Hypertonie.',
  },
  {
    id: 'bf-sba-rhk',
    type: 'sba',
    stem: 'Rechtsherzkatheter: mPAP 38 mmHg, PAWP 24 mmHg, HZV 5 l/min. Wie ist der Befund einzuordnen?',
    options: [
      'Präkapilläre pulmonale Hypertonie',
      'Isoliert postkapilläre pulmonale Hypertonie bei Linksherzerkrankung',
      'Kombiniert prä- und postkapilläre pulmonale Hypertonie',
      'Normalbefund',
      'Perikardtamponade',
    ],
    answer: 2,
    explanation:
      'PAWP über 15 mmHg zeigt eine postkapilläre Ursache. PVR = (38 − 24) / 5 = 2,8 Wood-Einheiten, also über 2 und damit zusätzlich eine präkapilläre Komponente.',
  },
  {
    id: 'bf-mtf-labor',
    type: 'mtf',
    stem: 'Zu Laborbefunden vor einer Operation:',
    items: [
      { text: 'Ein isoliert verlängertes aPTT ohne Blutungsanamnese ist häufig durch ein Lupusantikoagulans bedingt.', correct: true, explanation: 'Es verlängert die Gerinnungszeit in vitro, wirkt in vivo eher prothrombotisch.' },
      { text: 'Quick und aPTT sagen chirurgische Blutungen gut voraus.', correct: false, explanation: 'Die standardisierte Blutungsanamnese ist aussagekräftiger.' },
      { text: 'Kreatinin steigt erst nach Verlust etwa der Hälfte der GFR.', correct: true, explanation: 'Der Zusammenhang ist hyperbolisch.' },
      { text: 'Die Anionenlücke wird bei Hypalbuminämie nach unten korrigiert.', correct: false, explanation: 'Sie wird nach oben korrigiert, etwa 2,5 mmol/l pro 10 g/l Albuminverminderung.' },
      { text: 'Ein erhöhtes NT-proBNP präoperativ zeigt ein erhöhtes kardiales Risiko an.', correct: true, explanation: 'Über 300 ng/l nach den Leitlinien zur nicht kardialen Chirurgie.' },
    ],
  },
  {
    id: 'bf-sba-hyperkaliaemie',
    type: 'sba',
    stem: 'Ein dialysepflichtiger Patient hat vor einer Shuntanlage ein Kalium von 6,8 mmol/l, das EKG zeigt verbreiterte QRS-Komplexe. Was ist zuerst zu tun?',
    options: [
      'Calciumgluconat 10 % intravenös',
      'Natriumbicarbonat als alleinige Maßnahme',
      'Succinylcholin zur raschen Intubation',
      'Furosemid hoch dosiert',
      'Eingriff in Regionalanästhesie ohne weitere Therapie',
    ],
    answer: 0,
    explanation:
      'Calcium stabilisiert das Membranpotenzial sofort. Danach Insulin mit Glukose und Beta-2-Agonist zur Umverteilung, dann Elimination durch Dialyse. Succinylcholin ist kontraindiziert.',
  },
  {
    id: 'bf-mtf-bga',
    type: 'mtf',
    stem: 'Zur strukturierten Befundung einer Blutgasanalyse:',
    items: [
      { text: 'Ein normaler pH schließt eine Säure-Basen-Störung aus.', correct: false, explanation: 'Zwei gegenläufige Störungen können sich aufheben; pCO₂ und Bikarbonat verraten sie.' },
      { text: 'Nach der Winter-Formel wird bei metabolischer Azidose ein pCO₂ von 1,5 × Bikarbonat + 8 mmHg erwartet.', correct: true, explanation: 'Weicht der gemessene Wert ab, liegt eine zweite Störung vor.' },
      { text: 'Die Kompensation stellt den pH vollständig her.', correct: false, explanation: 'Sie nähert sich dem Normbereich an, überschreitet ihn aber nicht.' },
      { text: 'Bei einem Albumin von 20 g/l wird die Anionenlücke um etwa 5 mmol/l nach oben korrigiert.', correct: true, explanation: '2,5 mmol/l je 10 g/l fehlendem Albumin; sonst werden Lücken übersehen.' },
      { text: 'Die renale Kompensation einer respiratorischen Störung ist innerhalb einer Stunde abgeschlossen.', correct: false, explanation: 'Sie braucht zwei bis fünf Tage; daraus lässt sich die Dauer der Störung abschätzen.' },
    ],
  },
  {
    id: 'bf-sba-bga',
    type: 'sba',
    stem: 'Blutgasanalyse: pH 7,30, pCO₂ 30 mmHg, Bikarbonat 14 mmol/l, Natrium 139, Chlorid 103 mmol/l, Albumin 22 g/l. Wie lautet der Befund?',
    options: [
      'Metabolische Azidose mit erhöhter albuminkorrigierter Anionenlücke und passender Kompensation',
      'Reine respiratorische Alkalose',
      'Metabolische Azidose mit normaler Anionenlücke',
      'Gemischte metabolische und respiratorische Azidose',
      'Metabolische Alkalose mit respiratorischer Kompensation',
    ],
    answer: 0,
    explanation: 'Die Lücke beträgt 22 mmol/l und albuminkorrigiert etwa 26,5 mmol/l. Das nach Winter erwartete pCO₂ liegt bei 29 mmHg und stimmt mit dem gemessenen überein.',
  },
  {
    id: 'bf-mtf-gerinnung',
    type: 'mtf',
    stem: 'Zur Deutung der Gerinnungsglobaltests:',
    items: [
      { text: 'Eine normale INR und eine normale aPTT schließen eine Therapie mit einem direkten oralen Antikoagulans aus.', correct: false, explanation: 'Die Globaltests erfassen diese Substanzen unzuverlässig; gemessen werden Thrombinzeit und Anti-Xa-Aktivität.' },
      { text: 'Ein isoliert verlängertes aPTT ohne Blutungsanamnese spricht häufig für ein Lupusantikoagulans.', correct: true, explanation: 'Dieses begünstigt in vivo eher Thrombosen als Blutungen.' },
      { text: 'Beim Plasmatauschversuch spricht eine Normalisierung für einen Hemmkörper.', correct: false, explanation: 'Umgekehrt: Normalisierung spricht für einen Faktorenmangel, Persistenz für einen Hemmkörper.' },
      { text: 'Im blutenden Patienten fällt das Fibrinogen zuerst unter den kritischen Bereich.', correct: true, explanation: 'Deshalb ist es der führende Wert und wird früh ersetzt.' },
      { text: 'Ein Faktor-XII-Mangel verlängert die aPTT, ohne eine Blutungsneigung zu verursachen.', correct: true, explanation: 'Typischer Zufallsbefund ohne klinische Blutungsneigung.' },
    ],
  },
  {
    id: 'bf-sba-gerinnung',
    type: 'sba',
    stem: 'Präoperativ fällt bei einem beschwerdefreien Patienten eine INR von 1,8 bei normaler aPTT, normalem Fibrinogen und normalen Thrombozyten auf. Was ist die wahrscheinlichste Ursache?',
    options: [
      'Vitamin-K-Mangel oder ein Vitamin-K-Antagonist',
      'Hämophilie A',
      'Von-Willebrand-Syndrom',
      'Heparintherapie',
      'Faktor-XII-Mangel',
    ],
    answer: 0,
    explanation: 'Die INR erfasst den kurzlebigen Faktor VII und reagiert früh auf Vitamin-K-Mangel, Antagonisten und beginnendes Leberversagen. Hämophilie, Von-Willebrand-Syndrom, Heparin und Faktor-XII-Mangel verlängern die aPTT.',
  },
]

export default questions
