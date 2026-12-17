import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'ha-mtf-1',
    type: 'mtf',
    stem: 'Zum geteilten Atemweg in HNO und MKG:',
    items: [
      {
        text: 'Diskonnektion und Tubusdislokation werden oft spät bemerkt.',
        correct: true,
        explanation: 'Kopf ist für das Anästhesieteam schwer zugänglich.',
      },
      {
        text: 'Kapnographie und Druckalarme sind besonders wichtig.',
        correct: true,
        explanation: 'Früherkennung von Diskonnektion und Abknicken.',
      },
      {
        text: 'Eine Rachentamponade wird dokumentiert und vor der Extubation entfernt.',
        correct: true,
        explanation: 'Vergessene Tamponaden verlegen den Atemweg.',
      },
      {
        text: 'RAE-Tuben sind für den geteilten Atemweg ungeeignet.',
        correct: false,
        explanation: 'Sie führen den Schlauch aus dem Operationsfeld.',
      },
      {
        text: 'Die flexible Larynxmaske schützt den Larynx vor Blut aus dem Nasen-Rachen-Raum.',
        correct: true,
        explanation: 'Verbreitet bei Adenotomie und Nasenchirurgie.',
      },
    ],
  },
  {
    id: 'ha-mtf-2',
    type: 'mtf',
    stem: 'Zur nasotrachealen Intubation:',
    items: [
      {
        text: 'Sie erlaubt bei Kieferchirurgie die Beurteilung der Okklusion.',
        correct: true,
        explanation: 'Mund bleibt frei für den Operateur.',
      },
      {
        text: 'Le-Fort-III-Frakturen sind eine Kontraindikation.',
        correct: true,
        explanation: 'Gefahr der intrakraniellen Fehllage.',
      },
      {
        text: 'Abschwellende Nasentropfen vermindern Nasenbluten.',
        correct: true,
        explanation: 'Vasokonstriktion der Schleimhaut.',
      },
      {
        text: 'Schwere Gerinnungsstörungen sind unbedenklich.',
        correct: false,
        explanation: 'Gefahr massiver Epistaxis.',
      },
      {
        text: 'Die Magill-Zange hilft, die Tubusspitze in den Larynx zu führen.',
        correct: true,
        explanation: 'Unter direkter Laryngoskopie.',
      },
    ],
  },
  {
    id: 'ha-mtf-3',
    type: 'mtf',
    stem: 'Nach Kieferchirurgie mit mandibulo-maxillärer Fixierung:',
    items: [
      {
        text: 'Extubiert wird erst beim wachen Patienten mit Schutzreflexen.',
        correct: true,
        explanation: 'Mund ist verschlossen.',
      },
      {
        text: 'Ein Werkzeug zum Lösen der Fixierung liegt am Bett.',
        correct: true,
        explanation: 'Für Erbrechen oder Atemwegsnot.',
      },
      {
        text: 'PONV-Prophylaxe ist entbehrlich.',
        correct: false,
        explanation: 'Erbrechen gegen den verschlossenen Mund führt zur Aspiration.',
      },
      {
        text: 'Schwellungen von Zunge und Mundboden können den Atemweg verzögert verlegen.',
        correct: true,
        explanation: 'Stunden nach dem Eingriff.',
      },
      {
        text: 'Eine submentale Intubation ist eine Alternative zum nasalen Tubus.',
        correct: true,
        explanation: 'Tubus wird durch den Mundboden ausgeleitet.',
      },
    ],
  },
  {
    id: 'ha-mtf-4',
    type: 'mtf',
    stem: 'Zur Prävention eines Atemwegsbrands bei Laserchirurgie:',
    items: [
      {
        text: 'Die FiO₂ wird so niedrig wie möglich gewählt.',
        correct: true,
        explanation: 'Ziel etwa 0,3, nach Zwißler höchstens 0,4.',
      },
      {
        text: 'Lachgas ist als Trägergas geeignet.',
        correct: false,
        explanation: 'Es unterhält die Verbrennung.',
      },
      {
        text: 'Der Cuff wird mit gefärbter Kochsalzlösung geblockt.',
        correct: true,
        explanation: 'Perforation wird sichtbar, Wasser absorbiert Energie.',
      },
      {
        text: 'Feuchte Kompressen decken den Cuff ab.',
        correct: true,
        explanation: 'Schutz vor direkter Laserenergie.',
      },
      {
        text: 'Laserresistente Tuben machen einen Brand unmöglich.',
        correct: false,
        explanation: 'Der Cuff bleibt verletzlich.',
      },
    ],
  },
  {
    id: 'ha-mtf-5',
    type: 'mtf',
    stem: 'Bei einem Tubusbrand:',
    items: [
      {
        text: 'Laser und Gaszufuhr werden sofort gestoppt.',
        correct: true,
        explanation: 'Oxidationsmittel und Zündquelle entfernen.',
      },
      {
        text: 'Der Tubus wird entfernt.',
        correct: true,
        explanation: 'Brennendes Material aus dem Atemweg.',
      },
      {
        text: 'Brennendes Material wird mit Kochsalz gelöscht.',
        correct: true,
        explanation: 'In den Rachen gießen.',
      },
      {
        text: 'Danach wird mit reinem Sauerstoff weiter über den brennenden Tubus beatmet.',
        correct: false,
        explanation: 'Erst Tubus entfernen, Brand löschen.',
      },
      {
        text: 'Eine Bronchoskopie beurteilt das Ausmaß der Schädigung.',
        correct: true,
        explanation: 'Und entfernt Fremdmaterial.',
      },
    ],
  },
  {
    id: 'ha-mtf-6',
    type: 'mtf',
    stem: 'Zur Jetventilation bei Mikrolaryngoskopie:',
    items: [
      {
        text: 'Hochfrequenz-Jetventilation arbeitet mit etwa 100–150 Atemzügen pro Minute.',
        correct: true,
        explanation: '1,5–2,5 Hz.',
      },
      {
        text: 'Freier Gasabfluss ist Voraussetzung.',
        correct: true,
        explanation: 'Sonst Barotrauma.',
      },
      {
        text: 'Endexspiratorisches CO₂ ist verlässlich messbar.',
        correct: false,
        explanation: 'BGA oder transkutane Messung nötig.',
      },
      {
        text: 'Die transtracheale Jetventilation hat die höchste Komplikationsrate.',
        correct: true,
        explanation: 'Pneumothorax, Mediastinalemphysem.',
      },
      {
        text: 'Die Narkose wird meist intravenös geführt.',
        correct: true,
        explanation: 'Keine verlässliche Zufuhr volatiler Anästhetika.',
      },
    ],
  },
  {
    id: 'ha-mtf-7',
    type: 'mtf',
    stem: 'Zur Nachblutung nach Tonsillektomie:',
    items: [
      {
        text: 'Späte Blutungen treten typischerweise um den 5.–7. Tag auf.',
        correct: true,
        explanation: 'Lösung der Fibrinbeläge.',
      },
      {
        text: 'Der Blutverlust wird leicht unterschätzt.',
        correct: true,
        explanation: 'Blut wird verschluckt.',
      },
      {
        text: 'Der Patient gilt als nüchtern, wenn er 6 h nichts gegessen hat.',
        correct: false,
        explanation: 'Blut im Magen: nicht nüchtern.',
      },
      {
        text: 'Volumen wird vor der Einleitung gegeben.',
        correct: true,
        explanation: 'Sonst Kreislaufstillstand bei Einleitung möglich.',
      },
      {
        text: 'Zwei funktionierende Sauger werden bereitgehalten.',
        correct: true,
        explanation: 'Unübersichtliche Sicht durch Blut.',
      },
    ],
  },
  {
    id: 'ha-mtf-8',
    type: 'mtf',
    stem: 'Zur Epiglottitis und zu tiefen Halsabszessen:',
    items: [
      {
        text: 'Der Patient wird in seiner bevorzugten Position belassen.',
        correct: true,
        explanation: 'Oft sitzend und vorgebeugt.',
      },
      {
        text: 'Eine Inspektion des Rachens mit Spatel ist vor der Narkose obligat.',
        correct: false,
        explanation: 'Kann eine komplette Obstruktion auslösen.',
      },
      {
        text: 'Die Einleitung erfolgt im Operationssaal mit Tracheotomiebereitschaft.',
        correct: true,
        explanation: 'HNO-Chirurg anwesend.',
      },
      {
        text: 'Eine Kieferklemme löst sich in Narkose immer.',
        correct: false,
        explanation: 'Bei Abszess oft mechanisch fixiert.',
      },
      {
        text: 'Bei Kindern mit Epiglottitis wird die Spontanatmung erhalten.',
        correct: true,
        explanation: 'Inhalationseinleitung.',
      },
    ],
  },
  {
    id: 'ha-mtf-9',
    type: 'mtf',
    stem: 'Zu obstruierenden Tumoren der oberen Atemwege:',
    items: [
      {
        text: 'Nach Relaxierung kann der Kehlkopfeingang vollständig verlegt werden.',
        correct: true,
        explanation: 'Tonus hält den Atemweg offen.',
      },
      {
        text: 'Die wache flexible Intubation ist ein Verfahren der Wahl.',
        correct: true,
        explanation: 'Spontanatmung bleibt erhalten.',
      },
      {
        text: 'Eine wache Tracheotomie in Lokalanästhesie kommt in Betracht.',
        correct: true,
        explanation: 'Bei hochgradiger Stenose.',
      },
      {
        text: 'Endoskopiebefunde sind für die Planung ohne Bedeutung.',
        correct: false,
        explanation: 'Sie zeigen Lage und Ausmaß der Stenose.',
      },
      {
        text: 'Nach Bestrahlung ist eine Koniotomie oft erschwert.',
        correct: true,
        explanation: 'Starres, fibrosiertes Gewebe.',
      },
    ],
  },
  {
    id: 'ha-mtf-10',
    type: 'mtf',
    stem: 'Zum Augeninnendruck:',
    items: [
      {
        text: 'Normal sind etwa 10–21 mmHg.',
        correct: true,
        explanation: 'Mit zirkadianen Schwankungen.',
      },
      {
        text: 'Husten und Pressen können ihn auf über 40 mmHg steigern.',
        correct: true,
        explanation: 'Venöse Stauung.',
      },
      {
        text: 'Hyperkapnie senkt den Augeninnendruck.',
        correct: false,
        explanation: 'Sie erweitert Aderhautgefäße und steigert ihn.',
      },
      {
        text: 'Propofol senkt den Augeninnendruck.',
        correct: true,
        explanation: 'Wie fast alle Anästhetika.',
      },
      {
        text: 'Succinylcholin steigert ihn vorübergehend um bis zu 8 mmHg.',
        correct: true,
        explanation: 'Präkurarisierung verhindert das nicht sicher.',
      },
    ],
  },
  {
    id: 'ha-mtf-11',
    type: 'mtf',
    stem: 'Zum okulokardialen Reflex:',
    items: [
      {
        text: 'Die Afferenz verläuft über den N. trigeminus.',
        correct: true,
        explanation: 'N. ophthalmicus.',
      },
      {
        text: 'Die Efferenz verläuft über den N. vagus.',
        correct: true,
        explanation: 'Bradykardie.',
      },
      {
        text: 'Typischer Auslöser ist Zug am M. rectus medialis.',
        correct: true,
        explanation: 'Schieloperation.',
      },
      {
        text: 'Der Reflex verstärkt sich bei wiederholtem Reiz.',
        correct: false,
        explanation: 'Er ermüdet.',
      },
      {
        text: 'Erste Maßnahme ist die Beendigung des Reizes.',
        correct: true,
        explanation: 'Dann Narkose vertiefen, ggf. Atropin.',
      },
    ],
  },
  {
    id: 'ha-mtf-12',
    type: 'mtf',
    stem: 'Zu intraokularen Gasen und Lachgas:',
    items: [
      {
        text: 'Lachgas diffundiert schneller in die Gasblase als Stickstoff heraus.',
        correct: true,
        explanation: 'Höhere Blutlöslichkeit.',
      },
      {
        text: 'Die Gasblase dehnt sich aus und der Augeninnendruck steigt.',
        correct: true,
        explanation: 'Gefahr für die Netzhautperfusion.',
      },
      {
        text: 'Lachgas wird mindestens 15 min vor der Gasinjektion beendet.',
        correct: true,
        explanation: 'Oder ganz vermieden.',
      },
      {
        text: 'Perfluorpropan verbleibt kürzer im Auge als Luft.',
        correct: false,
        explanation: 'Es verbleibt wochenlang.',
      },
      {
        text: 'Solange Gas im Auge ist, bleibt Lachgas bei weiteren Narkosen kontraindiziert.',
        correct: true,
        explanation: 'Patienten tragen oft ein Armband.',
      },
    ],
  },
  {
    id: 'ha-mtf-13',
    type: 'mtf',
    stem: 'Zur Retrobulbäranästhesie:',
    items: [
      {
        text: 'Das Lokalanästhetikum wird in den Muskelkonus injiziert.',
        correct: true,
        explanation: 'Hinter dem Bulbus.',
      },
      {
        text: 'Sie erzeugt Analgesie und Akinesie.',
        correct: true,
        explanation: 'Gute Operationsbedingungen.',
      },
      {
        text: 'Eine Hirnstammanästhesie ist durch Ausbreitung entlang der Optikusscheide möglich.',
        correct: true,
        explanation: 'Apnoe, Bewusstlosigkeit.',
      },
      {
        text: 'Die häufigste Komplikation ist die Bulbusperforation.',
        correct: false,
        explanation: 'Die retrobulbäre Blutung ist häufiger.',
      },
      {
        text: 'Ein langes, myopes Auge erhöht das Perforationsrisiko.',
        correct: true,
        explanation: 'Größere Achsenlänge.',
      },
    ],
  },
  {
    id: 'ha-mtf-14',
    type: 'mtf',
    stem: 'Zu Peribulbär-, Sub-Tenon- und topischer Anästhesie:',
    items: [
      {
        text: 'Der Peribulbärblock wird außerhalb des Muskelkonus gesetzt.',
        correct: true,
        explanation: 'Größeres Volumen.',
      },
      {
        text: 'Der Sub-Tenon-Block verwendet eine stumpfe Kanüle.',
        correct: true,
        explanation: 'Geringes Risiko.',
      },
      {
        text: 'Unter Antikoagulation wird der Retrobulbärblock bevorzugt.',
        correct: false,
        explanation: 'Sub-Tenon oder topisch bevorzugt.',
      },
      {
        text: 'Topische Anästhesie erzeugt keine Akinesie.',
        correct: true,
        explanation: 'Kooperation nötig.',
      },
      {
        text: 'Bindehautblutungen sind beim Sub-Tenon-Block häufig.',
        correct: true,
        explanation: 'Harmlose Nebenwirkung.',
      },
    ],
  },
  {
    id: 'ha-mtf-15',
    type: 'mtf',
    stem: 'Zur offenen Augenverletzung:',
    items: [
      {
        text: 'Ein Anstieg des Augeninnendrucks wird vermieden.',
        correct: true,
        explanation: 'Sonst Austritt von Augeninhalt.',
      },
      {
        text: 'Rocuronium ermöglicht eine Ileuseinleitung ohne Druckanstieg durch Succinylcholin.',
        correct: true,
        explanation: 'Antagonisierbar mit Sugammadex.',
      },
      {
        text: 'Succinylcholin ist absolut kontraindiziert.',
        correct: false,
        explanation: 'Bei tiefer Narkose vertretbar, wenn nötig.',
      },
      {
        text: 'Etomidat wird wegen möglicher Myoklonien gemieden.',
        correct: true,
        explanation: 'Muskelkontraktionen erhöhen den Druck.',
      },
      {
        text: 'Begleitverletzungen von Schädel und Mittelgesicht werden ausgeschlossen.',
        correct: true,
        explanation: 'Vor der Narkose.',
      },
    ],
  },
  {
    id: 'ha-sba-1',
    type: 'sba',
    stem: 'Ein 30-jähriger Patient mit Le-Fort-II-Fraktur benötigt eine Unterkieferosteosynthese mit Kontrolle der Okklusion. Welcher Atemweg ist am besten geeignet?',
    options: ['Nasotrachealer Tubus', 'Submentale Intubation', 'Larynxmaske', 'Maskenbeatmung'],
    answer: 1,
    explanation: 'Nasaler Weg kontraindiziert, oraler Tubus stört die Okklusion.',
  },
  {
    id: 'ha-sba-2',
    type: 'sba',
    stem: 'Während einer Laserresektion am Larynx flammt es im Rachen auf. Was ist der erste Schritt?',
    options: [
      'FiO₂ auf 1,0 erhöhen',
      'Beatmung und Gaszufuhr stoppen und Tubus entfernen',
      'Cuff entblocken und weiterbeatmen',
      'Kortikosteroide geben',
    ],
    answer: 1,
    explanation: 'Oxidationsmittel und Brennstoff entfernen.',
  },
  {
    id: 'ha-sba-3',
    type: 'sba',
    stem: 'Ein Kind blutet am 6. Tag nach Tonsillektomie und ist tachykard. Welche Maßnahme hat vor der Einleitung Vorrang?',
    options: [
      'Prämedikation mit Midazolam',
      'Volumentherapie über sichere Zugänge',
      'Maskeneinleitung mit Sevofluran',
      'Gabe von Metoclopramid',
    ],
    answer: 1,
    explanation: 'Hypovolämie führt sonst zum Kreislaufstillstand bei Einleitung.',
  },
  {
    id: 'ha-sba-4',
    type: 'sba',
    stem: 'Bei einer Schieloperation fällt die Herzfrequenz plötzlich auf 35/min. Was ist die erste Maßnahme?',
    options: ['Adrenalin i.v.', 'Operateur bittet, den Zug am Muskel zu beenden', 'Schrittmacher anlegen', 'Narkose abflachen'],
    answer: 1,
    explanation: 'Reiz beenden, dann Narkose vertiefen und ggf. Atropin.',
  },
  {
    id: 'ha-sba-5',
    type: 'sba',
    stem: 'Ein Patient hatte vor 10 Tagen eine Vitrektomie mit C₃F₈-Tamponade und braucht eine Appendektomie. Welches Gas wird vermieden?',
    options: ['Sevofluran', 'Desfluran', 'Lachgas', 'Sauerstoff'],
    answer: 2,
    explanation: 'Lachgas dehnt die Gasblase aus.',
  },
  {
    id: 'ha-mtf-16',
    type: 'mtf',
    stem: 'Zur Adenotomie und Tonsillektomie im Kindesalter:',
    items: [
      {
        text: 'Nach jeder Bewegung am Mundsperrer wird die Tubuslage kontrolliert.',
        correct: true,
        explanation: 'Der Spatel kann den Tubus sowohl endobronchial vorschieben als auch aus der Trachea ziehen; beides bleibt am abgedeckten Kopf sonst unbemerkt.',
      },
      {
        text: 'Vor jeder Tonsillektomie wird routinemäßig ein Gerinnungslabor bestimmt.',
        correct: false,
        explanation: 'Ohne anamnestische Hinweise auf eine Blutungsneigung ist die Bestimmung entbehrlich; die Blutungsanamnese ist aussagekräftiger als Quick und PTT.',
      },
      {
        text: 'Dexamethason ist bei Kindern zur Tonsillektomie unbedenklich zur Prophylaxe von Übelkeit und Erbrechen.',
        correct: false,
        explanation: 'Eine Studie musste vorzeitig abgebrochen werden, weil schon die niedrigste Dosis die Rate an Nachblutungen erhöhte; die Autoren empfehlen in dieser Gruppe den Verzicht.',
      },
      {
        text: 'Die Rate an postoperativer Übelkeit und Erbrechen erreicht bis zu 81 Prozent.',
        correct: true,
        explanation: 'Trigeminale und glossopharyngeale Afferenzen sowie verschlucktes Blut lösen sie aus; Ondansetron 0,1 mg/kg ist wirksamer als Metoclopramid.',
      },
      {
        text: 'Bei kleinen Kindern wird heute eher tonsillotomiert als tonsillektomiert.',
        correct: true,
        explanation: 'Nach vollständiger Entfernung traten gehäuft letale Nachblutungen in häuslicher Umgebung auf; die Teilentfernung unter Erhalt der Kapsel blutet seltener nach.',
      },
    ],
  },
  {
    id: 'ha-mtf-17',
    type: 'mtf',
    stem: 'Zu Lachgas bei Eingriffen am Mittelohr:',
    items: [
      {
        text: 'Lachgas strömt schneller in das Mittelohr, als Stickstoff es verlässt.',
        correct: true,
        explanation: 'Der höhere Blut-Gas-Verteilungskoeffizient macht den Austausch einseitig; bei verschlossener Tube steigt der Druck in 30 Minuten auf etwa 375 mmHg.',
      },
      {
        text: 'Die Tuba Eustachii entlüftet physiologisch ab einem Druck von etwa 200 bis 300 mmHg.',
        correct: true,
        explanation: 'Dieser Schutz versagt bei Otitis media, Sinusitis, Atemwegsinfekt, großen Adenoiden und nach Ohroperationen, also gerade bei den operierten Patienten.',
      },
      {
        text: 'Nach dem Abstellen von Lachgas normalisiert sich der Mittelohrdruck binnen weniger Minuten.',
        correct: false,
        explanation: 'Es entsteht umgekehrt über etwa 75 Minuten ein Unterdruck bis −285 mmHg, der eine Trommelfellplastik abheben kann.',
      },
      {
        text: 'Auch bei einer Folgenarkose bis vier Wochen nach Tympanoplastik wird Lachgas gemieden.',
        correct: true,
        explanation: 'Die Plastik ist in dieser Zeit noch nicht belastbar, sodass erneute Druckschwankungen das Operationsergebnis gefährden.',
      },
      {
        text: 'Eine fortgesetzte Relaxierung ist bei Fazialismonitoring unproblematisch.',
        correct: false,
        explanation: 'Die Muskelantwort fällt dann aus und eine Nervenläsion bleibt unbemerkt; Bewegungen werden stattdessen über eine ausreichende Narkosetiefe verhindert.',
      },
    ],
  },
  {
    id: 'ha-sba-6',
    type: 'sba',
    stem: 'Ein dreijähriges Kind mit schwerer obstruktiver Schlafapnoe kommt zur Adenotonsillektomie. Welches Vorgehen zur Analgesie ist am ehesten richtig?',
    options: [
      'Codein als Saft zur postoperativen Analgesie zu Hause',
      'Opioide in verminderter Dosis titrieren, Paracetamol ausschöpfen und über Nacht mit Pulsoxymetrie überwachen',
      'Morphin in üblicher Dosis nach Körpergewicht, ambulante Entlassung',
      'Vollständiger Verzicht auf Analgetika wegen der Atemdepression',
    ],
    answer: 1,
    explanation: 'Chronische nächtliche Hypoxämie steigert die Empfindlichkeit der Atemzentren für Opioide, weshalb vorsichtig titriert und stationär überwacht wird. Codein ist bei Kindern nach Adenotonsillektomie verboten, da schnelle Metabolisierer sehr hohe Morphinspiegel bilden. Übliche Morphindosen mit ambulanter Entlassung sind gefährlich, ein völliger Verzicht auf Analgesie ist weder nötig noch vertretbar.',
  },
  {
    id: 'ha-sba-7',
    type: 'sba',
    stem: 'Bei einer Tympanoplastik soll aus Gründen der Steuerbarkeit Lachgas eingesetzt werden. Welches Vorgehen ist am ehesten vertretbar?',
    options: [
      'Lachgas 70 Volumenprozent bis zum Hautverschluss',
      'Höchstens 50 Volumenprozent und Abstellen 15 min vor Verschluss des Mittelohrs',
      'Lachgas nur in den letzten 15 min des Eingriffs',
      'Lachgas unbegrenzt, sofern die Tube durchgängig ist',
    ],
    answer: 1,
    explanation: 'Wird auf Lachgas nicht verzichtet, begrenzt man den Anteil auf höchstens 50 Volumenprozent und stellt es 15 Minuten vor dem Verschluss ab, damit sich der Druck vor dem Einbringen der Plastik ausgleicht. Hohe Anteile bis zum Schluss und eine Gabe erst am Ende erzeugen gerade im kritischen Moment Druckschwankungen; die Durchgängigkeit der Tube lässt sich intraoperativ nicht sichern.',
  },
]

export default questions
