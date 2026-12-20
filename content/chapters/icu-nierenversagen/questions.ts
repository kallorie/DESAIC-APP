import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'nv-mtf-1',
    type: 'mtf',
    stem: 'Zur akuten Nierenschädigung auf der Intensivstation:',
    items: [
      {
        text: 'Die Letalität ist im Rahmen eines Multiorganversagens deutlich höher als bei isoliertem Nierenversagen.',
        correct: true,
        explanation: 'Die Grunderkrankung bestimmt die Prognose.',
      },
      {
        text: 'Prärenale Ursachen sind am häufigsten.',
        correct: true,
        explanation: 'Etwa 70 % der Fälle.',
      },
      {
        text: 'Schon kleine Kreatininanstiege sind mit erhöhter Letalität verbunden.',
        correct: true,
        explanation: 'Auch bei späterer Erholung.',
      },
      {
        text: 'Nach überlebtem Nierenversagen bleibt die Mehrheit der zuvor Nierengesunden dialysepflichtig.',
        correct: false,
        explanation: 'Die meisten erholen sich teilweise oder vollständig.',
      },
      {
        text: 'Ein überstandenes Nierenversagen erhöht das Risiko einer chronischen Nierenerkrankung.',
        correct: true,
        explanation: 'Auch bei leichten Formen.',
      },
    ],
  },
  {
    id: 'nv-mtf-2',
    type: 'mtf',
    stem: 'Zur Diagnostik der akuten Nierenschädigung:',
    items: [
      {
        text: 'Kreatinin steigt erst, wenn die GFR um mehr als etwa die Hälfte gefallen ist.',
        correct: true,
        explanation: 'Und mit Verzögerung.',
      },
      {
        text: 'Eine plötzliche Anurie ist zunächst auf einen verlegten Katheter zu prüfen.',
        correct: true,
        explanation: 'Einfachste Ursache zuerst.',
      },
      {
        text: 'Alle Patienten mit Nierenversagen sind oligurisch.',
        correct: false,
        explanation: 'Ein Teil ist normo- oder polyurisch.',
      },
      {
        text: 'Die Sonographie schließt eine postrenale Ursache aus.',
        correct: true,
        explanation: 'Gestaute Nierenbecken, volle Blase.',
      },
      {
        text: 'Die fraktionelle Natriumexkretion bleibt unter Schleifendiuretika voll aussagekräftig.',
        correct: false,
        explanation: 'Sie ist unter Diuretika eingeschränkt beurteilbar.',
      },
    ],
  },
  {
    id: 'nv-mtf-3',
    type: 'mtf',
    stem: 'Zu Komplikationen der akuten Nierenschädigung:',
    items: [
      {
        text: 'Hyperkaliämie kann lebensbedrohliche Rhythmusstörungen auslösen.',
        correct: true,
        explanation: 'Besonders bei Oligurie.',
      },
      {
        text: 'Es entsteht typischerweise eine metabolische Alkalose.',
        correct: false,
        explanation: 'Es entsteht eine metabolische Azidose.',
      },
      {
        text: 'Urämie kann eine Perikarditis verursachen.',
        correct: true,
        explanation: 'Klassische Indikation zur Dialyse.',
      },
      {
        text: 'Die Thrombozytenfunktion ist bei Urämie gestört.',
        correct: true,
        explanation: 'Blutungsneigung.',
      },
      {
        text: 'In der polyurischen Phase drohen Kalium- und Wasserverluste.',
        correct: true,
        explanation: 'Bilanz und Elektrolyte engmaschig kontrollieren.',
      },
    ],
  },
  {
    id: 'nv-mtf-4',
    type: 'mtf',
    stem: 'Zur konservativen Therapie:',
    items: [
      {
        text: 'Ein ausreichender Perfusionsdruck ist Grundlage der Therapie.',
        correct: true,
        explanation: 'Bei Hypertonikern eher höher als 65 mmHg.',
      },
      {
        text: 'Eine stark positive Flüssigkeitsbilanz verbessert die Nierenerholung.',
        correct: false,
        explanation: 'Überwässerung verschlechtert die Prognose.',
      },
      {
        text: 'Hydroxyethylstärke ist bei kritisch Kranken zu vermeiden.',
        correct: true,
        explanation: 'Sie erhöht den Bedarf an Nierenersatz.',
      },
      {
        text: 'Balancierte Kristalloide werden großen Mengen 0,9 % NaCl vorgezogen.',
        correct: true,
        explanation: 'Weniger hyperchlorämische Azidose.',
      },
      {
        text: 'Noradrenalin ist bei Vasodilatation zur Sicherung des Perfusionsdrucks geeignet.',
        correct: true,
        explanation: 'Vasopressor der Wahl.',
      },
    ],
  },
  {
    id: 'nv-mtf-5',
    type: 'mtf',
    stem: 'Zu Medikamenten bei akuter Nierenschädigung:',
    items: [
      {
        text: 'Dopamin in Nierendosis verhindert ein akutes Nierenversagen.',
        correct: false,
        explanation: 'Kein renoprotektiver Effekt in Studien.',
      },
      {
        text: 'Furosemid verbessert die Prognose des akuten Nierenversagens.',
        correct: false,
        explanation: 'Es eignet sich nur zur Volumenkontrolle.',
      },
      {
        text: 'Mannit kann die Entwicklung eines Nierenversagens fördern.',
        correct: true,
        explanation: 'Hochdosiert kritisch zu bewerten.',
      },
      {
        text: 'Acetylcystein wird zur Prophylaxe nicht empfohlen.',
        correct: true,
        explanation: 'Uneinheitliche Datenlage.',
      },
      {
        text: 'Aminoglykoside und Vancomycin werden nach Spiegel dosiert.',
        correct: true,
        explanation: 'Nephrotoxisch und renal eliminiert.',
      },
    ],
  },
  {
    id: 'nv-mtf-6',
    type: 'mtf',
    stem: 'Zu den Notfallindikationen der Nierenersatztherapie:',
    items: [
      {
        text: 'Eine therapierefraktäre metabolische Azidose ist eine Indikation.',
        correct: true,
        explanation: 'A in AEIOU.',
      },
      {
        text: 'Eine Hyperkaliämie mit EKG-Veränderungen ist eine Indikation.',
        correct: true,
        explanation: 'E in AEIOU.',
      },
      {
        text: 'Eine Lithiumintoxikation kann eine Dialyse erfordern.',
        correct: true,
        explanation: 'Lithium ist dialysierbar.',
      },
      {
        text: 'Ein Kreatinin von 2,5 mg/dl allein ist eine Notfallindikation.',
        correct: false,
        explanation: 'Komplikationen, nicht Einzelwerte, entscheiden.',
      },
      {
        text: 'Eine urämische Perikarditis ist eine Indikation.',
        correct: true,
        explanation: 'U in AEIOU.',
      },
    ],
  },
  {
    id: 'nv-mtf-7',
    type: 'mtf',
    stem: 'Zum Zeitpunkt der Nierenersatztherapie:',
    items: [
      {
        text: 'Ein früher, rein stadienbasierter Beginn senkte in großen Studien die Letalität.',
        correct: false,
        explanation: 'Kein Überlebensvorteil.',
      },
      {
        text: 'Unter einer verzögerten Strategie benötigte ein Teil der Patienten keinen Nierenersatz.',
        correct: true,
        explanation: 'Die Niere erholte sich.',
      },
      {
        text: 'Insulin-Glukose senkt das Kalium dauerhaft.',
        correct: false,
        explanation: 'Nur vorübergehend durch Verschiebung nach intrazellulär.',
      },
      {
        text: 'Kalziumgabe stabilisiert das Myokard bei Hyperkaliämie.',
        correct: true,
        explanation: 'Ohne das Kalium zu senken.',
      },
      {
        text: 'Ein deutlicher spontaner Urinfluss spricht für einen erfolgreichen Auslassversuch.',
        correct: true,
        explanation: 'Prädiktor der Erholung.',
      },
    ],
  },
  {
    id: 'nv-mtf-8',
    type: 'mtf',
    stem: 'Zu Diffusion und Konvektion:',
    items: [
      {
        text: 'Diffusion ist für kleine Moleküle wie Harnstoff und Kalium sehr effektiv.',
        correct: true,
        explanation: 'Entlang des Konzentrationsgefälles.',
      },
      {
        text: 'Konvektion entfernt auch mittelgroße Moleküle.',
        correct: true,
        explanation: 'Solvent drag.',
      },
      {
        text: 'Bei der Hämodialyse fließt das Dialysat im Gleichstrom mit dem Blut.',
        correct: false,
        explanation: 'Im Gegenstrom, um das Gefälle zu erhalten.',
      },
      {
        text: 'Bei der Hämofiltration wird das Ultrafiltrat durch eine Substitutionslösung ersetzt.',
        correct: true,
        explanation: 'Bis auf den Nettoentzug.',
      },
      {
        text: 'Der Siebkoeffizient beschreibt, wie gut ein Stoff durch die Membran tritt.',
        correct: true,
        explanation: '1 bedeutet ungehinderten Durchtritt.',
      },
    ],
  },
  {
    id: 'nv-mtf-9',
    type: 'mtf',
    stem: 'Zu kontinuierlichen und intermittierenden Verfahren:',
    items: [
      {
        text: 'Kontinuierliche Verfahren sind kreislaufschonender.',
        correct: true,
        explanation: 'Langsamer, gleichmäßiger Entzug.',
      },
      {
        text: 'Bei erhöhtem Hirndruck ist die intermittierende Hämodialyse das Verfahren der Wahl.',
        correct: false,
        explanation: 'Sie kann den ICP steigern und ist kontraindiziert.',
      },
      {
        text: 'Die intermittierende Hämodialyse ist bei bedrohlicher Hyperkaliämie am effektivsten.',
        correct: true,
        explanation: 'Höchste Clearance kleiner Moleküle.',
      },
      {
        text: 'Kontinuierliche Verfahren senken nachweislich die Letalität gegenüber intermittierenden.',
        correct: false,
        explanation: 'Metaanalysen zeigen keinen Unterschied.',
      },
      {
        text: 'Hybridverfahren laufen über etwa 8–16 h.',
        correct: true,
        explanation: 'Verlängerte tägliche Dialyse.',
      },
    ],
  },
  {
    id: 'nv-mtf-10',
    type: 'mtf',
    stem: 'Zur Dosis kontinuierlicher Verfahren:',
    items: [
      {
        text: 'Empfohlen ist eine erreichte Effluentdosis von 20–25 ml/kg/h.',
        correct: true,
        explanation: 'Nach KDIGO.',
      },
      {
        text: 'Höhere Dosen um 40 ml/kg/h verbesserten das Überleben.',
        correct: false,
        explanation: 'Große Studien zeigten keinen Vorteil.',
      },
      {
        text: 'Unterbrechungen vermindern die tatsächlich erreichte Dosis.',
        correct: true,
        explanation: 'Deshalb wird etwas mehr verordnet.',
      },
      {
        text: 'Prädilution steigert die Effizienz gegenüber Postdilution.',
        correct: false,
        explanation: 'Sie verdünnt das Blut und senkt die Effizienz.',
      },
      {
        text: 'Hohe Dosen fördern Hypophosphatämie und Medikamentenverluste.',
        correct: true,
        explanation: 'Ein Grund gegen Übertherapie.',
      },
    ],
  },
  {
    id: 'nv-mtf-11',
    type: 'mtf',
    stem: 'Zu Filtrationsfraktion und Gefäßzugang:',
    items: [
      {
        text: 'Eine hohe Filtrationsfraktion bei Postdilution fördert die Filterthrombose.',
        correct: true,
        explanation: 'Durch Hämokonzentration.',
      },
      {
        text: 'Die Filtrationsfraktion sollte unter etwa 20–25 % liegen.',
        correct: true,
        explanation: 'Bei Postdilution.',
      },
      {
        text: 'Ein höherer Blutfluss senkt die Filtrationsfraktion.',
        correct: true,
        explanation: 'Der Plasmafluss steigt.',
      },
      {
        text: 'Die V. subclavia ist der bevorzugte Zugang für Dialysekatheter.',
        correct: false,
        explanation: 'Sie wird wegen Stenosegefahr gemieden.',
      },
      {
        text: 'Die rechte V. jugularis interna ist ein bevorzugter Zugang.',
        correct: true,
        explanation: 'Gerader Verlauf.',
      },
    ],
  },
  {
    id: 'nv-mtf-12',
    type: 'mtf',
    stem: 'Zur regionalen Citratantikoagulation:',
    items: [
      {
        text: 'Citrat bindet ionisiertes Kalzium im extrakorporalen Kreislauf.',
        correct: true,
        explanation: 'Kalzium ist Gerinnungskofaktor.',
      },
      {
        text: 'Das postfilter ionisierte Kalzium soll etwa 0,25–0,35 mmol/l betragen.',
        correct: true,
        explanation: 'Zielbereich der Antikoagulation.',
      },
      {
        text: 'Citrat verursacht häufiger eine HIT als Heparin.',
        correct: false,
        explanation: 'Citrat verursacht keine HIT.',
      },
      {
        text: 'Citrat wird überwiegend in der Leber zu Bikarbonat verstoffwechselt.',
        correct: true,
        explanation: 'Daher weniger Puffer in den Lösungen.',
      },
      {
        text: 'Citrat verlängert im Vergleich mit Heparin die Filterlaufzeit.',
        correct: true,
        explanation: 'Und verursacht weniger Blutungen.',
      },
    ],
  },
  {
    id: 'nv-mtf-13',
    type: 'mtf',
    stem: 'Zur Citratakkumulation:',
    items: [
      {
        text: 'Sie tritt bevorzugt bei Leberversagen und schwerem Schock auf.',
        correct: true,
        explanation: 'Gestörter Abbau.',
      },
      {
        text: 'Typisch ist ein Verhältnis von Gesamt- zu ionisiertem Kalzium über etwa 2,5.',
        correct: true,
        explanation: 'Gebundenes Kalzium kehrt zurück.',
      },
      {
        text: 'Das ionisierte Kalzium steigt dabei an.',
        correct: false,
        explanation: 'Es fällt trotz Substitution.',
      },
      {
        text: 'Es entsteht eine metabolische Azidose mit erhöhter Anionenlücke.',
        correct: true,
        explanation: 'Citrat wird nicht zu Bikarbonat umgesetzt.',
      },
      {
        text: 'Behandelt wird durch Reduktion oder Pause der Citratzufuhr.',
        correct: true,
        explanation: 'Und Kalziumersatz.',
      },
    ],
  },
  {
    id: 'nv-mtf-14',
    type: 'mtf',
    stem: 'Zur Rhabdomyolyse:',
    items: [
      {
        text: 'Myoglobin präzipitiert bevorzugt im sauren Urin.',
        correct: true,
        explanation: 'Zylinderbildung bei pH unter 6.',
      },
      {
        text: 'Typisch sind Hyperkaliämie und Hyperphosphatämie.',
        correct: true,
        explanation: 'Aus zerfallender Muskulatur.',
      },
      {
        text: 'Der Teststreifen ist negativ für Blut.',
        correct: false,
        explanation: 'Er ist positiv, das Sediment zeigt keine Erythrozyten.',
      },
      {
        text: 'Frühe großzügige Kristalloidgabe ist zentral.',
        correct: true,
        explanation: 'Hohe Diurese anstreben.',
      },
      {
        text: 'Eine asymptomatische Hypokalzämie wird in der Frühphase immer aggressiv ausgeglichen.',
        correct: false,
        explanation: 'Kalzium verlagert sich später zurück.',
      },
    ],
  },
  {
    id: 'nv-mtf-15',
    type: 'mtf',
    stem: 'Zu besonderen Formen der akuten Nierenschädigung:',
    items: [
      {
        text: 'Isotone Hydrierung ist bei Risikopatienten die Prophylaxe der kontrastmittelassoziierten AKI.',
        correct: true,
        explanation: 'Nephrotoxine pausieren.',
      },
      {
        text: 'Eine prophylaktische Hämodialyse nach Kontrastmittel ist sinnvoll.',
        correct: false,
        explanation: 'Ohne Nutzen.',
      },
      {
        text: 'Ein Blasendruck über 20 mmHg mit Organversagen spricht für ein abdominelles Kompartmentsyndrom.',
        correct: true,
        explanation: 'Entlastung erforderlich.',
      },
      {
        text: 'Das hepatorenale Syndrom wird mit Albumin und Terlipressin behandelt.',
        correct: true,
        explanation: 'Definitiv durch Transplantation.',
      },
      {
        text: 'Stark proteingebundene Substanzen sind gut dialysierbar.',
        correct: false,
        explanation: 'Gering proteingebundene, wasserlösliche Substanzen sind dialysierbar.',
      },
    ],
  },
  {
    id: 'nv-sba-1',
    type: 'sba',
    stem: 'Ein septischer Patient unter CVVHD mit Citratantikoagulation entwickelt ein Leberversagen. Das systemische ionisierte Kalzium fällt trotz steigender Substitution auf 0,9 mmol/l, das Gesamtkalzium beträgt 2,6 mmol/l, die Anionenlücke steigt. Was ist am wahrscheinlichsten?',
    options: ['Zu niedrige Citratdosis', 'Citratakkumulation', 'Hyperparathyreoidismus', 'Filterthrombose', 'Hypoalbuminämie'],
    answer: 1,
    explanation:
      'Die Ca-Ratio beträgt etwa 2,9 und liegt über 2,5. Bei gestörtem Citratabbau steigt das gebundene Kalzium, das ionisierte fällt, und es entsteht eine Azidose mit erhöhter Anionenlücke.',
  },
  {
    id: 'nv-sba-2',
    type: 'sba',
    stem: 'Ein Patient mit schwerem Schädel-Hirn-Trauma und erhöhtem ICP benötigt eine Nierenersatztherapie. Welches Verfahren ist am ehesten geeignet?',
    options: [
      'Intermittierende Hämodialyse über 4 h',
      'Kontinuierliches venovenöses Verfahren',
      'Peritonealdialyse',
      'Ultrafiltration ohne Substitution',
      'Keine Nierenersatztherapie möglich',
    ],
    answer: 1,
    explanation:
      'Rasche Osmolalitätsverschiebungen unter intermittierender Dialyse können den Hirndruck steigern. Kontinuierliche Verfahren entziehen gleichmäßig.',
  },
  {
    id: 'nv-sba-3',
    type: 'sba',
    stem: 'Ein 80 kg schwerer Patient erhält CVVH mit 2 000 ml/h Postdilution und 100 ml/h Nettoentzug; durch Untersuchungen ruht das Verfahren 4 h täglich. Welche Dosis wird etwa erreicht?',
    options: ['etwa 15 ml/kg/h', 'etwa 22 ml/kg/h', 'etwa 26 ml/kg/h', 'etwa 30 ml/kg/h', 'etwa 35 ml/kg/h'],
    answer: 1,
    explanation: '2 100 ml/h durch 80 kg ergeben etwa 26 ml/kg/h verordnet; über 20 von 24 h werden etwa 22 ml/kg/h erreicht.',
  },
  {
    id: 'nv-sba-4',
    type: 'sba',
    stem: 'Welche Maßnahme senkt die Wahrscheinlichkeit einer akuten Nierenschädigung beim kritisch Kranken nachweislich?',
    options: ['Dopamin 2 µg/kg/min', 'Furosemid als Dauerinfusion', 'Vermeiden von Hydroxyethylstärke', 'Mannit 20 %', 'Acetylcystein'],
    answer: 2,
    explanation:
      'HES erhöht bei kritisch Kranken den Bedarf an Nierenersatz. Dopamin, Furosemid, Mannit und Acetylcystein schützen die Niere nicht.',
  },
  {
    id: 'nv-sba-5',
    type: 'sba',
    stem: 'Nach einer langen Operation in Steinschnittlage zeigt ein Patient braunen Urin, CK 40 000 U/l, Kalium 5,9 mmol/l. Was ist die wichtigste Erstmaßnahme?',
    options: [
      'Sofortige Hämodialyse',
      'Großzügige Kristalloidgabe mit dem Ziel hoher Diurese',
      'Kalzium bis zur Normokalzämie',
      'Flüssigkeitsrestriktion',
      'Furosemid ohne Volumengabe',
    ],
    answer: 1,
    explanation:
      'Bei Rhabdomyolyse steht die frühe Volumentherapie mit hoher Urinausscheidung im Vordergrund; Kompartmente werden geprüft, Kalium überwacht. Dialyse bei refraktären Komplikationen.',
  },
  {
    id: 'nv-mtf-16',
    type: 'mtf',
    stem: 'Zum hepatorenalen Syndrom:',
    items: [
      {
        text: 'Die Niere ist morphologisch gesund; das Versagen ist funktionell.',
        correct: true,
        explanation: 'Deshalb erholt sich die Nierenfunktion nach einer Lebertransplantation bei den meisten Empfängern wieder.',
      },
      {
        text: 'Am Anfang steht die splanchnische Vasodilatation durch Stickstoffmonoxid.',
        correct: true,
        explanation: 'Das effektive arterielle Volumen fällt, Sympathikus und Renin-Angiotensin-System verengen daraufhin die Nierengefäße.',
      },
      {
        text: 'Ein Urin-Natrium über 40 mmol/l stützt die Diagnose.',
        correct: false,
        explanation: 'Wie beim prärenalen Versagen liegt es unter 20 mmol/l; ein hoher Wert spricht für eine akute Tubulusnekrose.',
      },
      {
        text: 'Terlipressin wird stets zusammen mit Albumin gegeben.',
        correct: true,
        explanation: 'Albumin füllt das effektive Volumen auf; die Kombination kehrt das Nierenversagen in etwa 40 Prozent der Fälle um.',
      },
      {
        text: 'Die Nierenersatztherapie behebt die Ursache.',
        correct: false,
        explanation: 'Sie überbrückt bis zur Erholung der Leber oder zur Transplantation; heilend ist allein die Lebertransplantation.',
      },
    ],
  },
  {
    id: 'nv-mtf-17',
    type: 'mtf',
    stem: 'Zur Dosierung von Antiinfektiva unter kontinuierlicher Nierenersatztherapie:',
    items: [
      {
        text: 'Der Siebkoeffizient entspricht näherungsweise dem ungebundenen Anteil der Substanz.',
        correct: true,
        explanation: 'Nur der freie Anteil passiert die Membran; Meropenem mit 2 Prozent Bindung wird fast vollständig gesiebt.',
      },
      {
        text: 'Die Ladedosis wird wie die Erhaltungsdosis reduziert.',
        correct: false,
        explanation: 'Sie richtet sich allein nach dem Verteilungsvolumen, das beim septischen Patienten eher vergrößert ist, und wird nie reduziert.',
      },
      {
        text: 'Eine Effluentdosis von 25 ml/kg/h ersetzt bei 80 kg etwa 33 ml/min Clearance.',
        correct: true,
        explanation: '25 × 80 = 2.000 ml/h, geteilt durch 60 ergibt rund 33 ml/min; das entspricht einer mittelgradig eingeschränkten Nierenfunktion.',
      },
      {
        text: 'Betalaktame werden in der Einzeldosis gesenkt statt verlängert infundiert.',
        correct: false,
        explanation: 'Sie wirken zeitabhängig: Entscheidend ist die Zeit über der minimalen Hemmkonzentration, deshalb Infusion über drei bis vier Stunden.',
      },
      {
        text: 'Ein großes Verteilungsvolumen schützt eine Substanz vor der Entfernung durch das Verfahren.',
        correct: true,
        explanation: 'Ciprofloxacin mit 2,5 l/kg liegt überwiegend im Gewebe; der extrakorporale Anteil an der Gesamtelimination bleibt klein.',
      },
    ],
  },
  {
    id: 'nv-sba-6',
    type: 'sba',
    stem: 'Ein Patient mit Zirrhose und Aszites hat ein Kreatinin von 2,4 mg/dl. Urin-Natrium 12 mmol/l, Sediment unauffällig, kein Schock, keine nephrotoxische Substanz. Was ist der nächste Schritt?',
    options: [
      'Diuretika pausieren und zwei Tage Albumin 1 g/kg/d geben',
      'Sofort Terlipressin beginnen',
      'Nierenersatztherapie beginnen',
      'Furosemid steigern, weil der Aszites die Niere komprimiert',
    ],
    answer: 0,
    explanation:
      'Das hepatorenale Syndrom ist eine Ausschlussdiagnose; die Laborwerte sind von einem prärenalen Versagen nicht zu unterscheiden. Erst wenn das Kreatinin nach zwei Tagen Albumin ohne Diuretika oben bleibt, ist die Diagnose gestellt und Terlipressin angezeigt. Diuretika zu steigern würde das effektive Volumen weiter senken.',
  },
  {
    id: 'nv-sba-7',
    type: 'sba',
    stem: 'Ein 80 kg schwerer Patient mit Sepsis erhält eine kontinuierliche Nierenersatztherapie mit 25 ml/kg/h. Wie wird Meropenem dosiert?',
    options: [
      '1 g alle 8 h, möglichst als verlängerte Infusion',
      '500 mg alle 24 h wie bei dialysepflichtiger Niereninsuffizienz',
      '1 g einmal täglich',
      '2 g alle 8 h, weil das Verfahren die Substanz vollständig entfernt',
    ],
    answer: 0,
    explanation:
      'Das Verfahren ersetzt hier rund 33 ml/min Clearance; Meropenem ist kaum eiweißgebunden und wird gut gesiebt. Nach der Tabelle für Dialysepflicht zu dosieren, führt beim septischen Patienten zu Spiegeln unterhalb der minimalen Hemmkonzentration. Weil die Wirkung zeitabhängig ist, wird über drei Stunden infundiert statt die Dosis zu erhöhen.',
  },
]

export default questions
