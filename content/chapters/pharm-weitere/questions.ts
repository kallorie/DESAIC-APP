import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'weitere-mtf-1',
    type: 'mtf',
    stem: 'Zum Brechreflex und seinen Rezeptoren:',
    items: [
      {
        text: 'Das Brechzentrum liegt in der Medulla oblongata.',
        correct: true,
        explanation: 'Es integriert die Afferenzen und löst die motorische Sequenz des Erbrechens aus.',
      },
      {
        text: 'Die Chemorezeptortriggerzone liegt außerhalb der Blut-Hirn-Schranke.',
        correct: true,
        explanation: 'In der Area postrema erkennt sie deshalb zirkulierende emetische Substanzen.',
      },
      {
        text: 'Vagusafferenzen aus dem Darm wirken über H₁-Rezeptoren.',
        correct: false,
        explanation: 'Die gastrointestinalen Vagusafferenzen nutzen 5-HT₃-Rezeptoren; H₁ gehört zur vestibulären Bahn.',
      },
      {
        text: 'Die vestibuläre Bahn nutzt H₁- und muskarinische Rezeptoren.',
        correct: true,
        explanation: 'Deshalb wirken Dimenhydrinat und Scopolamin gegen bewegungsinduzierte Übelkeit.',
      },
      {
        text: 'Die Kombination zweier 5-HT₃-Antagonisten verstärkt die Wirkung deutlich.',
        correct: false,
        explanation: 'Die Verdopplung desselben Angriffspunkts bringt keinen Zusatznutzen; additiv wirken verschiedene Rezeptorklassen.',
      },
    ],
  },
  {
    id: 'weitere-mtf-2',
    type: 'mtf',
    stem: 'Zum Apfel-Score und zur PONV-Prophylaxe:',
    items: [
      {
        text: 'Weibliches Geschlecht ist ein Apfel-Risikofaktor.',
        correct: true,
        explanation: 'Die vier Faktoren sind weiblich, Nichtraucher, PONV-/Reisekrankheitsanamnese und postoperative Opioide.',
      },
      {
        text: 'Rauchen ist ein Risikofaktor für PONV.',
        correct: false,
        explanation: 'Umgekehrt: Der Nichtraucherstatus zählt als Risikofaktor.',
      },
      {
        text: 'Vier erfüllte Faktoren entsprechen einem Risiko von etwa 79 %.',
        correct: true,
        explanation: 'Die Risiken steigen für 0 bis 4 Faktoren auf etwa 10, 21, 39, 61 und 79 %.',
      },
      {
        text: 'Eine total intravenöse Anästhesie senkt das PONV-Risiko.',
        correct: true,
        explanation: 'Sie vermeidet die emetogenen volatilen Anästhetika.',
      },
      {
        text: 'Bei mittlerem Risiko genügt grundsätzlich keine Prophylaxe.',
        correct: false,
        explanation: 'Bei zwei Faktoren werden zwei Antiemetika mit unterschiedlichem Angriffspunkt kombiniert.',
      },
    ],
  },
  {
    id: 'weitere-mtf-3',
    type: 'mtf',
    stem: 'Zu den Antiemetika:',
    items: [
      {
        text: 'Ondansetron kann die QT-Zeit verlängern.',
        correct: true,
        explanation: 'Das ist bei den 5-HT₃-Antagonisten und bei Droperidol zu beachten.',
      },
      {
        text: 'Dexamethason wird günstig erst am Operationsende gegeben.',
        correct: false,
        explanation: 'Wegen des verzögerten Wirkeintritts wird es früh nach der Narkoseeinleitung gegeben.',
      },
      {
        text: 'Metoclopramid ist ein hochwirksames PONV-Mittel.',
        correct: false,
        explanation: 'Seine antiemetische Wirkung ist schwach; es wirkt vor allem prokinetisch.',
      },
      {
        text: 'Aprepitant ist ein NK₁-Rezeptorantagonist.',
        correct: true,
        explanation: 'Es blockiert den Substanz-P-Rezeptor im Brechzentrum und wirkt lange.',
      },
      {
        text: 'Dexamethason wird mehrfach täglich zur PONV-Prophylaxe gegeben.',
        correct: false,
        explanation: 'Es wird einmalig gegeben; der Effekt hält lange an.',
      },
    ],
  },
  {
    id: 'weitere-mtf-4',
    type: 'mtf',
    stem: 'Zur Aspirationsprophylaxe:',
    items: [
      {
        text: 'Protonenpumpeninhibitoren senken die Säureproduktion.',
        correct: true,
        explanation: 'Sie verringern Azidität und Volumen des Mageninhalts, benötigen aber Vorlaufzeit.',
      },
      {
        text: 'Natriumcitrat neutralisiert bereits vorhandene Säure sofort.',
        correct: true,
        explanation: 'Als nicht partikuläres Antazidum wird es unmittelbar vor der Einleitung gegeben.',
      },
      {
        text: 'Partikuläre Antazida sind der Goldstandard der Aspirationsprophylaxe.',
        correct: false,
        explanation: 'Partikuläre Antazida sind zu vermeiden, da sie selbst eine Pneumonitis auslösen können.',
      },
      {
        text: 'Prokinetika beschleunigen die Magenentleerung.',
        correct: true,
        explanation: 'Metoclopramid erhöht zudem den Tonus des unteren Ösophagussphinkters.',
      },
      {
        text: 'Die medikamentöse Prophylaxe ersetzt die Nüchternheitsgrenzen.',
        correct: false,
        explanation: 'Die Einhaltung der Nüchternheit und bei Risiko die Rapid Sequence Induction bleiben die wichtigsten Maßnahmen.',
      },
    ],
  },
  {
    id: 'weitere-mtf-5',
    type: 'mtf',
    stem: 'Zu den Grundsätzen der Antibiotikaprophylaxe:',
    items: [
      {
        text: 'Die Gabe erfolgt idealerweise 0 bis 60 Minuten vor Hautschnitt.',
        correct: true,
        explanation: 'So besteht zum Schnitt ein ausreichender Gewebespiegel.',
      },
      {
        text: 'Vancomycin wird wegen langsamer Infusion bis 120 Minuten vorher begonnen.',
        correct: true,
        explanation: 'Dasselbe gilt für Fluorchinolone.',
      },
      {
        text: 'Eine Gabe erst nach dem Hautschnitt ist gleichwertig.',
        correct: false,
        explanation: 'Sie senkt die Schutzwirkung deutlich, da der Spiegel zum Schnitt fehlt.',
      },
      {
        text: 'Die Prophylaxe wird routinemäßig über mehrere Tage fortgeführt.',
        correct: false,
        explanation: 'Meist genügt eine Einmalgabe; eine Fortführung über 24 Stunden bringt keinen Nutzen.',
      },
      {
        text: 'Bei langer Operationsdauer wird nachdosiert.',
        correct: true,
        explanation: 'Als Faustregel nach etwa zwei Halbwertszeiten oder bei großem Blutverlust.',
      },
    ],
  },
  {
    id: 'weitere-mtf-6',
    type: 'mtf',
    stem: 'Zur Auswahl des Prophylaxe-Antibiotikums:',
    items: [
      {
        text: 'Cefazolin deckt die typischen Hautkeime der meisten sauberen Eingriffe ab.',
        correct: true,
        explanation: 'Das Cephalosporin der 1. Generation wirkt gegen Staphylokokken und Streptokokken.',
      },
      {
        text: 'Bei kolorektalen Eingriffen wird gegen Anaerobier ergänzt.',
        correct: true,
        explanation: 'Üblich ist die Kombination von Cefazolin mit Metronidazol.',
      },
      {
        text: 'Bei Cephalosporinallergie ist Cefuroxim die Alternative.',
        correct: false,
        explanation: 'Cefuroxim ist ebenfalls ein Cephalosporin; ausgewichen wird auf Clindamycin oder Vancomycin.',
      },
      {
        text: 'Bei hohem MRSA-Risiko wird Vancomycin gewählt.',
        correct: true,
        explanation: 'Vancomycin erfasst methicillinresistente Staphylokokken.',
      },
      {
        text: 'Cefazolin benötigt bei vierstündiger Operation keine Nachdosierung.',
        correct: false,
        explanation: 'Mit einer Halbwertszeit von etwa 1,8 Stunden wird es etwa alle vier Stunden nachdosiert.',
      },
    ],
  },
  {
    id: 'weitere-sba-1',
    type: 'sba',
    stem: 'Welche Kombination zur PONV-Prophylaxe ist am sinnvollsten?',
    options: [
      'Zwei 5-HT₃-Antagonisten',
      'Ondansetron plus Granisetron',
      'Dexamethason plus ein 5-HT₃-Antagonist',
      'Doppelte Dosis Ondansetron',
      'Metoclopramid plus Droperidol',
    ],
    answer: 2,
    explanation:
      'Wirksam ist die Kombination von Antiemetika mit unterschiedlichem Rezeptorangriffspunkt. Dexamethason (früh nach Einleitung) und ein 5-HT₃-Antagonist (am Operationsende) greifen an verschiedenen Stellen an und wirken additiv. Die Verdopplung desselben Prinzips – zwei 5-HT₃-Antagonisten oder eine höhere Dosis – bringt keinen Zusatznutzen; Metoclopramid und Droperidol sind beide D₂-Antagonisten.',
  },
  {
    id: 'weitere-sba-2',
    type: 'sba',
    stem: 'Wann soll Cefazolin zur Prophylaxe gegeben werden?',
    options: [
      'Nach dem Hautschnitt bei Bedarf',
      'Innerhalb von 60 Minuten vor dem Hautschnitt',
      '120 Minuten vor dem Hautschnitt',
      'Erst nach Eröffnung des Operationsgebiets',
      'Am Vorabend der Operation',
    ],
    answer: 1,
    explanation:
      'Für die meisten Antibiotika, darunter Cefazolin, liegt das optimale Fenster 0 bis 60 Minuten vor dem Hautschnitt, damit zum Schnitt ein ausreichender Gewebespiegel besteht. Nur langsam zu infundierende Substanzen wie Vancomycin und Fluorchinolone werden bis 120 Minuten vorher begonnen. Eine Gabe nach dem Schnitt ist deutlich weniger wirksam.',
  },
  {
    id: 'weitere-sba-3',
    type: 'sba',
    stem: 'Welche Maßnahme ist die wichtigste zur Vermeidung einer Aspiration?',
    options: [
      'Partikuläres Antazidum vor Einleitung',
      'Einhaltung der Nüchternheitsgrenzen, bei Risiko Rapid Sequence Induction',
      'Protonenpumpeninhibitor am Operationstag',
      'Metoclopramid intraoperativ',
      'H₂-Antagonist unmittelbar vor Einleitung',
    ],
    answer: 1,
    explanation:
      'Die wichtigste Maßnahme bleibt die Einhaltung der Nüchternheitsgrenzen und bei Risikopatienten die Rapid Sequence Induction. Die medikamentöse Prophylaxe mit PPI, H₂-Antagonisten, Natriumcitrat oder Prokinetika senkt Volumen und Azidität, ersetzt die Nüchternheit aber nicht; partikuläre Antazida sind zu vermeiden.',
  },
  {
    id: 'weitere-mtf-7',
    type: 'mtf',
    stem: 'Zu Psychopharmaka und Neurologika in der perioperativen Phase:',
    items: [
      {
        text: 'Unter einem irreversiblen MAO-Hemmer ist Ephedrin der Vasopressor der Wahl.',
        correct: false,
        explanation: 'Ephedrin setzt gespeichertes Noradrenalin frei und kann eine hypertensive Krise auslösen; direkt wirkende Substanzen in kleiner Dosis sind zu bevorzugen.',
      },
      {
        text: 'Tramadol und Pethidin können zusammen mit SSRI ein Serotoninsyndrom auslösen.',
        correct: true,
        explanation: 'Beide hemmen die Serotonin-Wiederaufnahme; Klonus, Hyperthermie und Agitation sind die Leitsymptome.',
      },
      {
        text: 'Carbamazepin verlängert die Wirkdauer von Rocuronium.',
        correct: false,
        explanation: 'Als Enzyminduktor verkürzt die Dauertherapie die Wirkung von Aminosteroid-Relaxanzien; nur akut gegebenes Phenytoin verstärkt die Blockade.',
      },
      {
        text: 'Levodopa wird bis kurz vor der Einleitung und frühestmöglich danach weitergegeben.',
        correct: true,
        explanation: 'Wegen der kurzen Halbwertszeit von 1–3 h drohen sonst akinetische Krise und parkinsonistisches Hyperpyrexiesyndrom.',
      },
      {
        text: 'NSAR und Thiazide können den Lithiumspiegel erhöhen.',
        correct: true,
        explanation: 'Beide vermindern die renale Lithiumausscheidung; ebenso Volumenmangel und ACE-Hemmer.',
      },
    ],
  },
  {
    id: 'weitere-mtf-8',
    type: 'mtf',
    stem: 'Zu Glukokortikoiden, Diuretika und Immunsuppressiva:',
    items: [
      {
        text: '20 mg Hydrocortison entsprechen etwa 5 mg Prednisolon.',
        correct: true,
        explanation: 'Weitere Äquivalente: 4 mg Methylprednisolon und 0,75 mg Dexamethason.',
      },
      {
        text: 'Eine Suppression der Nebennierenrinde ist ab etwa 5 mg Prednisolonäquivalent über mehr als vier Wochen möglich.',
        correct: true,
        explanation: 'Sie kann bis zu drei Monate nach dem Absetzen fortbestehen; dann droht unter Stress eine Addison-Krise.',
      },
      {
        text: 'Dexamethason hat eine ausgeprägte mineralokortikoide Wirkung.',
        correct: false,
        explanation: 'Dexamethason ist praktisch rein glukokortikoid; Hydrocortison wirkt glukokortikoid und mineralokortikoid.',
      },
      {
        text: 'Spironolacton kann zusammen mit ACE-Hemmern eine Hyperkaliämie verursachen.',
        correct: true,
        explanation: 'Aldosteronantagonisten sparen Kalium; die Kombination mit ACE-Hemmern, NSAR oder Niereninsuffizienz verstärkt das.',
      },
      {
        text: 'Clarithromycin senkt den Tacrolimusspiegel.',
        correct: false,
        explanation: 'Makrolide hemmen CYP3A4 und erhöhen den Spiegel von Calcineurinhemmern; Rifampicin und Carbamazepin senken ihn.',
      },
    ],
  },
  {
    id: 'weitere-mtf-9',
    type: 'mtf',
    stem: 'Zur Antibiotikaprophylaxe und Aspirationsprophylaxe:',
    items: [
      {
        text: 'Bei Erwachsenen über 120 kg werden 3 g Cefazolin gegeben.',
        correct: true,
        explanation: 'Standard sind 2 g; ab 120 kg werden 3 g empfohlen, Kinder erhalten 30 mg/kg.',
      },
      {
        text: 'Bei einer Penicillinallergie ohne schwere Sofortreaktion kann Cefazolin gegeben werden.',
        correct: true,
        explanation: 'Cefazolin hat eine eigene Seitenkette und eine sehr geringe Kreuzreaktivität mit Penicillinen.',
      },
      {
        text: 'Vancomycin wird als Bolus über 5 min gegeben.',
        correct: false,
        explanation: 'Eine zu schnelle Gabe löst eine histaminvermittelte Flush-Reaktion mit Hypotonie aus; infundiert wird über mindestens 60 min.',
      },
      {
        text: 'Aminoglykoside können die Wirkung nichtdepolarisierender Relaxanzien verstärken.',
        correct: true,
        explanation: 'Sie hemmen die präsynaptische Acetylcholinfreisetzung, ähnlich wie Magnesium.',
      },
      {
        text: 'Natriumcitrat wird am Vorabend der Operation eingenommen.',
        correct: false,
        explanation: 'Es wirkt nur etwa eine Stunde und wird deshalb höchstens 20 min vor der Einleitung getrunken.',
      },
    ],
  },
  {
    id: 'weitere-sba-4',
    type: 'sba',
    stem: 'Eine Patientin mit Tranylcypromin-Dauertherapie wird nach der Einleitung hypoton (70/40 mmHg). Was ist am besten geeignet?',
    options: [
      'Ephedrin 10 mg i.v.',
      'Phenylephrin in kleinen, titrierten Dosen',
      'Pethidin zur Analgesie und Volumengabe',
      'Akrinor als Bolus',
      'Abwarten ohne Therapie',
    ],
    answer: 1,
    explanation:
      'Unter irreversiblen MAO-Hemmern führen indirekt wirkende Sympathomimetika wie Ephedrin oder Akrinor (enthält Cafedrin) zur überschießenden Noradrenalinfreisetzung mit hypertensiver Krise. Direkt wirkende Vasopressoren wie Phenylephrin oder Noradrenalin werden vorsichtig titriert, weil auch hier die Rezeptorempfindlichkeit erhöht sein kann. Pethidin ist kontraindiziert.',
  },
  {
    id: 'weitere-sba-5',
    type: 'sba',
    stem: 'Ein Patient nimmt seit einem Jahr 10 mg Prednisolon täglich und erhält eine Hemikolektomie. Welches Vorgehen ist richtig?',
    options: [
      'Prednisolon 7 Tage vor der Operation absetzen',
      'Nur die Morgendosis, keine weitere Substitution',
      'Morgendosis plus 100 mg Hydrocortison zur Einleitung und 200 mg/24 h bis zur enteralen Einnahme',
      'Dexamethason 0,75 mg einmalig',
      'Fludrocortison statt Prednisolon',
    ],
    answer: 2,
    explanation:
      'Bei 10 mg Prednisolon über ein Jahr ist eine Achsensuppression wahrscheinlich, und die Hemikolektomie ist ein großer Eingriff. Die Dauermedikation wird nie abgesetzt; zusätzlich werden 100 mg Hydrocortison zur Einleitung und anschließend etwa 200 mg pro 24 h gegeben, bis die orale Einnahme wieder möglich ist, dann stufenweise reduziert.',
  },
  {
    id: 'weitere-sba-6',
    type: 'sba',
    stem: 'Ein Patient mit Morbus Parkinson hat einen Apfel-Score von 3. Welches Antiemetikum ist kontraindiziert?',
    options: ['Ondansetron', 'Dexamethason', 'Droperidol', 'Aprepitant', 'Domperidon'],
    answer: 2,
    explanation:
      'Droperidol, Metoclopramid und Haloperidol blockieren zentrale D₂-Rezeptoren und verschlechtern die Parkinsonsymptomatik; Droperidol ist absolut kontraindiziert. Ondansetron, Dexamethason und Aprepitant sind geeignet; Domperidon überwindet die Blut-Hirn-Schranke kaum.',
  },
]

export default questions
