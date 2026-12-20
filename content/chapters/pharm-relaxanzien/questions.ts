import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'nmb-mtf-1',
    type: 'mtf',
    stem: 'Zur Sicherheitsreserve der Endplatte und den Messgrößen des Monitorings:',
    items: [
      {
        text: 'Die Einzelzuckung fällt erst ab einer Rezeptorbesetzung von etwa 75 %.',
        correct: true,
        explanation: 'Das Acetylcholin wird im Überschuss freigesetzt; erst darüber wird die Übertragung unsicher.',
      },
      {
        text: 'Eine volle Einzelzuckung schließt eine Restblockade aus.',
        correct: false,
        explanation: 'Bei voller Einzelzuckung liegt die TOF-Ratio oft erst bei 0,6 bis 0,7.',
      },
      {
        text: 'Der Fade entsteht durch Blockade präsynaptischer Rezeptoren.',
        correct: true,
        explanation: 'Sie steuern die Nachlieferung aus dem Reservepool; ohne sie wird jede weitere Antwort kleiner.',
      },
      {
        text: 'Die depolarisierende Blockade zeigt in der Phase I einen deutlichen Fade.',
        correct: false,
        explanation: 'In der Phase I sind alle vier Antworten gleich klein; ein Fade spricht für den Übergang in die Phase II.',
      },
      {
        text: 'Die ED95 ist die Dosis, die die Einzelzuckung um 95 % senkt.',
        correct: true,
        explanation: 'Die Intubationsdosis liegt beim Zwei- bis Dreifachen davon.',
      },
    ],
  },
  {
    id: 'nmb-mtf-2',
    type: 'mtf',
    stem: 'Zu Succinylcholin:',
    items: [
      {
        text: 'Die Wirkdauer wird durch die Plasmacholinesterase bestimmt, die am Wirkort selbst nicht vorkommt.',
        correct: true,
        explanation: 'Die Wirkung endet durch Abfließen aus dem synaptischen Spalt und anschließenden Abbau im Plasma.',
      },
      {
        text: 'Die Dibucainzahl misst die Menge der Plasmacholinesterase.',
        correct: false,
        explanation: 'Sie beschreibt die Beschaffenheit des Enzyms; eine Lebererkrankung senkt die Menge bei normaler Dibucainzahl.',
      },
      {
        text: 'Bei Querschnittlähmung seit mehreren Wochen droht eine gefährliche Hyperkaliämie.',
        correct: true,
        explanation: 'Extrajunktionale Rezeptoren sind hochreguliert; Kalium strömt aus der ganzen Muskelmembran.',
      },
      {
        text: 'Ein Phase-II-Block entsteht typischerweise nach einer einzigen Dosis von 1 mg/kg.',
        correct: false,
        explanation: 'Er tritt nach etwa 3 bis 5 mg/kg insgesamt auf, also nach wiederholter Gabe oder Infusion.',
      },
      {
        text: 'Succinylcholin kann eine maligne Hyperthermie auslösen.',
        correct: true,
        explanation: 'Es ist neben den volatilen Anästhetika die zweite Triggersubstanz.',
      },
    ],
  },
  {
    id: 'nmb-mtf-3',
    type: 'mtf',
    stem: 'Zu den nichtdepolarisierenden Substanzen:',
    items: [
      {
        text: 'Cisatracurium zerfällt durch die Hofmann-Elimination unabhängig von Leber und Niere.',
        correct: true,
        explanation: 'Deshalb ist es die Substanz der Wahl beim Organversagen.',
      },
      {
        text: 'Vecuronium hat einen aktiven, renal ausgeschiedenen Metaboliten.',
        correct: true,
        explanation: '3-Desacetylvecuronium kann die Blockade beim Nierenversagen tagelang verlängern.',
      },
      {
        text: 'Rocuronium schlägt schneller an als Vecuronium, weil es stärker wirksam ist.',
        correct: false,
        explanation: 'Es ist umgekehrt: Rocuronium ist schwächer, es müssen mehr Moleküle gegeben werden, und das beschleunigt den Ausgleich zur Endplatte.',
      },
      {
        text: 'Atracurium kann bei schneller Injektion Histamin freisetzen.',
        correct: true,
        explanation: 'Cisatracurium als Einzelisomer tut dies in klinischen Dosen nicht.',
      },
      {
        text: 'Mivacurium wird wie Atracurium durch Hofmann-Elimination abgebaut.',
        correct: false,
        explanation: 'Mivacurium wird von der Plasmacholinesterase abgebaut und ist beim Enzymmangel verlängert.',
      },
    ],
  },
  {
    id: 'nmb-mtf-4',
    type: 'mtf',
    stem: 'Zum neuromuskulären Monitoring nach den Leitlinien von 2023:',
    items: [
      {
        text: 'Gemessen werden soll am M. adductor pollicis, nicht an den Augenmuskeln.',
        correct: true,
        explanation: 'Der Augenmuskel erholt sich früher und täuscht eine Erholung vor.',
      },
      {
        text: 'Ein Fade ist von Hand verlässlich erst ab einer Ratio unter etwa 0,4 zu tasten.',
        correct: true,
        explanation: 'Der klinisch bedeutsame Bereich zwischen 0,4 und 0,9 bleibt der Hand verborgen.',
      },
      {
        text: 'Kopfheben über fünf Sekunden belegt eine ausreichende Erholung.',
        correct: false,
        explanation: 'Es gelingt bereits bei einer Ratio um 0,5 bis 0,6.',
      },
      {
        text: 'Die Post-Tetanic Count gibt Auskunft, solange der TOF keine Antwort zeigt.',
        correct: true,
        explanation: 'Sie schätzt ab, wie weit die erste TOF-Antwort noch entfernt ist.',
      },
      {
        text: 'Vier sichtbare TOF-Antworten bedeuten eine TOF-Ratio über 0,9.',
        correct: false,
        explanation: 'Die vierte Antwort erscheint lange vor dem Anstieg der Ratio.',
      },
    ],
  },
  {
    id: 'nmb-mtf-5',
    type: 'mtf',
    stem: 'Zur Antagonisierung:',
    items: [
      {
        text: 'Neostigmin hat eine Wirkobergrenze, weil die Esterase irgendwann vollständig gehemmt ist.',
        correct: true,
        explanation: 'Darüber hinaus bringt eine höhere Dosis keine weitere Erholung, wohl aber mehr muskarinerge Wirkung.',
      },
      {
        text: 'Sugammadex wirkt unabhängig von der Blockadetiefe, solange die Dosis zur vorhandenen Menge passt.',
        correct: true,
        explanation: 'Es bindet das Molekül selbst; entscheidend ist die Bindungsreserve, nicht der gemessene Effekt.',
      },
      {
        text: 'Sugammadex hebt auch eine Blockade mit Cisatracurium auf.',
        correct: false,
        explanation: 'Es bindet nur Aminosteroide; Benzylisochinoline haben keine passende Struktur.',
      },
      {
        text: 'Nach 1,2 mg/kg Rocuronium genügen 4 mg/kg Sugammadex zur sofortigen Aufhebung.',
        correct: false,
        explanation: 'Für die sofortige Aufhebung sind 16 mg/kg nötig, weil die gesamte Menge gebunden werden muss.',
      },
      {
        text: 'Neostigmin erfordert die gleichzeitige Gabe eines Anticholinergikums.',
        correct: true,
        explanation: 'Sonst drohen Bradykardie, Speichelfluss und Bronchokonstriktion.',
      },
    ],
  },
  {
    id: 'nmb-mtf-6',
    type: 'mtf',
    stem: 'Zu besonderen Situationen:',
    items: [
      {
        text: 'Magnesium verstärkt die nichtdepolarisierende Blockade.',
        correct: true,
        explanation: 'Es hemmt den präsynaptischen Kalziumeinstrom und damit die Freisetzung von Acetylcholin.',
      },
      {
        text: 'Bei Myasthenia gravis sind nichtdepolarisierende Substanzen stark verstärkt wirksam.',
        correct: true,
        explanation: 'Die Zahl funktionsfähiger Rezeptoren ist vermindert, die Sicherheitsreserve aufgebraucht.',
      },
      {
        text: 'Nichtdepolarisierende Relaxanzien werden beim Adipösen nach dem tatsächlichen Körpergewicht dosiert.',
        correct: false,
        explanation: 'Sie sind hydrophil; dosiert wird nach dem Idealgewicht. Sugammadex dagegen nach dem tatsächlichen Gewicht.',
      },
      {
        text: 'Hypothermie verlangsamt auch die Hofmann-Elimination.',
        correct: true,
        explanation: 'Der spontane Zerfall ist temperatur- und pH-abhängig.',
      },
      {
        text: 'Bei Niereninsuffizienz ist Cisatracurium deutlich verlängert wirksam.',
        correct: false,
        explanation: 'Der Abbau ist organunabhängig; betroffen sind vor allem Pancuronium und Vecuronium.',
      },
    ],
  },
  {
    id: 'nmb-sba-1',
    type: 'sba',
    stem: 'Nach einer Operation zeigt der quantitative Relaxometer am Daumen vier Antworten und eine TOF-Ratio von 0,45. Der Patient hebt den Kopf fünf Sekunden lang. Was ist richtig?',
    options: [
      'Die Extubation ist möglich, da die klinische Prüfung bestanden ist.',
      'Es liegt eine Restblockade vor; antagonisieren und erneut messen.',
      'Die Ratio ist bei vier Antworten nicht verwertbar.',
      'Neostigmin ist kontraindiziert, da bereits vier Antworten vorliegen.',
      'Ein Wechsel auf den M. orbicularis oculi klärt die Situation.',
    ],
    answer: 1,
    explanation:
      'Eine Ratio unter 0,9 ist definitionsgemäß eine Restblockade, auch wenn die klinische Prüfung gelingt; Kopfheben gelingt bereits ab etwa 0,5. Bei flacher Blockade ist Neostigmin eine mögliche Wahl, Sugammadex die schnellere. Danach wird erneut gemessen.',
  },
  {
    id: 'nmb-sba-2',
    type: 'sba',
    stem: 'Fünf Minuten nach 1,2 mg/kg Rocuronium zur Blitzeinleitung gelingt weder die Intubation noch die Beatmung. Welche Dosis Sugammadex ist richtig?',
    options: [
      '2 mg/kg',
      '4 mg/kg',
      '8 mg/kg',
      '16 mg/kg',
      'Sugammadex ist hier wirkungslos, es muss abgewartet werden.',
    ],
    answer: 3,
    explanation:
      'Die sofortige Aufhebung nach 1,2 mg/kg Rocuronium erfordert 16 mg/kg, weil nahezu die gesamte gegebene Menge gebunden werden muss. Die Spontanatmung kehrt dann innerhalb weniger Minuten zurück, was die Blockade löst, nicht aber das zugrunde liegende Atemwegsproblem.',
  },
  {
    id: 'nmb-sba-3',
    type: 'sba',
    stem: 'Ein Patient mit dialysepflichtiger Niereninsuffizienz benötigt eine zweistündige Relaxierung. Welche Substanz ist am besten geeignet?',
    options: [
      'Pancuronium',
      'Vecuronium',
      'Cisatracurium',
      'Mivacurium',
      'Succinylcholin als Infusion',
    ],
    answer: 2,
    explanation:
      'Cisatracurium zerfällt durch die Hofmann-Elimination organunabhängig und ist damit beim Nierenversagen die sichere Wahl. Pancuronium und Vecuronium sind deutlich verlängert, Mivacurium ist zu kurz wirksam, und eine Succinylcholininfusion führt zum Phase-II-Block.',
  },
  {
    id: 'nmb-mtf-7',
    type: 'mtf',
    stem: 'Zum Anschlag der Muskelrelaxanzien:',
    items: [
      {
        text: 'Substanzen mit niedriger Wirkstärke schlagen schneller an.',
        correct: true,
        explanation: 'Die größere Molekülzahl baut den Konzentrationsgradienten zur Endplatte rascher auf; Rocuronium ist etwa sechsmal schwächer als Vecuronium und deshalb schneller.',
      },
      {
        text: 'Eine Verdopplung der Dosis verkürzt den Anschlag und verlängert die Wirkdauer.',
        correct: true,
        explanation: 'Beides folgt aus dem höheren Gradienten und der längeren Zeit bis zum Unterschreiten der Wirkschwelle; Rocuronium 1,2 mg/kg wirkt gut eine Stunde.',
      },
      {
        text: 'Das Zwerchfell ist empfindlicher als der Daumenadduktor.',
        correct: false,
        explanation: 'Es ist etwa anderthalbfach resistenter, wird aber wegen der besseren Durchblutung früher blockiert und erholt sich auch früher.',
      },
      {
        text: 'Priming verkürzt den Anschlag um etwa 30 bis 60 Sekunden.',
        correct: true,
        explanation: 'Die Vordosis besetzt einen Teil der Rezeptorreserve; der Gewinn wird mit Doppelbildern, Schluckstörung und Luftnot beim wachen Patienten bezahlt.',
      },
      {
        text: 'Die Präkurarisierung senkt den Succinylcholinbedarf.',
        correct: false,
        explanation: 'Sie erhöht ihn um etwa die Hälfte, weil Rezeptoren bereits blockiert sind, und verlängert zugleich den Anschlag.',
      },
    ],
  },
  {
    id: 'nmb-mtf-8',
    type: 'mtf',
    stem: 'Zur Relaxierung in Schwangerschaft und Stillzeit:',
    items: [
      {
        text: 'Muskelrelaxanzien sind kaum plazentagängig.',
        correct: true,
        explanation: 'Als quartäre Ammoniumverbindungen sind sie bei jedem pH geladen; der Nabelschnur-Mutter-Quotient liegt bei etwa 0,1 bis 0,2.',
      },
      {
        text: 'Die Plasmacholinesterase fällt in der Schwangerschaft um etwa ein Viertel.',
        correct: true,
        explanation: 'Sie bleibt bis in die erste Woche nach der Geburt vermindert; wegen der großen Enzymreserve verlängert sich Succinylcholin nur um ein bis zwei Minuten.',
      },
      {
        text: 'Magnesium erfordert eine höhere Dosis der nichtdepolarisierenden Relaxanzien.',
        correct: false,
        explanation: 'Umgekehrt: Magnesium hemmt den präsynaptischen Kalziumeinstrom, verstärkt die Blockade und erfordert eine Dosisreduktion unter Relaxometrie.',
      },
      {
        text: 'Die Dosis von Succinylcholin bleibt unter Magnesium unverändert.',
        correct: true,
        explanation: 'Magnesium beeinflusst die Dauerdepolarisation nicht in gleicher Weise wie die kompetitive Blockade.',
      },
      {
        text: 'Nach einer Allgemeinanästhesie mit Relaxans ist eine Stillpause von 24 Stunden einzuhalten.',
        correct: false,
        explanation: 'Relaxanzien gehen kaum in die Milch über und werden oral nicht resorbiert; gestillt werden darf, sobald die Mutter wach und orientiert ist.',
      },
    ],
  },
  {
    id: 'nmb-sba-4',
    type: 'sba',
    stem: 'Für eine Blitzeinleitung soll schnell und sicher relaxiert werden. Was ist heute das gängige Vorgehen, wenn Succinylcholin vermieden werden soll?',
    options: [
      'Rocuronium 1,2 mg/kg, mit Sugammadex 16 mg/kg als Ausweg',
      'Rocuronium 0,06 mg/kg als Vordosis, drei Minuten später 0,54 mg/kg',
      'Rocuronium 0,6 mg/kg nach Präkurarisierung mit Atracurium',
      'Cisatracurium 0,3 mg/kg wegen der organunabhängigen Elimination',
    ],
    answer: 0,
    explanation:
      'Das Vierfache der ED95 erreicht nach rund 60 Sekunden Intubationsbedingungen, die denen nach Succinylcholin nicht unterlegen sind; die lange Wirkdauer ist seit Sugammadex 16 mg/kg beherrschbar. Priming und Präkurarisierung gefährden den noch wachen Patienten und kaufen nur Sekunden. Cisatracurium schlägt wegen seiner hohen Wirkstärke besonders langsam an.',
  },
  {
    id: 'nmb-sba-5',
    type: 'sba',
    stem: 'Eine Patientin mit schwerer Präeklampsie erhält Magnesium und muss für eine Sectio allgemein anästhesiert werden. Was gilt?',
    options: [
      'Die Dosis der nichtdepolarisierenden Relaxanzien wird reduziert, die von Succinylcholin nicht',
      'Beide Substanzgruppen werden in reduzierter Dosis gegeben',
      'Magnesium verkürzt die Wirkung der nichtdepolarisierenden Relaxanzien',
      'Das Magnesium wird vor der Einleitung abgesetzt, um die Blockade berechenbar zu halten',
    ],
    answer: 0,
    explanation:
      'Magnesium hemmt den präsynaptischen Kalziumeinstrom und senkt die Empfindlichkeit der Endplatte: Die kompetitive Blockade wird verstärkt und die Erholung zieht sich hin, weshalb die Dosis sinkt und jede Nachdosierung nach Relaxometrie erfolgt. Die Dauerdepolarisation durch Succinylcholin wird nicht in gleicher Weise beeinflusst. Das Magnesium bleibt, weil es die Eklampsie verhindert.',
  },
  {
    id: 'nmb-sba-6',
    type: 'sba',
    stem: 'Warum schlägt Rocuronium schneller an als Vecuronium?',
    options: [
      'Weil es die geringere Wirkstärke hat und damit in mehr Molekülen gegeben wird',
      'Weil es eine höhere Affinität zum Rezeptor besitzt',
      'Weil es schneller aus dem Plasma in die Leber aufgenommen wird',
      'Weil es anders als Vecuronium auch präsynaptisch wirkt',
    ],
    answer: 0,
    explanation:
      'Der Anschlag ist pharmakokinetisch begrenzt: Die Substanz muss in den synaptischen Spalt diffundieren und die Sicherheitsreserve der Endplatte aufbrauchen. Eine niedrigere Wirkstärke bedeutet eine höhere Molzahl je Dosis und damit einen steileren Gradienten. Eine höhere Affinität würde den Anschlag eher verlangsamen, und die hepatische Aufnahme betrifft die Erholung, nicht den Anschlag.',
  },
]

export default questions
