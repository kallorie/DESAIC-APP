import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'mtf-bioverfuegbarkeit',
    type: 'mtf',
    stem: 'Zur Bioverfügbarkeit und zu den Applikationswegen:',
    items: [
      {
        text: 'Nach intravenöser Gabe beträgt die Bioverfügbarkeit definitionsgemäß 1.',
        correct: true,
        explanation: 'Die gesamte Dosis erreicht unverändert den systemischen Kreislauf; sie ist der Bezugswert für alle anderen Wege.',
      },
      {
        text: 'Der First-Pass-Effekt findet ausschließlich in der Leber statt.',
        correct: false,
        explanation: 'Auch die Darmwand metabolisiert, etwa über CYP3A4; bei Midazolam trägt sie erheblich zum First-Pass-Effekt bei.',
      },
      {
        text: 'Die sublinguale Gabe umgeht den First-Pass-Effekt.',
        correct: true,
        explanation: 'Der venöse Abfluss der Mundschleimhaut führt an der Pfortader vorbei; deshalb ist Buprenorphin sublingual gut wirksam.',
      },
      {
        text: 'Eine schnellere Resorption vergrößert die Fläche unter der Konzentrations-Zeit-Kurve.',
        correct: false,
        explanation: 'Sie verschiebt den Gipfel nach vorn und macht ihn höher. Die Fläche hängt von Dosis, Bioverfügbarkeit und Clearance ab, nicht von der Geschwindigkeit.',
      },
      {
        text: 'Die intraossäre Gabe verhält sich kinetisch wie eine zentralvenöse.',
        correct: true,
        explanation: 'Der Markraum drainiert direkt in den venösen Kreislauf; deshalb ist sie im Notfall der gleichwertige Ersatz.',
      },
    ],
  },
  {
    id: 'mtf-ionisation',
    type: 'mtf',
    stem: 'Zu Ionisation und Proteinbindung:',
    items: [
      {
        text: 'Nur der nichtionisierte Anteil durchdringt Membranen durch passive Diffusion.',
        correct: true,
        explanation: 'Die ionisierte Form ist hydrophil und membranimpermeabel; am Rezeptor wirkt je nach Substanz die eine oder andere Form.',
      },
      {
        text: 'Liegt der Umgebungs-pH beim pKa, sind 50 % der Substanz ionisiert.',
        correct: true,
        explanation: 'Das folgt unmittelbar aus der Henderson-Hasselbalch-Gleichung, unabhängig davon, ob es sich um eine Säure oder eine Base handelt.',
      },
      {
        text: 'Lokalanästhetika wirken im entzündeten Gewebe besser, weil die Durchblutung erhöht ist.',
        correct: false,
        explanation: 'Sie wirken schlechter: Im sauren Milieu liegt die schwache Base überwiegend ionisiert vor und erreicht den Natriumkanal nicht. Die gesteigerte Durchblutung verkürzt zusätzlich die Wirkdauer.',
      },
      {
        text: 'Basische Substanzen binden überwiegend an saures α₁-Glykoprotein.',
        correct: true,
        explanation: 'Es ist ein Akutphaseprotein und steigt postoperativ und bei Entzündung, wodurch der freie Anteil basischer Substanzen sinkt.',
      },
      {
        text: 'Ion trapping führt zur Anreicherung saurer Substanzen im azidotischen Feten.',
        correct: false,
        explanation: 'Betroffen sind basische Substanzen wie Lokalanästhetika und Opioide: Sie treten nichtionisiert über, werden im sauren Milieu protoniert und können nicht zurückdiffundieren.',
      },
    ],
  },
  {
    id: 'mtf-verteilung',
    type: 'mtf',
    stem: 'Zum Verteilungsvolumen und zur Umverteilung:',
    items: [
      {
        text: 'Das Verteilungsvolumen kann größer sein als das Körpervolumen.',
        correct: true,
        explanation: 'Es ist eine Rechengröße. Werte von mehreren hundert Litern zeigen eine starke Gewebebindung an, etwa bei Fentanyl oder Amiodaron.',
      },
      {
        text: 'Die Wirkung eines Thiopentalbolus endet durch die Elimination.',
        correct: false,
        explanation: 'Sie endet durch Umverteilung aus dem Gehirn in Muskel und Fett. Die Elimination dauert Stunden und erklärt den Überhang nach wiederholter Gabe.',
      },
      {
        text: 'Die gefäßreiche Gruppe erhält etwa drei Viertel des Herzzeitvolumens bei rund 10 % der Körpermasse.',
        correct: true,
        explanation: 'Gehirn, Herz, Leber und Nieren; daraus folgt die rasche Anflutung und der schnelle Wirkbeginn intravenöser Anästhetika.',
      },
      {
        text: 'Die Aufsättigungsdosis richtet sich nach der Clearance.',
        correct: false,
        explanation: 'Sie richtet sich nach dem Verteilungsvolumen. Nach der Clearance richtet sich die Erhaltungsdosis.',
      },
      {
        text: 'Succinylcholin wird beim Adipösen nach dem Gesamtkörpergewicht dosiert.',
        correct: true,
        explanation: 'Extrazellulärraum und Pseudocholinesteraseaktivität nehmen mit dem Gewicht zu; Propofol wird dagegen zur Einleitung nach dem fettfreien Gewicht dosiert.',
      },
    ],
  },
  {
    id: 'mtf-clearance',
    type: 'mtf',
    stem: 'Zur Clearance:',
    items: [
      {
        text: 'Die Clearance ist das Plasmavolumen, das je Zeiteinheit vollständig von einer Substanz befreit wird.',
        correct: true,
        explanation: 'Sie bestimmt im Fließgleichgewicht die Erhaltungsdosis: Dosisrate = Zielkonzentration · Clearance.',
      },
      {
        text: 'Bei hoher hepatischer Extraktionsrate ist die Clearance von der Leberdurchblutung abhängig.',
        correct: true,
        explanation: 'Das Well-stirred-Modell: Cl = Q · E. Bei E über 0,7 ist die Enzymkapazität im Überschuss vorhanden, begrenzend ist das Angebot.',
      },
      {
        text: 'Eine Enzyminduktion steigert vor allem die Clearance von Substanzen mit hoher Extraktionsrate.',
        correct: false,
        explanation: 'Umgekehrt: Bei hoher Extraktionsrate ist die Enzymkapazität nicht begrenzend. Enzyminduktion wirkt auf Substanzen mit niedriger Extraktionsrate, etwa Phenytoin oder Diazepam.',
      },
      {
        text: 'Eine Kinetik nullter Ordnung bedeutet, dass je Zeiteinheit eine konstante Menge eliminiert wird.',
        correct: true,
        explanation: 'Typisch bei Sättigung der Enzyme, etwa Ethanol, Phenytoin in höherer Dosierung und Salicylat; die Halbwertszeit ist dann keine sinnvolle Größe mehr.',
      },
      {
        text: 'Eine verlängerte Halbwertszeit beweist eine verminderte Clearance.',
        correct: false,
        explanation: 'Die Halbwertszeit folgt aus Verteilungsvolumen und Clearance. Beim Adipösen ist sie durch das größere Verteilungsvolumen verlängert, bei normaler Clearance.',
      },
    ],
  },
  {
    id: 'mtf-csht',
    type: 'mtf',
    stem: 'Zur kontextsensitiven Halbwertszeit:',
    items: [
      {
        text: 'Sie beschreibt die Zeit bis zum Abfall der Plasmakonzentration um 50 % nach Ende einer Infusion.',
        correct: true,
        explanation: 'Der Kontext ist die Dauer der vorangegangenen Infusion, die eine konstante Konzentration gehalten hat.',
      },
      {
        text: 'Bei Remifentanil steigt sie mit der Infusionsdauer deutlich an.',
        correct: false,
        explanation: 'Sie bleibt bei 3 bis 4 Minuten, weil der Abbau durch unspezifische Plasmaesterasen von der Gewebebeladung unabhängig ist.',
      },
      {
        text: 'Bei Fentanyl liegt sie nach achtstündiger Infusion bei etwa drei Stunden.',
        correct: true,
        explanation: 'Der Rückstrom aus dem gesättigten Fettgewebe hält die Plasmakonzentration oben; deshalb eignet sich Fentanyl nicht für lange Infusionen vor geplanter Extubation.',
      },
      {
        text: 'Die terminale Halbwertszeit ist das bessere Maß für die klinische Erholung.',
        correct: false,
        explanation: 'Sie beschreibt die letzte Eliminationsphase bei bereits niedriger Konzentration. Die klinische Erholung bildet die kontextsensitive Halbwertszeit ab.',
      },
      {
        text: 'Sufentanil hat trotz hoher Lipophilie eine lange Zeit über niedrige Werte.',
        correct: true,
        explanation: 'Wegen seiner hohen Potenz wird es in niedriger Konzentration eingesetzt; der Rückstrom aus dem Gewebe hebt die Konzentration nicht über die Wirkschwelle.',
      },
    ],
  },
  {
    id: 'mtf-pharmakodynamik',
    type: 'mtf',
    stem: 'Zur Pharmakodynamik:',
    items: [
      {
        text: 'Potenz und Wirksamkeit bezeichnen dasselbe.',
        correct: false,
        explanation: 'Potenz ist die nötige Konzentration (EC50), Wirksamkeit die erreichbare Maximalwirkung (Emax). Ein potenteres Medikament ist nicht automatisch wirksamer.',
      },
      {
        text: 'Ein kompetitiver Antagonist verschiebt die Kurve nach rechts, ohne das Maximum zu senken.',
        correct: true,
        explanation: 'Er ist durch höhere Agonistkonzentration überwindbar; Naloxon und die nichtdepolarisierenden Relaxanzien wirken so.',
      },
      {
        text: 'Ein partieller Agonist kann in Anwesenheit eines vollen Agonisten antagonistisch wirken.',
        correct: true,
        explanation: 'Er besetzt Rezeptoren mit geringerer intrinsischer Aktivität; Buprenorphin kann so eine Morphinwirkung abschwächen und beim Abhängigen einen Entzug auslösen.',
      },
      {
        text: 'Ein Hill-Koeffizient von 4 bedeutet eine flache Konzentrations-Wirkungs-Kurve.',
        correct: false,
        explanation: 'Je größer der Koeffizient, desto steiler die Kurve. Steile Kurven, wie sie für Anästhetika typisch sind, erzwingen sorgfältige Titration.',
      },
      {
        text: 'Liegt die Isobole unterhalb der Additivitätsgeraden, wirken die Substanzen synergistisch.',
        correct: true,
        explanation: 'Dann genügen kleinere Mengen beider Substanzen für denselben Effekt; die Kombination aus Opioid und Hypnotikum ist das wichtigste Beispiel.',
      },
    ],
  },
  {
    id: 'sba-erhaltungsdosis',
    type: 'sba',
    stem: 'Eine Substanz hat eine Clearance von 2 l/min und ein Verteilungsvolumen von 200 l. Welche Erhaltungsdosis hält eine Zielkonzentration von 3 mg/l?',
    options: ['0,6 mg/min', '6 mg/min', '60 mg/min', '600 mg/min'],
    answer: 1,
    explanation:
      'Erhaltungsdosis = Zielkonzentration · Clearance = 3 mg/l · 2 l/min = 6 mg/min. Das Verteilungsvolumen geht nur in die Aufsättigungsdosis ein, die hier 3 mg/l · 200 l = 600 mg betragen würde.',
  },
  {
    id: 'sba-extraktion',
    type: 'sba',
    stem: 'Bei einem Patienten fällt das Herzzeitvolumen im kardiogenen Schock um die Hälfte. Bei welcher Substanz ist mit dem stärksten Anstieg der Plasmakonzentration zu rechnen?',
    options: ['Diazepam', 'Phenytoin', 'Propofol', 'Rocuronium'],
    answer: 2,
    explanation:
      'Propofol hat eine hohe hepatische Extraktionsrate; seine Clearance ist damit perfusionsabhängig und fällt mit dem Leberblutfluss. Diazepam, Phenytoin und Rocuronium haben niedrige Extraktionsraten und sind eher enzym- als perfusionsabhängig.',
  },
  {
    id: 'sba-ke0',
    type: 'sba',
    stem: 'Warum soll nach einem Morphinbolus im Aufwachraum mindestens 15 bis 20 Minuten bis zur nächsten Gabe gewartet werden?',
    options: [
      'Weil die Plasmahalbwertszeit 20 Minuten beträgt',
      'Weil die Gleichgewichtshalbwertszeit zum Effektkompartiment 20 bis 30 Minuten beträgt',
      'Weil die Glucuronidierung erst nach 20 Minuten beginnt',
      'Weil die Proteinbindung erst nach 20 Minuten gesättigt ist',
    ],
    answer: 1,
    explanation:
      'Morphin ist hydrophil und tritt nur langsam ins Zentralnervensystem über; t½ke0 liegt bei 20 bis 30 Minuten. Wer früher nachgibt, überdosiert, weil der Wirkgipfel der ersten Dosis noch bevorsteht. Die Plasmahalbwertszeit beträgt 2 bis 3 Stunden.',
  },
  {
    id: 'mtf-nichtlineare-kinetik',
    type: 'mtf',
    stem: 'Zur sättigbaren Elimination nach Michaelis-Menten:',
    items: [
      {
        text: 'km ist jene Konzentration, bei der die halbe maximale Eliminationsrate erreicht wird.',
        correct: true,
        explanation: 'Definition der Michaelis-Konstante; sie trennt den annähernd linearen vom gesättigten Bereich.',
      },
      {
        text: 'Weit oberhalb von km fällt die Konzentration exponentiell ab.',
        correct: false,
        explanation: 'Dort wird eine konstante Menge je Zeit eliminiert, der Verlauf ist nahezu gerade. Exponentiell wird er erst unterhalb von km.',
      },
      {
        text: 'Im Sättigungsbereich wächst die Halbwertszeit mit steigender Konzentration.',
        correct: true,
        explanation: 'Die scheinbare Clearance ist vmax/(km + C) und fällt mit der Konzentration; die Halbwertszeit steigt entsprechend.',
      },
      {
        text: 'Erreicht die Dosisrate den vmax, stellt sich ein sehr hohes, aber stabiles Fließgleichgewicht ein.',
        correct: false,
        explanation: 'Aus C_ss = km · R/(vmax − R) folgt: bei R gleich vmax existiert kein Fließgleichgewicht mehr, die Konzentration steigt unbegrenzt weiter.',
      },
      {
        text: 'Thiopental zeigt nach längerer Zufuhr eine Kinetik nullter Ordnung.',
        correct: true,
        explanation: 'Der hepatische Abbau sättigt; aus der durch Umverteilung kurz wirksamen Substanz wird eine mit Aufwachzeiten von Stunden bis Tagen.',
      },
    ],
  },
  {
    id: 'sba-adipositas-remifentanil',
    type: 'sba',
    stem: 'Ein Patient ist 172 cm groß und wiegt 140 kg. Nach welchem Gewicht wird Remifentanil dosiert?',
    options: [
      'Nach dem tatsächlichen Gewicht von 140 kg',
      'Nach der fettfreien Masse von etwa 77 kg',
      'Nach der Körperoberfläche',
      'Nach dem angepassten Gewicht plus 20 %',
    ],
    answer: 1,
    explanation:
      'Remifentanil wird nach der fettfreien Masse dosiert, im deutschen Sprachraum oft gleichbedeutend nach dem Idealgewicht. Die Gabe nach tatsächlichem Gewicht bedeutet hier etwa die doppelte Dosis des Nötigen, mit Thoraxrigidität und verzögerter Spontanatmung. Die Körperoberfläche wird in der Anästhesie nicht zur Opioiddosierung verwendet.',
  },
  {
    id: 'sba-adipositas-succinylcholin',
    type: 'sba',
    stem: 'Welche Substanz wird bei schwerer Adipositas nach dem tatsächlichen Körpergewicht dosiert?',
    options: ['Rocuronium', 'Succinylcholin', 'Paracetamol', 'Propofol zur Einleitung'],
    answer: 1,
    explanation:
      'Mit dem Gewicht steigen Extrazellulärraum und Pseudocholinesteraseaktivität, deshalb folgt Succinylcholin dem tatsächlichen Gewicht. Rocuronium ist hydrophil und folgt dem Idealgewicht, Paracetamol ebenfalls bei unveränderter Tageshöchstdosis, die Propofoleinleitung der fettfreien Masse.',
  },
  {
    id: 'mtf-cyp2d6',
    type: 'mtf',
    stem: 'CYP2D6 und die Prodrugs Codein und Tramadol:',
    items: [
      { text: 'Codein wirkt erst nach Umwandlung zu Morphin.', correct: true, explanation: 'Etwa ein Zehntel der Dosis wird beim normalen Metabolisierer umgewandelt.' },
      { text: 'Langsame Metabolisierer erhalten kaum Analgesie.', correct: true, explanation: 'Etwa 7 % der Bevölkerung; der Bericht „wirkt bei mir nicht“ ist ein Befund.' },
      { text: 'Bei ultraschnellen Metabolisierern droht eine Atemdepression.', correct: true, explanation: 'Deshalb ist Codein bei Kindern und Stillenden nicht mehr zugelassen.' },
      { text: 'Morphin und Hydromorphon sind in gleicher Weise betroffen.', correct: false, explanation: 'Sie sind selbst wirksam und brauchen keine Aktivierung; sie sind die Alternative.' },
      { text: 'Eine Dosiserhöhung gleicht den Polymorphismus zuverlässig aus.', correct: false, explanation: 'Der Faktor zwischen den Gruppen bleibt; gewechselt wird auf ein Opioid ohne Aktivierung.' },
    ],
  },
  {
    id: 'sba-dibucain',
    type: 'sba',
    stem: 'Nach einer Einzeldosis Succinylcholin besteht nach 45 Minuten weiterhin eine vollständige Blockade. Welches Vorgehen ist richtig?',
    options: [
      'Narkose und Beatmung fortführen, Relaxometrie nutzen, keine Antagonisierung; später Dibucainzahl bestimmen.',
      'Neostigmin geben, um die Blockade zu durchbrechen.',
      'Sugammadex geben, weil es Succinylcholin einschließt.',
      'Extubation im Aufwachraum, sobald Spontanatmung einsetzt.',
      'Die Dibucainzahl gibt die Enzymkonzentration an und ist sofort zu bestimmen.',
    ],
    answer: 0,
    explanation: 'Bei atypischer Butyrylcholinesterase dauert die Blockade Stunden. Neostigmin verlängert sie eher, Sugammadex bindet nur steroidale Relaxanzien. Die Dibucainzahl beschreibt die Hemmbarkeit des Enzyms, nicht seine Menge: normal etwa 80, heterozygot 50 bis 60, homozygot atypisch etwa 20.',
  },
  {
    id: 'mtf-interaktionen',
    type: 'mtf',
    stem: 'Arzneimittelinteraktionen:',
    items: [
      { text: 'Enzyminduktion braucht Tage bis Wochen und senkt die Wirkung der Substrate.', correct: true, explanation: 'Rifampicin, Carbamazepin, Phenytoin, Johanniskraut; der Effekt hält nach dem Absetzen ebenso lange an.' },
      { text: 'Enzymhemmung wirkt innerhalb von Stunden.', correct: true, explanation: 'Das vorhandene Enzym wird blockiert; Spiegel steigen rasch an.' },
      { text: 'Propofol und Remifentanil wirken additiv.', correct: false, explanation: 'Sie wirken überadditiv; im Isobologramm liegt die Kombination unter der Verbindungsgeraden.' },
      { text: 'Die MAC-Anteile von volatilem Anästhetikum und Lachgas dürfen addiert werden.', correct: true, explanation: 'Diese Kombination wirkt additiv.' },
      { text: 'Die Verdrängung aus der Proteinbindung ist regelmäßig klinisch bedeutsam.', correct: false, explanation: 'Meist nicht, weil mit dem freien Anteil auch die Elimination steigt; relevant nur bei hoher Bindung, kleinem Verteilungsvolumen und schmaler Breite.' },
    ],
  },
  {
    id: 'sba-mao-ephedrin',
    type: 'sba',
    stem: 'Patient unter einem MAO-Hemmer wird hypoton. Welche Substanz ist geeignet?',
    options: [
      'Phenylephrin in reduzierter Dosis, titriert.',
      'Ephedrin in üblicher Dosis.',
      'Pethidin zur Analgesie und Kreislaufstützung.',
      'Tramadol, weil es sympathomimetisch wirkt.',
      'Methylenblau bei ausbleibender Wirkung.',
    ],
    answer: 0,
    explanation: 'Indirekte Sympathomimetika wie Ephedrin setzen gespeichertes Noradrenalin frei und können unter MAO-Hemmern eine hypertensive Krise auslösen; verwendet wird ein direktes Sympathomimetikum in reduzierter Dosis. Pethidin, Tramadol und Methylenblau sind serotonerg und können ein Serotoninsyndrom auslösen.',
  },
]

export default questions
