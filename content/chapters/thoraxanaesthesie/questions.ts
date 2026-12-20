import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'th-mtf-1',
    type: 'mtf',
    stem: 'Zur präoperativen Evaluation vor Lungenresektion:',
    items: [
      {
        text: 'Liegen ppoFEV1 und ppoDLCO über 60 % des Solls, ist das Risiko gering.',
        correct: true,
        explanation: 'Weitere Belastungstests sind dann nicht erforderlich.',
      },
      {
        text: 'Liegt einer der beiden Werte unter 30 %, wird eine Spiroergometrie durchgeführt.',
        correct: true,
        explanation: 'Die VO₂max präzisiert das Risiko.',
      },
      {
        text: 'Eine VO₂max unter 10 ml/kg/min spricht für ein geringes Risiko.',
        correct: false,
        explanation: 'Unter 10 ml/kg/min ist das Risiko hoch, über 20 gering.',
      },
      {
        text: 'Bei der Segmentzählung werden tumorverschlossene, nicht belüftete Segmente nicht als funktionell gezählt.',
        correct: true,
        explanation: 'Ihre Entfernung verschlechtert die Funktion kaum.',
      },
      {
        text: 'Vor einer Pneumonektomie ist die Segmentzählung der Perfusionsszintigraphie überlegen.',
        correct: false,
        explanation: 'Vor Pneumonektomie wird der Lungenanteil szintigraphisch bestimmt.',
      },
    ],
  },
  {
    id: 'th-mtf-2',
    type: 'mtf',
    stem: 'Zum Patienten in der Thoraxchirurgie:',
    items: [
      {
        text: 'Ein Rauchstopp 48 h vor der Operation normalisiert das CO-Hb.',
        correct: true,
        explanation: 'Die Halbwertszeit von CO ist kurz.',
      },
      {
        text: 'Die Zilienfunktion erholt sich bereits 48 h nach Rauchstopp vollständig.',
        correct: false,
        explanation: 'Frühestens nach 6–8 Wochen.',
      },
      {
        text: 'Das Lambert-Eaton-Syndrom verstärkt die Wirkung nichtdepolarisierender Relaxanzien.',
        correct: true,
        explanation: 'Es ist ein paraneoplastisches Syndrom beim kleinzelligen Karzinom.',
      },
      {
        text: 'Eine normale präoperative Rechtsherzfunktion schließt ein perioperatives Rechtsherzversagen aus.',
        correct: false,
        explanation: 'Resektion und Einlungenventilation erhöhen die Nachlast des rechten Ventrikels.',
      },
      {
        text: 'Ein R/S-Verhältnis über 1 in V1 lässt an eine Rechtsherzbelastung denken.',
        correct: true,
        explanation: 'Ebenso ein P pulmonale in Ableitung II.',
      },
    ],
  },
  {
    id: 'th-mtf-3',
    type: 'mtf',
    stem: 'Zur Seitenlage:',
    items: [
      {
        text: 'Beim wachen, spontan atmenden Patienten erhält die unten liegende Lunge mehr Ventilation.',
        correct: true,
        explanation: 'Das unten liegende Zwerchfell kontrahiert wirksamer.',
      },
      {
        text: 'In Narkose mit kontrollierter Beatmung wird die oben liegende Lunge besser belüftet.',
        correct: true,
        explanation: 'Sie liegt auf einem günstigeren Teil der Compliancekurve.',
      },
      {
        text: 'Die Perfusion verschiebt sich in Narkose zur oben liegenden Lunge.',
        correct: false,
        explanation: 'Die Perfusion folgt weiterhin der Schwerkraft.',
      },
      {
        text: 'Die Eröffnung des Thorax vermindert den Ventilations-Perfusions-Mismatch.',
        correct: false,
        explanation: 'Sie verstärkt ihn, weil die obere Lunge entlastet wird.',
      },
      {
        text: 'Unter Spontanatmung bei offenem Thorax treten Mediastinalpendeln und Pendelluft auf.',
        correct: true,
        explanation: 'Die Überdruckbeatmung hebt beides auf.',
      },
    ],
  },
  {
    id: 'th-mtf-4',
    type: 'mtf',
    stem: 'Zu Indikationen der Lungenseparation:',
    items: [
      {
        text: 'Massive Blutung aus einer Lunge ist eine absolute Indikation.',
        correct: true,
        explanation: 'Die gesunde Lunge muss geschützt werden.',
      },
      {
        text: 'Die einseitige bronchoalveoläre Lavage erfordert eine Lungenseparation.',
        correct: true,
        explanation: 'Ein dichter Cuff verhindert das Überlaufen der Spülflüssigkeit.',
      },
      {
        text: 'Eine große bronchopleurale Fistel ist eine absolute Indikation.',
        correct: true,
        explanation: 'Sonst entweicht das Atemzugvolumen über die Fistel.',
      },
      {
        text: 'Eine Unterlappenresektion über Thorakotomie erfordert zwingend eine Lungenseparation.',
        correct: false,
        explanation: 'Sie ist eine relative Indikation mit niedrigerer Priorität.',
      },
      {
        text: 'Große endoluminale Tumoren können beim Vorschieben eines Doppellumentubus verschleppt werden.',
        correct: true,
        explanation: 'Sie gelten als Kontraindikation.',
      },
    ],
  },
  {
    id: 'th-mtf-5',
    type: 'mtf',
    stem: 'Zum Doppellumentubus:',
    items: [
      {
        text: 'Links-endobronchiale Tuben werden bevorzugt, weil der linke Oberlappen erst nach etwa 5 cm abgeht.',
        correct: true,
        explanation: 'Rechts geht der Oberlappen schon nach 2–2,5 cm ab.',
      },
      {
        text: 'Bei rechtsläufigen Tuben ist eine bronchoskopische Kontrolle des Oberlappenabgangs obligat.',
        correct: true,
        explanation: 'Der Seitschlitz muss vor dem Abgang liegen.',
      },
      {
        text: 'Der bronchiale Cuff wird mit 10–15 ml Luft geblockt.',
        correct: false,
        explanation: 'In der Regel genügen 2–3 ml.',
      },
      {
        text: 'Nach jeder Umlagerung wird die Tubuslage erneut überprüft.',
        correct: true,
        explanation: 'Schon geringe Verschiebungen können einen Lappen verlegen.',
      },
      {
        text: 'Ein Doppellumentubus eignet sich gut zur Langzeitbeatmung auf der Intensivstation.',
        correct: false,
        explanation: 'Er wird vor einer Nachbeatmung gegen einen Einlumentubus getauscht.',
      },
    ],
  },
  {
    id: 'th-mtf-6',
    type: 'mtf',
    stem: 'Zum Bronchusblocker:',
    items: [
      {
        text: 'Er wird über einen normalen Endotrachealtubus eingeführt.',
        correct: true,
        explanation: 'Möglichst großer Tubus, um die Bronchoskopie zu erleichtern.',
      },
      {
        text: 'Fehllagen sind seltener als bei Doppellumentuben.',
        correct: false,
        explanation: 'Fehllagen sind häufiger.',
      },
      {
        text: 'Die ausgeschaltete Lunge kollabiert langsamer als beim Doppellumentubus.',
        correct: true,
        explanation: 'Wegen des dünnen Lumens.',
      },
      {
        text: 'Er ist bei schwierigem Atemweg und geplanter Nachbeatmung vorteilhaft.',
        correct: true,
        explanation: 'Eine Umintubation entfällt.',
      },
      {
        text: 'Über den Blocker kann die ausgeschaltete Lunge effektiv abgesaugt werden.',
        correct: false,
        explanation: 'Das Lumen ist dafür zu klein.',
      },
    ],
  },
  {
    id: 'th-mtf-7',
    type: 'mtf',
    stem: 'Zur Pathophysiologie der Einlungenventilation:',
    items: [
      {
        text: 'Es entsteht ein Rechts-links-Shunt von etwa 20–30 %.',
        correct: true,
        explanation: 'Die nicht beatmete Lunge bleibt durchblutet.',
      },
      {
        text: 'Die HPV kann die Durchblutung der nicht beatmeten Lunge etwa halbieren.',
        correct: true,
        explanation: 'Sie ist eine aktive Vasokonstriktion.',
      },
      {
        text: 'Wichtigster Reiz der HPV ist ein hoher alveolärer pO₂.',
        correct: false,
        explanation: 'Ein niedriger alveolärer pO₂ ist der stärkste Reiz.',
      },
      {
        text: 'Die Ausschaltung der rechten Lunge verursacht meist einen stärkeren paO₂-Abfall als die der linken.',
        correct: true,
        explanation: 'Die rechte Lunge ist größer und stärker durchblutet.',
      },
      {
        text: 'Unter Einlungenventilation steigt der paCO₂ bei gleichem Atemminutenvolumen meist stark an.',
        correct: false,
        explanation: 'Die CO₂-Elimination bleibt meist unverändert.',
      },
    ],
  },
  {
    id: 'th-mtf-8',
    type: 'mtf',
    stem: 'Welche Faktoren schwächen die hypoxische pulmonale Vasokonstriktion?',
    items: [
      {
        text: 'Nitroglycerin',
        correct: true,
        explanation: 'Vasodilatatoren schwächen die HPV.',
      },
      {
        text: 'Hypokapnie',
        correct: true,
        explanation: 'Sie dilatiert die Gefäße der nicht beatmeten Lunge.',
      },
      {
        text: 'Propofol in üblicher Dosierung',
        correct: false,
        explanation: 'Intravenöse Anästhetika beeinflussen die HPV nicht.',
      },
      {
        text: 'Hohe Konzentrationen volatiler Anästhetika',
        correct: true,
        explanation: 'Der Effekt ist dosisabhängig; bis etwa 1 MAC gering.',
      },
      {
        text: 'Opioide',
        correct: false,
        explanation: 'Sie haben keinen relevanten Einfluss.',
      },
    ],
  },
  {
    id: 'th-mtf-9',
    type: 'mtf',
    stem: 'Zur Beatmung unter Einlungenventilation:',
    items: [
      {
        text: 'Heute wird mit 4–6 ml/kg Idealgewicht beatmet.',
        correct: true,
        explanation: 'Lungenprotektiv, ergänzt durch PEEP und Rekrutierung.',
      },
      {
        text: 'Ein hoher PEEP der beatmeten Lunge verbessert die Oxygenierung immer.',
        correct: false,
        explanation: 'Er kann Blut in die kollabierte Lunge umleiten.',
      },
      {
        text: 'Ein CPAP von 2–5 cmH₂O auf der operierten Lunge verbessert die Oxygenierung.',
        correct: true,
        explanation: 'Er kann die Sicht bei Thorakoskopie behindern.',
      },
      {
        text: 'Rekrutierungsmanöver der beatmeten Lunge wirken oft nur vorübergehend.',
        correct: true,
        explanation: 'Sie müssen wiederholt werden.',
      },
      {
        text: 'Hohe Tidalvolumina senken das Risiko des Postpneumonektomie-Lungenödems.',
        correct: false,
        explanation: 'Niedrige Tidalvolumina senken es.',
      },
    ],
  },
  {
    id: 'th-mtf-10',
    type: 'mtf',
    stem: 'Zu Monitoring und Narkoseführung in der Thoraxchirurgie:',
    items: [
      {
        text: 'Ein ZVK wird auf der Seite der Operation gelegt.',
        correct: true,
        explanation: 'Ein iatrogener Pneumothorax wird dort durch die Thorakotomie entlastet.',
      },
      {
        text: 'In der kollabierten Lunge gemessene Pulmonalarteriendrücke sind verwertbar.',
        correct: false,
        explanation: 'Nur Messungen in der ventilierten Lunge sind aussagekräftig.',
      },
      {
        text: 'Lachgas wird vermieden.',
        correct: true,
        explanation: 'Es senkt die FiO₂ und dehnt Gasräume aus.',
      },
      {
        text: 'Eine großzügige Volumentherapie beugt dem Lungenödem vor.',
        correct: false,
        explanation: 'Hypervolämie fördert Lungenödem und Rechtsherzversagen.',
      },
      {
        text: 'Thorakoskopien erfordern eine ausreichende Relaxierung.',
        correct: true,
        explanation: 'Plötzliche Bewegungen können Verletzungen durch Instrumente verursachen.',
      },
    ],
  },
  {
    id: 'th-mtf-11',
    type: 'mtf',
    stem: 'Zur Analgesie nach Thorakotomie:',
    items: [
      {
        text: 'Thorakale PDA und Paravertebralblockade bieten die beste Analgesie.',
        correct: true,
        explanation: 'Beide sind systemischen Verfahren überlegen.',
      },
      {
        text: 'Die Paravertebralblockade verursacht seltener Hypotension als die PDA.',
        correct: true,
        explanation: 'Sie wirkt einseitig.',
      },
      {
        text: 'Die thorakale PDA lähmt das Zwerchfell regelhaft.',
        correct: false,
        explanation: 'Das Zwerchfell wird über C3–5 innerviert.',
      },
      {
        text: 'Eine thorakale PDA wird typischerweise in Höhe Th5–7 angelegt.',
        correct: true,
        explanation: 'Passend zum Dermatom der Thorakotomie.',
      },
      {
        text: 'Chronische Schmerzen nach Thorakotomie sind eine Rarität.',
        correct: false,
        explanation: 'Sie treten bei einem erheblichen Teil der Patienten auf.',
      },
    ],
  },
  {
    id: 'th-mtf-12',
    type: 'mtf',
    stem: 'Zu Komplikationen nach Pneumonektomie:',
    items: [
      {
        text: 'Eine Herzherniation verursacht plötzlich Schock.',
        correct: true,
        explanation: 'Sofortige Rethorakotomie ist nötig.',
      },
      {
        text: 'Der Patient wird auf die operierte Seite gelagert, um eine Herzherniation zu verhindern.',
        correct: false,
        explanation: 'Er wird nicht auf die operierte Seite gelagert.',
      },
      {
        text: 'Das Postpneumonektomie-Lungenödem hat eine sehr hohe Letalität.',
        correct: true,
        explanation: 'Es entspricht einem ARDS der verbleibenden Lunge.',
      },
      {
        text: 'Vorhofflimmern ist nach Lungenresektion häufig.',
        correct: true,
        explanation: 'Supraventrikuläre Rhythmusstörungen gehören zu den typischen Komplikationen.',
      },
      {
        text: 'Ein großes Luftleck über die Drainage spricht für eine bronchopleurale Fistel.',
        correct: true,
        explanation: 'Nach Pneumonektomie oft mit Husten von Sekret.',
      },
    ],
  },
  {
    id: 'th-mtf-13',
    type: 'mtf',
    stem: 'Zum vorderen Mediastinaltumor:',
    items: [
      {
        text: 'Patienten ohne Beschwerden sind vor einer Atemwegsobstruktion bei Einleitung sicher.',
        correct: false,
        explanation: 'Auch asymptomatische Patienten können obstruieren.',
      },
      {
        text: 'Die Spontanatmung wird bei der Einleitung möglichst erhalten.',
        correct: true,
        explanation: 'Relaxans erst, wenn die Beutelbeatmung sicher gelingt.',
      },
      {
        text: 'Ein starres Bronchoskop sollte bereitstehen.',
        correct: true,
        explanation: 'Es kann eine Kompression überbrücken.',
      },
      {
        text: 'Bei V.-cava-superior-Syndrom werden Zugänge bevorzugt an den Armen gelegt.',
        correct: false,
        explanation: 'Die unteren Extremitäten sind zuverlässiger.',
      },
      {
        text: 'Die Diagnose wird wenn möglich in Lokalanästhesie gesichert.',
        correct: true,
        explanation: 'Etwa an einem peripheren Lymphknoten.',
      },
    ],
  },
  {
    id: 'th-mtf-14',
    type: 'mtf',
    stem: 'Zu Mediastinoskopie und massiver Hämoptyse:',
    items: [
      {
        text: 'Die Kompression des Truncus brachiocephalicus wird am rechten Arm erkannt.',
        correct: true,
        explanation: 'Puls und Druck am rechten Arm fallen ab.',
      },
      {
        text: 'Bei der Mediastinoskopie ist eine Verletzung des N. laryngeus recurrens möglich.',
        correct: true,
        explanation: 'Ebenso Blutung, Bradykardie und Pneumothorax.',
      },
      {
        text: 'Eine massive Hämoptyse führt meist durch Verbluten zum Tod.',
        correct: false,
        explanation: 'Die häufigste Todesursache ist Asphyxie.',
      },
      {
        text: 'Bei massiver Hämoptyse wird die blutende Seite nach unten gelagert.',
        correct: true,
        explanation: 'So läuft weniger Blut in die gesunde Lunge.',
      },
      {
        text: 'Patienten mit massiver Hämoptyse gelten als nüchtern.',
        correct: false,
        explanation: 'Sie haben meist Blut geschluckt: Rapid Sequence Induction.',
      },
    ],
  },
  {
    id: 'th-mtf-15',
    type: 'mtf',
    stem: 'Zur Extubation nach Lungenresektion:',
    items: [
      {
        text: 'Eine frühe Extubation im Saal wird angestrebt.',
        correct: true,
        explanation: 'Sie senkt Infektions- und Fistelrisiko.',
      },
      {
        text: 'Vor dem Wiederbelüften werden Sekret und Blut abgesaugt.',
        correct: true,
        explanation: 'Damit nichts in die gesunde Lunge gelangt.',
      },
      {
        text: 'Ein Relaxansüberhang wird vor der Extubation ausgeschlossen.',
        correct: true,
        explanation: 'Mit neuromuskulärer Überwachung.',
      },
      {
        text: 'Ist eine Nachbeatmung nötig, bleibt der Doppellumentubus liegen.',
        correct: false,
        explanation: 'Er wird gegen einen Einlumentubus getauscht.',
      },
      {
        text: 'Bei Bronchusblocker ist für eine Nachbeatmung keine Umintubation nötig.',
        correct: true,
        explanation: 'Der Blocker wird einfach entfernt.',
      },
    ],
  },
  {
    id: 'th-sba-1',
    type: 'sba',
    stem: 'Vor einer Unterlappenresektion rechts (5 von 19 Segmenten) hat ein Patient eine FEV1 von 80 % und eine DLCO von 60 % des Solls. Was ist der nächste Schritt?',
    options: [
      'Belastungstest, z. B. Treppensteigen',
      'Keine weitere Diagnostik',
      'Sofortige Spiroergometrie als einziges Kriterium',
      'Operation ablehnen',
      'Rechtsherzkatheter routinemäßig',
    ],
    answer: 0,
    explanation: 'ppoFEV1 = 80 × 14/19 ≈ 59 %, ppoDLCO ≈ 44 %: beide über 30 %, aber unter 60 %. Es folgt ein einfacher Belastungstest.',
  },
  {
    id: 'th-sba-2',
    type: 'sba',
    stem: 'Nach Platzierung eines linksläufigen Doppellumentubus ist über das tracheale Lumen keine Beatmung möglich; über das bronchiale Lumen werden beide Lungen beatmet. Wo liegt der Tubus?',
    options: [
      'Zu flach, die Spitze liegt noch tracheal',
      'Zu tief im linken Hauptbronchus',
      'Im rechten Hauptbronchus',
      'Korrekt',
      'Im Ösophagus',
    ],
    answer: 0,
    explanation: 'Die bronchiale Öffnung liegt oberhalb der Carina; der Tubus wird vorgeschoben, am besten unter Bronchoskopie.',
  },
  {
    id: 'th-sba-3',
    type: 'sba',
    stem: 'Während einer Thorakoskopie rechts unter Einlungenventilation fällt die Sättigung auf 86 %. FiO₂ ist 1,0, die Kreislaufwerte sind stabil. Was ist der nächste Schritt?',
    options: [
      'Tubuslage bronchoskopisch kontrollieren',
      'Pulmonalarterie abklemmen lassen',
      'Sevofluran auf 2 MAC erhöhen',
      'Hyperventilation zur Hypokapnie',
      'PEEP der beatmeten Lunge auf 15 cmH₂O',
    ],
    answer: 0,
    explanation: 'Nach FiO₂ 1,0 ist die Tubuslage der erste Prüfschritt; danach Rekrutierung, PEEP und CPAP.',
  },
  {
    id: 'th-sba-4',
    type: 'sba',
    stem: 'Ein 19-jähriger Patient mit großem vorderem Mediastinaltumor hat Orthopnoe. Im CT ist die Trachea auf 40 % eingeengt. Zur Diagnosesicherung soll Gewebe gewonnen werden. Welches Vorgehen ist am sichersten?',
    options: [
      'Biopsie eines peripheren Lymphknotens in Lokalanästhesie',
      'Rapid Sequence Induction mit Rocuronium',
      'Inhalative Einleitung und sofortige Relaxierung',
      'Propofol-Einleitung in Rückenlage mit Larynxmaske',
      'Präoperativ großzügige Sedierung mit Midazolam',
    ],
    answer: 0,
    explanation: 'Bei symptomatischer Kompression wird die Narkose möglichst vermieden; die Biopsie in Lokalanästhesie ist am sichersten.',
  },
  {
    id: 'th-sba-5',
    type: 'sba',
    stem: 'Am zweiten Tag nach Pneumonektomie links entwickelt ein Patient trotz Normovolämie zunehmende Hypoxämie und bilaterale Infiltrate der verbleibenden Lunge, ohne Hinweis auf Herzinsuffizienz. Was ist die wahrscheinlichste Diagnose?',
    options: ['Postpneumonektomie-Lungenödem', 'Herzherniation', 'Bronchopleurale Fistel', 'Lappentorsion', 'Spannungspneumothorax'],
    answer: 0,
    explanation: 'Permeabilitätsödem der Restlunge 1–3 Tage postoperativ mit dem Bild eines ARDS und hoher Letalität.',
  },
  {
    id: 'an-mtf-trachea',
    type: 'mtf',
    stem: 'Zur Anatomie von Trachea und Bronchialbaum beim Erwachsenen:',
    items: [
      { text: 'Die Carina liegt in Höhe des Angulus sterni.', correct: true, explanation: 'Angulus sterni, zweite Rippe, Th4/5 und Carina liegen auf einer Höhe.' },
      { text: 'Der rechte Hauptbronchus ist länger als der linke.', correct: false, explanation: 'Rechts etwa 2,5 cm, links etwa 5 cm.' },
      { text: 'Der rechte Oberlappenbronchus geht 1,5–2 cm nach der Carina ab.', correct: true, explanation: 'Deshalb ist ein rechtsseitiger Doppellumentubus schwer zu platzieren, ohne den Oberlappen zu verlegen.' },
      { text: 'Kopfbeugung verschiebt die Tubusspitze nach kaudal.', correct: true, explanation: 'Etwa 2 cm; Kopfstreckung zieht sie nach kranial.' },
      { text: 'Die Pars membranacea liegt ventral.', correct: false, explanation: 'Sie verschließt die Knorpelspangen dorsal und grenzt an den Ösophagus.' },
    ],
  },
  {
    id: 'an-mtf-pleura',
    type: 'mtf',
    stem: 'Zu Thoraxwand, Pleura und Zwerchfell:',
    items: [
      { text: 'Das interkostale Gefäß-Nerven-Bündel verläuft am Unterrand der Rippe.', correct: true, explanation: 'Im Sulcus costae, von kranial Vene, Arterie, Nerv.' },
      { text: 'Pleurapunktionen erfolgen am Unterrand der oberen Rippe.', correct: false, explanation: 'Am Oberrand der unteren Rippe, um das Bündel zu schonen.' },
      { text: 'Die Pleurakuppel überragt die Klavikula.', correct: true, explanation: 'Um 2–3 cm; Grundlage des Pneumothoraxrisikos supraklavikulärer Punktionen.' },
      { text: 'Der N. phrenicus stammt aus C3–C5.', correct: true, explanation: 'Merksatz: C3, 4 und 5 halten das Zwerchfell am Leben.' },
      { text: 'Die Pleura visceralis ist schmerzempfindlich.', correct: false, explanation: 'Nur die Pleura parietalis ist sensibel innerviert.' },
    ],
  },
  {
    id: 'an-sba-dlt',
    type: 'sba',
    stem: 'Warum wird für die meisten thoraxchirurgischen Eingriffe ein linksseitiger Doppellumentubus bevorzugt?',
    options: [
      'Der linke Hauptbronchus ist weiter als der rechte.',
      'Der rechte Oberlappenbronchus geht so früh ab, dass ein rechtsseitiger Tubus ihn leicht verlegt.',
      'Die linke Lunge ist größer als die rechte.',
      'Der linke Hauptbronchus verläuft steiler.',
      'Der Aortenbogen schützt die linksseitige Tubusspitze.',
    ],
    answer: 1,
    explanation:
      'Der rechte Oberlappenbronchus geht 1,5–2 cm nach der Carina ab, der linke Hauptbronchus ist etwa 5 cm lang. Ein linksseitiger Tubus hat daher einen größeren Sicherheitsabstand. Der rechte Bronchus ist weiter und steiler, die rechte Lunge größer.',
  },
  {
    id: 'th-mtf-bronch',
    type: 'mtf',
    stem: 'Zur starren Bronchoskopie und zum interventionellen Atemweg:',
    items: [
      {
        text: 'Die Kapnographie unterschätzt das endtidale CO₂, weil das System offen ist.',
        correct: true,
        explanation: 'Ein Teil des Atemgases entweicht am Instrument vorbei; die CO₂-Elimination ist nur über Blutgase sicher zu beurteilen.',
      },
      {
        text: 'Bei hochgradiger zentraler Stenose wird früh relaxiert, um die Beatmung zu sichern.',
        correct: false,
        explanation: 'Umgekehrt: Die Spontanatmung wird erhalten, weil der negative Pleuradruck den weichen Atemweg offen hält, während Überdruck ihn weiter zusammendrückt.',
      },
      {
        text: 'Die Jet-Ventilation setzt einen freien Ausstrom voraus.',
        correct: true,
        explanation: 'Ist der Ausstrom durch Tumor, Sekret oder Blut behindert, staut sich Luft bis zum Barotrauma und Spannungspneumothorax.',
      },
      {
        text: 'Die Narkose wird bevorzugt mit volatilen Anästhetika geführt.',
        correct: false,
        explanation: 'Im offenen System lassen sich volatile Anästhetika weder sicher dosieren noch messen; Standard ist die totale intravenöse Anästhesie.',
      },
      {
        text: 'Selbstexpandierende Metallstents lassen sich später schlechter entfernen als Silikonstents.',
        correct: true,
        explanation: 'Metallstents wachsen in die Schleimhaut ein, Silikonstents sind entfernbar.',
      },
    ],
  },
  {
    id: 'th-sba-brand',
    type: 'sba',
    stem: 'Während einer Laserbronchoskopie entzündet sich der Tubus. Was geschieht zuerst?',
    options: [
      'Mit 100 % Sauerstoff beatmen, um die Oxygenierung zu sichern.',
      'Die Gaszufuhr trennen und den Tubus entfernen.',
      'Sofort über einen Bougie reintubieren.',
      'Den Cuff entblocken und den Tubus belassen.',
      'Zuerst bronchoskopieren, um das Ausmaß zu beurteilen.',
    ],
    answer: 1,
    explanation:
      'Die Reihenfolge lautet: Gase trennen, Tubus heraus, Kochsalzlösung in den Atemweg, danach bronchoskopieren und reintubieren. Sauerstoff nährt den Brand und wird erst wieder gegeben, wenn die Verbrennung gestoppt ist.',
  },
  {
    id: 'th-mtf-oesophagus',
    type: 'mtf',
    stem: 'Zur Anästhesie bei Ösophagusresektion mit Magenhochzug:',
    items: [
      {
        text: 'Die Spitze des Magenschlauchs ist am schlechtesten durchblutet.',
        correct: true,
        explanation: 'Dort liegt zugleich die Anastomose; nach Durchtrennung der großen Gefäße versorgt sie nur noch das submuköse Netz aus der rechten gastroepiploischen Arkade.',
      },
      {
        text: 'Eine großzügige Volumengabe schützt die Anastomose besser als niedrig dosiertes Noradrenalin.',
        correct: false,
        explanation: 'Die Überwässerung erzeugt ein Wandödem, das den Abfluss behindert; niedrige Noradrenalindosen gelten als unbedenklich.',
      },
      {
        text: 'Der thorakale Periduralkatheter senkt die Rate pulmonaler Komplikationen.',
        correct: true,
        explanation: 'Auf Höhe Th6 bis Th8 erlaubt er die Extubation im Saal, Husten und frühe Mobilisation.',
      },
      {
        text: 'Neu aufgetretenes Vorhofflimmern am vierten Tag ist verdächtig auf eine Anastomoseninsuffizienz.',
        correct: true,
        explanation: 'Zwischen dem dritten und siebten Tag gilt es als Warnzeichen, nicht nur als eigenständige Rhythmusstörung.',
      },
      {
        text: 'Eine Magensonde darf postoperativ blind gewechselt werden.',
        correct: false,
        explanation: 'Dabei kann die Anastomose verletzt werden; der Wechsel erfolgt nur unter Sicht und in Absprache mit der Chirurgie.',
      },
    ],
  },
  {
    id: 'th-sba-hochzug',
    type: 'sba',
    stem: 'Unter thorakaler Periduralanalgesie fällt während der Ösophagusresektion der arterielle Mitteldruck auf 58 mmHg. Was ist die beste Antwort?',
    options: [
      'Ein Volumenbolus von 1000 ml kristalloider Lösung.',
      'Niedrig dosiertes Noradrenalin, um den Mitteldruck um 70 mmHg zu halten.',
      'Hoch dosiertes Noradrenalin bis zu einem Mitteldruck von 90 mmHg.',
      'Den Periduralkatheter für den Rest der Operation pausieren.',
      'Hydroxyethylstärke zur raschen Volumenauffüllung.',
    ],
    answer: 1,
    explanation:
      'Die Hypotonie ist Folge der Sympathikolyse, kein Volumenmangel. Sie wird mit niedrig dosiertem Noradrenalin beantwortet; Überwässerung und hohe Vasopressordosen gefährden beide die Durchblutung des Magenhochzugs.',
  },
]

export default questions
