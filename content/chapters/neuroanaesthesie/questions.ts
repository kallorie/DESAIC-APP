import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'nc-mtf-1',
    type: 'mtf',
    stem: 'Zur intrakraniellen Druck-Volumen-Beziehung:',
    items: [
      {
        text: 'Zunächst wird zusätzliches Volumen durch Verschiebung von Liquor und venösem Blut kompensiert.',
        correct: true,
        explanation: 'Danach steigt der Druck exponentiell.',
      },
      {
        text: 'Am steilen Teil der Kurve verursachen kleine Volumenzunahmen große ICP-Anstiege.',
        correct: true,
        explanation: 'Die Compliance ist dann erschöpft.',
      },
      {
        text: 'Der normale ICP des Erwachsenen liegt bei 25–30 mmHg.',
        correct: false,
        explanation: 'Normal sind unter 10–15 mmHg.',
      },
      {
        text: 'Husten und Pressen können den ICP akut erhöhen.',
        correct: true,
        explanation: 'Über den venösen Abfluss und das zerebrale Blutvolumen.',
      },
      {
        text: 'Hypertension mit Bradykardie und Atemstörung weist auf eine drohende Einklemmung hin.',
        correct: true,
        explanation: 'Cushing-Reflex.',
      },
    ],
  },
  {
    id: 'nc-mtf-2',
    type: 'mtf',
    stem: 'Zum zerebralen Perfusionsdruck:',
    items: [
      {
        text: 'Er berechnet sich als MAD minus ICP.',
        correct: true,
        explanation: 'Ist der ZVD höher als der ICP, wird dieser abgezogen.',
      },
      {
        text: 'Bei erhöhtem Oberkörper wird der Druckaufnehmer auf Höhe des Herzens abgeglichen, um den CPP zu bestimmen.',
        correct: false,
        explanation: 'Für den CPP wird auf Höhe des Foramen Monroi abgeglichen.',
      },
      {
        text: 'Ein CPP von 60–70 mmHg wird bei erhöhtem ICP angestrebt.',
        correct: true,
        explanation: 'Niedrigere Werte gefährden die Perfusion.',
      },
      {
        text: 'Bei normalem ICP hängt der CPP vor allem vom MAD ab.',
        correct: true,
        explanation: 'Der ICP ist dann klein.',
      },
      {
        text: 'Ein hoher PEEP kann über den venösen Rückstau den CPP senken.',
        correct: true,
        explanation: 'Deshalb wird ein niedriger PEEP gewählt.',
      },
    ],
  },
  {
    id: 'nc-mtf-3',
    type: 'mtf',
    stem: 'Zur Regulation der Hirndurchblutung:',
    items: [
      {
        text: 'Der mittlere CBF beträgt etwa 50 ml/100 g/min.',
        correct: true,
        explanation: 'Graue Substanz etwa 80, weiße etwa 20.',
      },
      {
        text: 'Zwischen 20 und 80 mmHg paCO₂ ändert sich der CBF um 2–4 % je mmHg.',
        correct: true,
        explanation: 'Gleichsinnig.',
      },
      {
        text: 'Ein paO₂ von 80 mmHg steigert den CBF deutlich.',
        correct: false,
        explanation: 'Erst unter etwa 50–60 mmHg steigt der Fluss.',
      },
      {
        text: 'Bei chronischer Hypertonie ist die Autoregulationskurve nach links verschoben.',
        correct: false,
        explanation: 'Sie ist nach rechts verschoben.',
      },
      {
        text: 'Die Wirkung einer Hyperventilation auf den CBF lässt nach 6–24 h nach.',
        correct: true,
        explanation: 'Der Liquor-pH passt sich an.',
      },
    ],
  },
  {
    id: 'nc-mtf-4',
    type: 'mtf',
    stem: 'Zur Hyperventilation in der Neuroanästhesie:',
    items: [
      {
        text: 'Sie ist die Basistherapie bei jeder Kraniotomie.',
        correct: false,
        explanation: 'Ziel ist Normokapnie.',
      },
      {
        text: 'Sie kann bei drohender Einklemmung kurz überbrücken.',
        correct: true,
        explanation: 'Bis Osmotherapie oder Entlastung wirken.',
      },
      {
        text: 'Ein paCO₂ unter etwa 30 mmHg kann eine Ischämie verursachen.',
        correct: true,
        explanation: 'Durch Vasokonstriktion.',
      },
      {
        text: 'Sie senkt den ICP auch bei aufgehobener CO₂-Reaktivität zuverlässig.',
        correct: false,
        explanation: 'Dann bleibt der Effekt aus.',
      },
      {
        text: 'Beim Steuern über das endtidale CO₂ muss der arterio-endtidale Gradient bekannt sein.',
        correct: true,
        explanation: 'Eine Blutgasanalyse ist nötig.',
      },
    ],
  },
  {
    id: 'nc-mtf-5',
    type: 'mtf',
    stem: 'Zu intravenösen Anästhetika und Gehirn:',
    items: [
      {
        text: 'Propofol senkt CMRO₂, CBF und ICP gekoppelt.',
        correct: true,
        explanation: 'Autoregulation und CO₂-Reaktivität bleiben erhalten.',
      },
      {
        text: 'Barbiturate senken die CMRO₂ bis zu einem isoelektrischen EEG um etwa 50 %.',
        correct: true,
        explanation: 'Der Strukturstoffwechsel bleibt.',
      },
      {
        text: 'Opioide erhöhen bei konstantem Blutdruck den ICP deutlich.',
        correct: false,
        explanation: 'Anstiege entstehen nur über Blutdruckabfall und Vasodilatation.',
      },
      {
        text: 'Ketamin ist unter kontrollierter Beatmung und mit GABAergen Hypnotika vertretbar.',
        correct: true,
        explanation: 'Ein relevanter ICP-Anstieg bleibt dann aus.',
      },
      {
        text: 'Etomidat unterdrückt die Nebennierenrinde.',
        correct: true,
        explanation: 'Bereits nach einer Einzeldosis.',
      },
    ],
  },
  {
    id: 'nc-mtf-6',
    type: 'mtf',
    stem: 'Zu volatilen Anästhetika und Lachgas:',
    items: [
      {
        text: 'Volatila senken die CMRO₂, wirken aber direkt vasodilatierend.',
        correct: true,
        explanation: 'Über etwa 1 MAC überwiegt die Vasodilatation.',
      },
      {
        text: 'Desfluran dilatiert die Hirngefäße am schwächsten.',
        correct: false,
        explanation: 'Desfluran am stärksten, Sevofluran am schwächsten.',
      },
      {
        text: 'Hohe Dosen heben die Autoregulation auf.',
        correct: true,
        explanation: 'Der Fluss folgt dann dem Druck.',
      },
      {
        text: 'Lachgas steigert CMRO₂ und CBF.',
        correct: true,
        explanation: 'Es wird bei Kraniotomien vermieden.',
      },
      {
        text: 'Volatile Anästhetika verbessern die Ableitung evozierter Potenziale.',
        correct: false,
        explanation: 'Sie dämpfen Amplitude und verlängern Latenz.',
      },
    ],
  },
  {
    id: 'nc-mtf-7',
    type: 'mtf',
    stem: 'Zum Hirnödem:',
    items: [
      {
        text: 'Das vasogene Ödem beruht auf einer gestörten Blut-Hirn-Schranke.',
        correct: true,
        explanation: 'Typisch um Tumoren und nach Trauma.',
      },
      {
        text: 'Das peritumorale Ödem spricht auf Dexamethason an.',
        correct: true,
        explanation: 'Glukokortikoide stabilisieren die Schranke.',
      },
      {
        text: 'Das zytotoxische Ödem entsteht durch Versagen der Ionenpumpen bei Ischämie.',
        correct: true,
        explanation: 'Natrium und Wasser strömen in die Zellen.',
      },
      {
        text: 'Ein hydrozephales Ödem wird mit Osmotherapie dauerhaft behandelt.',
        correct: false,
        explanation: 'Nur eine Liquordrainage hilft.',
      },
      {
        text: 'Hypotone Infusionen können ein osmotisches Ödem fördern.',
        correct: true,
        explanation: 'Schon wenige mosmol Abfall erhöhen den Wassergehalt.',
      },
    ],
  },
  {
    id: 'nc-mtf-8',
    type: 'mtf',
    stem: 'Zur Osmotherapie:',
    items: [
      {
        text: 'Mannit 20 % wird in 0,25–1 g/kg gegeben.',
        correct: true,
        explanation: 'Über 15–30 min.',
      },
      {
        text: 'Die Wirkung setzt eine intakte Blut-Hirn-Schranke voraus.',
        correct: true,
        explanation: 'Der Gradient entsteht über der Schranke.',
      },
      {
        text: 'Eine sehr rasche Mannitinfusion kann den ICP vorübergehend erhöhen.',
        correct: true,
        explanation: 'Über Vasodilatation und Volumeneffekt.',
      },
      {
        text: 'Hypertone Kochsalzlösung verbessert nachweislich das neurologische Ergebnis gegenüber Mannit.',
        correct: false,
        explanation: 'Ein Vorteil ist nicht belegt.',
      },
      {
        text: 'Die Plasmaosmolalität wird während der Osmotherapie überwacht.',
        correct: true,
        explanation: 'Obergrenze etwa 320 mosmol/kg.',
      },
    ],
  },
  {
    id: 'nc-mtf-9',
    type: 'mtf',
    stem: 'Zur Narkoseführung bei Kraniotomie:',
    items: [
      {
        text: 'Die Mayfield-Klemme ist etwa so schmerzhaft wie der Hautschnitt.',
        correct: true,
        explanation: 'Opioidbolus und Lokalanästhesie der Pinstellen.',
      },
      {
        text: 'Bei erhöhtem ICP wird großzügig sedierend prämediziert.',
        correct: false,
        explanation: 'Hypoventilation könnte den ICP weiter erhöhen.',
      },
      {
        text: 'Glukose 5 % ist eine geeignete Erhaltungsinfusion.',
        correct: false,
        explanation: 'Freies Wasser fördert das Hirnödem.',
      },
      {
        text: 'Eine starke Kopfdrehung kann den venösen Abfluss behindern.',
        correct: true,
        explanation: 'Und so den ICP erhöhen.',
      },
      {
        text: 'Die Relaxometrie wird am paretischen Arm angelegt.',
        correct: false,
        explanation: 'Dort täuschen vermehrte Rezeptoren eine Resistenz vor; gesunder Arm.',
      },
    ],
  },
  {
    id: 'nc-mtf-10',
    type: 'mtf',
    stem: 'Zur Wachkraniotomie:',
    items: [
      {
        text: 'Sie dient der Resektion nahe eloquenter Areale unter Funktionsprüfung.',
        correct: true,
        explanation: 'Etwa Sprache und Motorik.',
      },
      {
        text: 'Ein schweres Schlafapnoesyndrom ist eine relative Kontraindikation.',
        correct: true,
        explanation: 'Ebenso schwierige Atemwege und fehlende Kooperation.',
      },
      {
        text: 'Ein Skalpblock gehört zum Standard.',
        correct: true,
        explanation: 'Mit lang wirksamem Lokalanästhetikum.',
      },
      {
        text: 'Dexmedetomidin verursacht eine ausgeprägte Atemdepression.',
        correct: false,
        explanation: 'Die Atemdepression ist gering.',
      },
      {
        text: 'Intraoperative Krampfanfälle werden oft mit kalter Spüllösung auf dem Kortex unterbrochen.',
        correct: true,
        explanation: 'Benzodiazepine stören die Testung.',
      },
    ],
  },
  {
    id: 'nc-mtf-11',
    type: 'mtf',
    stem: 'Zur sitzenden Position:',
    items: [
      {
        text: 'Venöse Luftembolien werden mit empfindlichem Monitoring in 15–45 % erkannt.',
        correct: true,
        explanation: 'Hämodynamisch relevant sind deutlich weniger.',
      },
      {
        text: 'Ein offenes Foramen ovale ist für paradoxe Luftembolien bedeutsam.',
        correct: true,
        explanation: 'Es wird präoperativ gesucht.',
      },
      {
        text: 'Die TEE ist das empfindlichste Verfahren zum Luftnachweis.',
        correct: true,
        explanation: 'Vor dem präkordialen Doppler.',
      },
      {
        text: 'Lachgas ist wegen seiner Kreislaufstabilität vorteilhaft.',
        correct: false,
        explanation: 'Es vergrößert Luftblasen und wird vermieden.',
      },
      {
        text: 'Die ZVK-Spitze liegt am Übergang von V. cava superior zum rechten Vorhof.',
        correct: true,
        explanation: 'Zur Aspiration von Luft.',
      },
    ],
  },
  {
    id: 'nc-mtf-12',
    type: 'mtf',
    stem: 'Zur aneurysmatischen Subarachnoidalblutung:',
    items: [
      {
        text: 'Die Rezidivblutung ist in den ersten 24 h am häufigsten.',
        correct: true,
        explanation: 'Deshalb wird früh versorgt.',
      },
      {
        text: 'Vasospasmen treten typischerweise in den ersten 6 h auf.',
        correct: false,
        explanation: 'Meist zwischen Tag 4 und 14.',
      },
      {
        text: 'Nimodipin senkt die Rate ischämischer Defizite.',
        correct: true,
        explanation: 'Es wird über 21 Tage gegeben.',
      },
      {
        text: 'Hypervolämie und Hämodilution sind heute Standard.',
        correct: false,
        explanation: 'Angestrebt werden Normovolämie und gegebenenfalls induzierte Hypertension.',
      },
      {
        text: 'EKG-Veränderungen und Troponinanstieg sind nach SAB häufig.',
        correct: true,
        explanation: 'Durch Katecholaminfreisetzung.',
      },
    ],
  },
  {
    id: 'nc-mtf-13',
    type: 'mtf',
    stem: 'Zur Narkose bei Aneurysmaversorgung:',
    items: [
      {
        text: 'Blutdruckspitzen bei Laryngoskopie erhöhen das Rupturrisiko.',
        correct: true,
        explanation: 'Der transmurale Druck steigt.',
      },
      {
        text: 'Vor Duraeröffnung wird der ICP durch Liquordrainage rasch gesenkt.',
        correct: false,
        explanation: 'Eine abrupte ICP-Senkung erhöht den transmuralen Druck.',
      },
      {
        text: 'Beim temporären Clip wird der Blutdruck um 10–20 % angehoben.',
        correct: true,
        explanation: 'Für die Kollateralperfusion.',
      },
      {
        text: 'Bei intraoperativer Ruptur kann der Blutdruck kurz gesenkt werden.',
        correct: true,
        explanation: 'Damit ein Clip gesetzt werden kann.',
      },
      {
        text: 'Eine milde Hypothermie verbessert das Ergebnis nach Clipping.',
        correct: false,
        explanation: 'Ein Nutzen wurde nicht gezeigt.',
      },
    ],
  },
  {
    id: 'nc-mtf-14',
    type: 'mtf',
    stem: 'Zur Hypophysenchirurgie:',
    items: [
      {
        text: 'Bei Akromegalie ist mit schwierigem Atemweg zu rechnen.',
        correct: true,
        explanation: 'Makroglossie, Weichteilschwellung, Schlafapnoe.',
      },
      {
        text: 'Beim Morbus Cushing sind Hypertonie und Hyperglykämie häufig.',
        correct: true,
        explanation: 'Dazu fragile Haut und Osteoporose.',
      },
      {
        text: 'Nach transsphenoidaler Operation ist eine kräftige Maskenbeatmung unproblematisch.',
        correct: false,
        explanation: 'Sie kann einen Pneumozephalus verursachen.',
      },
      {
        text: 'Ein Diabetes insipidus ist nach der Operation häufig vorübergehend.',
        correct: true,
        explanation: 'Oft normalisiert er sich innerhalb von 12–36 h.',
      },
      {
        text: 'Bei Hypophyseninsuffizienz wird Hydrokortison gegeben.',
        correct: true,
        explanation: 'Perioperativ substituiert.',
      },
    ],
  },
  {
    id: 'nc-mtf-15',
    type: 'mtf',
    stem: 'Zu Natriumstörungen nach neurochirurgischen Eingriffen:',
    items: [
      {
        text: 'Diabetes insipidus: Polyurie mit niedriger Urinosmolalität und steigendem Natrium.',
        correct: true,
        explanation: 'Behandlung mit Desmopressin.',
      },
      {
        text: 'SIADH: Hyponatriämie mit konzentriertem Urin und Euvolämie.',
        correct: true,
        explanation: 'Behandlung mit Flüssigkeitsrestriktion.',
      },
      {
        text: 'Zerebraler Salzverlust: Hyponatriämie mit Hypovolämie.',
        correct: true,
        explanation: 'Volumen und Natrium ersetzen.',
      },
      {
        text: 'Beim zerebralen Salzverlust ist Flüssigkeitsrestriktion die Therapie der Wahl.',
        correct: false,
        explanation: 'Sie verschlimmert Hypovolämie und Ischämie.',
      },
      {
        text: 'Eine chronische Hyponatriämie wird möglichst rasch korrigiert.',
        correct: false,
        explanation: 'Zu schnelle Korrektur riskiert eine osmotische Demyelinisierung.',
      },
    ],
  },
  {
    id: 'nc-sba-1',
    type: 'sba',
    stem: 'Ein Patient mit MAD 75 mmHg hat einen ICP von 25 mmHg. Wie hoch ist der zerebrale Perfusionsdruck?',
    options: ['50 mmHg', '100 mmHg', '25 mmHg', '75 mmHg', '60 mmHg'],
    answer: 0,
    explanation: 'CPP = MAD − ICP = 75 − 25 = 50 mmHg; das liegt unter dem Ziel von 60–70 mmHg.',
  },
  {
    id: 'nc-sba-2',
    type: 'sba',
    stem: 'Während einer Kraniotomie wegen Glioblastom unter Sevofluran 1,5 MAC ist das Gehirn prall. paCO₂ 42 mmHg, MAD 85 mmHg, SpO₂ 99 %. Welche Maßnahme ist zuerst sinnvoll?',
    options: [
      'Auf Propofol umstellen und Sevofluran beenden',
      'Hyperventilation auf paCO₂ 25 mmHg',
      'Nitroglycerin zur Blutdrucksenkung',
      'Glukose 5 % infundieren',
      'PEEP auf 15 cmH₂O erhöhen',
    ],
    answer: 0,
    explanation:
      'Hohe Volatila-Dosen dilatieren die Hirngefäße; die Umstellung auf eine TIVA senkt CBV und ICP. Zusätzlich Normokapnie, Kopflage, Osmotherapie.',
  },
  {
    id: 'nc-sba-3',
    type: 'sba',
    stem: 'Zwei Tage nach transsphenoidaler Hypophysenresektion hat eine Patientin eine Urinmenge von 400 ml/h, Serumnatrium 151 mmol/l, Urinosmolalität 120 mosmol/kg. Was ist die wahrscheinlichste Diagnose?',
    options: [
      'Zentraler Diabetes insipidus',
      'SIADH',
      'Zerebrales Salzverlustsyndrom',
      'Osmotische Diurese durch Mannit',
      'Nebenniereninsuffizienz',
    ],
    answer: 0,
    explanation: 'Polyurie mit verdünntem Urin und Hypernatriämie: ADH-Mangel. Therapie mit Desmopressin.',
  },
  {
    id: 'nc-sba-4',
    type: 'sba',
    stem: 'Eine Patientin mit SAB Hunt und Hess 2 soll zum Clipping eingeleitet werden. Welche Maßnahme ist am wichtigsten?',
    options: [
      'Blutdruckspitzen bei Laryngoskopie durch ausreichende Narkosetiefe verhindern',
      'Mannit vor Duraeröffnung',
      'Hyperventilation auf paCO₂ 25 mmHg vor der Kraniotomie',
      'Kontrollierte Hypotension auf MAD 50 mmHg',
      'Lachgas zur Narkoseaufrechterhaltung',
    ],
    answer: 0,
    explanation: 'Der transmurale Druck bestimmt das Rupturrisiko; Spitzen bei Laryngoskopie und Pinning werden vermieden.',
  },
  {
    id: 'nc-sba-5',
    type: 'sba',
    stem: 'Acht Tage nach SAB entwickelt ein Patient Hyponatriämie (126 mmol/l), Hypotension, steigende Urinmenge und Urinnatrium 110 mmol/l. Welche Therapie ist richtig?',
    options: [
      'Isotone oder hypertone Kochsalzlösung und Volumenersatz',
      'Flüssigkeitsrestriktion auf 800 ml/d',
      'Desmopressin',
      'Furosemid allein',
      'Tolvaptan',
    ],
    answer: 0,
    explanation: 'Hyponatriämie mit Hypovolämie und Natriurese spricht für Salzverlust; Restriktion verschlimmert den Vasospasmus.',
  },
  {
    id: 'an-mtf-reflexe',
    type: 'mtf',
    stem: 'Zu Reflexen mit Hirnnervenbeteiligung:',
    items: [
      { text: 'Die Afferenz des okulokardialen Reflexes verläuft über den N. trigeminus.', correct: true, explanation: 'Über V1 zum sensiblen Trigeminuskern.' },
      { text: 'Die Efferenz des okulokardialen Reflexes verläuft über den N. facialis.', correct: false, explanation: 'Die Efferenz ist der N. vagus.' },
      { text: 'Der Karotissinusreflex hat seine Afferenz im N. glossopharyngeus.', correct: true, explanation: 'Über den Sinusnerv (Hering) zum IX. Hirnnerv.' },
      { text: 'Der Laryngospasmus wird afferent über den N. laryngeus superior ausgelöst.', correct: true, explanation: 'Reize an der supraglottischen Schleimhaut bei flacher Narkose.' },
      { text: 'Der okulokardiale Reflex verstärkt sich bei wiederholter Auslösung.', correct: false, explanation: 'Er ermüdet typischerweise bei wiederholtem Zug.' },
    ],
  },
  {
    id: 'neuro-mtf-rueckenmark',
    type: 'mtf',
    stem: 'Zur akuten Rückenmarkverletzung:',
    items: [
      { text: 'Der neurogene Schock tritt nur bei Läsionen oberhalb von Th6 auf.', correct: true, explanation: 'Erst dort fällt die sympathische Efferenz für Gefäßtonus und Herz aus; tiefere Läsionen verursachen keinen neurogenen Schock.' },
      { text: 'Typisch sind Hypotonie mit warmer Peripherie und Bradykardie.', correct: true, explanation: 'Das unterscheidet ihn vom hypovolämen Schock mit kalter Peripherie und Tachykardie.' },
      { text: 'Succinylcholin ist in den ersten 24 Stunden nach dem Trauma kontraindiziert.', correct: false, explanation: 'In den ersten 24 Stunden ist es noch sicher; die Hochregulation extrajunktionaler Rezeptoren beginnt nach 24 bis 48 Stunden und hält Monate an.' },
      { text: 'Der spinale Schock endet mit der Rückkehr des Bulbocavernosus-Reflexes.', correct: true, explanation: 'Erst dann lässt sich das bleibende neurologische Defizit einschätzen.' },
      { text: 'Hochdosierte Kortikosteroide verbessern die Prognose und werden empfohlen.', correct: false, explanation: 'Sie werden nach heutigem Stand nicht mehr empfohlen; der Schaden durch Infektionen und Hyperglykämie überwiegt.' },
    ],
  },
  {
    id: 'neuro-sba-neurogener-schock',
    type: 'sba',
    stem: 'Ein Patient mit frischer Verletzung bei C6 ist hypoton (MAP 55 mmHg), bradykard (46/min) und peripher warm. Er hat bereits 2 Liter Kristalloid erhalten. Was ist der nächste Schritt?',
    options: [
      'Weitere 2 Liter Kristalloid',
      'Noradrenalin beginnen und den MAP auf 85 bis 90 mmHg anheben',
      'Atropin und abwarten',
      'Methylprednisolon nach dem NASCIS-Schema',
      'Dobutamin, da eine myokardiale Pumpschwäche vorliegt',
    ],
    answer: 1,
    explanation:
      'Beim neurogenen Schock fehlt der Gefäßtonus; weitere Volumengaben führen in das Lungenödem, ohne ihn zu ersetzen. Noradrenalin deckt die vasokonstriktorische und die chronotrope Komponente ab. Empfohlen wird ein MAP von 85 bis 90 mmHg für fünf bis sieben Tage. Hochdosierte Steroide sind verlassen, eine Pumpschwäche liegt nicht vor.',
  },
  {
    id: 'neuro-mtf-neuromonitoring',
    type: 'mtf',
    stem: 'Zum intraoperativen Neuromonitoring bei Wirbelsäuleneingriffen:',
    items: [
      { text: 'Motorisch evozierte Potenziale werden durch volatile Anästhetika stärker gedämpft als somatosensorisch evozierte.', correct: true, explanation: 'Die synaptische Übertragung im Vorderhorn ist besonders empfindlich; schon 0,5 MAC dämpfen erheblich.' },
      { text: 'Lachgas ist bei Neuromonitoring unproblematisch.', correct: false, explanation: 'Es dämpft überproportional und wird deshalb vermieden.' },
      { text: 'Eine fortgesetzte Relaxierung beeinflusst die MEP nicht, weil das Signal zentral entsteht.', correct: false, explanation: 'Abgeleitet wird die muskuläre Antwort; jede Blockade dämpft sie unmittelbar.' },
      { text: 'Bei einem Amplitudenabfall werden zuerst Narkose, Blutdruck, Temperatur und Hämoglobin geprüft.', correct: true, explanation: 'Erst wenn alle anästhesiologischen Ursachen ausgeschlossen sind, ist das Signal ein chirurgisches.' },
      { text: 'Die Standardführung ist eine TIVA mit Propofol und Remifentanil.', correct: true, explanation: 'Dazu kein Lachgas und eine Relaxierung nur zur Intubation.' },
    ],
  },
  {
    id: 'neuro-mtf-epilepsiechirurgie',
    type: 'mtf',
    stem: 'Zur Anästhesie bei Epilepsiechirurgie:',
    items: [
      { text: 'Die antiepileptische Dauertherapie wird am Morgen des Eingriffs pausiert.', correct: false, explanation: 'Sie wird fortgeführt, auch am Operationstag; ein Entzug provoziert Anfälle.' },
      { text: 'Benzodiazepine unterdrücken die Elektrokortikographie besonders stark.', correct: true, explanation: 'Deshalb werden sie ganz vermieden; volatile Anästhetika bleiben unter 0,5 MAC, Propofol wird 15 bis 20 min vor der Ableitung reduziert.' },
      { text: 'Etomidat und Methohexital können epileptiforme Entladungen aktivieren.', correct: true, explanation: 'In niedriger Dosis werden sie gelegentlich gezielt dafür eingesetzt, ebenso Alfentanil.' },
      { text: 'Unter Phenytoin-Dauertherapie wirkt Rocuronium länger als üblich.', correct: false, explanation: 'Es wirkt kürzer und schwächer: Enzyminduktion plus Hochregulation der Acetylcholinrezeptoren. Dosierung nach Relaxometrie.' },
    ],
  },
  {
    id: 'neuro-sba-dbs',
    type: 'sba',
    stem: 'Bei einer tiefen Hirnstimulation mit Mikroelektrodenableitung am Parkinsonpatienten – was trifft zu?',
    options: [
      'Die Antiparkinsonmedikation wird fortgeführt, um die Atemmechanik zu schonen',
      'Propofol in Sedierungsdosis stört die Ableitung weniger als Dexmedetomidin',
      'Die Medikation wird pausiert; der Patient liegt in seiner schlechtesten Phase auf dem Tisch, der Atemweg ist durch den Rahmen schwer zugänglich',
      'Eine Allgemeinanästhesie mit Relaxierung ist das Standardverfahren',
      'Die venöse Luftembolie spielt keine Rolle, weil der Kopf flach liegt',
    ],
    answer: 2,
    explanation:
      'Die Medikation wird für die Testung von Rigor und Tremor pausiert, sodass Steifigkeit, Schluckstörung und eingeschränkte Atemmechanik ausgeprägt sind. Der stereotaktische Rahmen erschwert den Zugang zum Atemweg, weshalb ein Plan samt Rahmenschlüssel bereitliegen muss. Dexmedetomidin stört die Ableitung in niedriger Dosis weniger als Propofol, und der erhöhte Kopf bedeutet Luftemboliegefahr.',
  },
]

export default questions
