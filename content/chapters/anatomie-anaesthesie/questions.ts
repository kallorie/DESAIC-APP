import type { Question } from '../../../src/content/types'

const questions: Question[] = [
  {
    id: 'an-mtf-larynx',
    type: 'mtf',
    stem: 'Zur Innervation des Larynx:',
    items: [
      { text: 'Der M. cricothyroideus wird vom N. laryngeus recurrens innerviert.', correct: false, explanation: 'Er wird vom R. externus des N. laryngeus superior innerviert und ist der einzige so versorgte Kehlkopfmuskel.' },
      { text: 'Die Schleimhaut oberhalb der Stimmlippen wird vom R. internus des N. laryngeus superior sensibel versorgt.', correct: true, explanation: 'Der R. internus tritt durch die Membrana thyrohyoidea und versorgt die supraglottische Schleimhaut.' },
      { text: 'Der M. cricoarytaenoideus posterior ist der einzige Öffner der Stimmritze.', correct: true, explanation: 'Fällt er beidseits aus, stehen die Stimmlippen paramedian und es entsteht inspiratorischer Stridor.' },
      { text: 'Die Vorderseite der Epiglottis wird vom N. glossopharyngeus versorgt.', correct: true, explanation: 'Hinteres Zungendrittel, Vallecula und Vorderseite der Epiglottis gehören zum Gebiet des IX. Hirnnervs.' },
      { text: 'Der linke N. laryngeus recurrens schlingt sich um die A. subclavia.', correct: false, explanation: 'Links um den Aortenbogen, rechts um die A. subclavia; deshalb ist der linke Nerv länger und häufiger betroffen.' },
    ],
  },
  {
    id: 'an-mtf-recurrens',
    type: 'mtf',
    stem: 'Nach einer Thyreoidektomie zeigt ein Patient im Aufwachraum inspiratorischen Stridor. Zutreffend ist:',
    items: [
      { text: 'Eine beidseitige Recurrensparese ist eine mögliche Ursache.', correct: true, explanation: 'Beidseitiger Ausfall der Abduktoren lässt die Stimmlippen paramedian stehen.' },
      { text: 'Eine einseitige Recurrensparese führt typischerweise zur Atemwegsverlegung.', correct: false, explanation: 'Einseitig führt sie meist zu Heiserkeit; Verlegung ist typisch für den beidseitigen Ausfall.' },
      { text: 'Ein Halshämatom muss ausgeschlossen werden.', correct: true, explanation: 'Ein Hämatom komprimiert Atemweg und Venen; Entlastung durch Eröffnen der Wunde.' },
      { text: 'Eine Hypokalzämie kommt als Ursache in Frage.', correct: true, explanation: 'Nach Entfernung oder Schädigung der Nebenschilddrüsen kann ein Laryngospasmus durch Hypokalzämie auftreten, meist erst nach 24–72 h.' },
      { text: 'Eine Läsion des R. externus des N. laryngeus superior verursacht Stridor.', correct: false, explanation: 'Sie verursacht eine monotone, leise Stimme durch Ausfall des Stimmlippenspanners, keinen Stridor.' },
    ],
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
    id: 'an-mtf-koronar',
    type: 'mtf',
    stem: 'Zur Koronaranatomie:',
    items: [
      { text: 'Beim Rechtsversorgungstyp entspringt der R. interventricularis posterior aus der RCA.', correct: true, explanation: 'Der Versorgungstyp wird nach dem Ursprung dieses Asts benannt; etwa 80 % sind rechtsversorgt.' },
      { text: 'Der AV-Knoten wird meist aus dem RIVA versorgt.', correct: false, explanation: 'Meist aus der RCA (etwa 85 %); daher AV-Blockierungen beim Hinterwandinfarkt.' },
      { text: 'Der linke Ventrikel wird überwiegend in der Diastole perfundiert.', correct: true, explanation: 'In der Systole übersteigt der intramurale Druck den Perfusionsdruck.' },
      { text: 'Eine Ischämie im RIVA-Gebiet zeigt sich in V1–V4.', correct: true, explanation: 'Anteroseptal; mit Diagonalästen auch lateral.' },
      { text: 'Der Sinus coronarius mündet in den linken Vorhof.', correct: false, explanation: 'Er mündet in den rechten Vorhof nahe dem AV-Knoten.' },
    ],
  },
  {
    id: 'an-mtf-zugang',
    type: 'mtf',
    stem: 'Zur Anatomie zentralvenöser und arterieller Zugänge:',
    items: [
      { text: 'Die V. jugularis interna liegt meist lateral der A. carotis communis.', correct: true, explanation: 'Lateral und oberflächlich; bei starker Kopfdrehung kann sie die Arterie überlagern.' },
      { text: 'Die V. subclavia ist bei Blutung gut komprimierbar.', correct: false, explanation: 'Sie liegt unter der Klavikula und ist nicht komprimierbar.' },
      { text: 'Im Femoralisdreieck liegt die Vene medial der Arterie.', correct: true, explanation: 'Von lateral: Nerv, Arterie, Vene.' },
      { text: 'Eine Punktion der A. femoralis oberhalb des Leistenbands ist sicherer.', correct: false, explanation: 'Oberhalb droht eine nicht komprimierbare retroperitoneale Blutung.' },
      { text: 'Die linke V. jugularis interna ist wegen des geraderen Verlaufs zur V. cava superior bevorzugt.', correct: false, explanation: 'Rechts ist der Weg gerade; links liegen Ductus thoracicus und eine höher stehende Pleurakuppel.' },
    ],
  },
  {
    id: 'an-mtf-plexus',
    type: 'mtf',
    stem: 'Zum Plexus brachialis:',
    items: [
      { text: 'Er entsteht aus den Wurzeln C5 bis Th1.', correct: true, explanation: 'Rami anteriores C5–Th1, gelegentlich mit Beiträgen aus C4 oder Th2.' },
      { text: 'Die Faszikel sind nach ihrer Lage zur A. axillaris benannt.', correct: true, explanation: 'Lateral, medial und posterior.' },
      { text: 'Der N. radialis entstammt dem medialen Faszikel.', correct: false, explanation: 'Er entstammt dem hinteren Faszikel, ebenso der N. axillaris.' },
      { text: 'Der interskalenäre Block erfasst den N. ulnaris zuverlässig.', correct: false, explanation: 'C8 und Th1 werden oft ausgespart.' },
      { text: 'Die Wurzeln treten zwischen M. scalenus anterior und medius aus.', correct: true, explanation: 'In der Skalenuslücke, wo der Interskalenusblock gesetzt wird.' },
    ],
  },
  {
    id: 'an-mtf-dermatome',
    type: 'mtf',
    stem: 'Zuordnung von Dermatomen und Landmarken:',
    items: [
      { text: 'Th4 entspricht der Mamillenhöhe.', correct: true, explanation: 'Zielhöhe der Spinalanästhesie zur Sectio caesarea.' },
      { text: 'Th10 entspricht der Höhe des Processus xiphoideus.', correct: false, explanation: 'Th10 ist der Nabel; Xiphoid entspricht Th6.' },
      { text: 'L1 entspricht der Leiste.', correct: true, explanation: 'Leistenband und Leistenhernie.' },
      { text: 'S1 versorgt den lateralen Fußrand.', correct: true, explanation: 'Lateraler Fußrand und Ferse.' },
      { text: 'C4 versorgt die Daumenkuppe.', correct: false, explanation: 'Der Daumen gehört zu C6; C4 versorgt die Schulterhöhe.' },
    ],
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
    id: 'an-mtf-landmarken',
    type: 'mtf',
    stem: 'Zur Oberflächenanatomie:',
    items: [
      { text: 'Der Ringknorpel liegt in Höhe C6.', correct: true, explanation: 'Ebenso das Tuberculum caroticum am Querfortsatz C6.' },
      { text: 'Der untere Skapulawinkel liegt in Höhe Th7.', correct: true, explanation: 'Orientierung für thorakale Epiduralkatheter.' },
      { text: 'Das Rückenmark endet beim Neugeborenen höher als beim Erwachsenen.', correct: false, explanation: 'Beim Neugeborenen tiefer, etwa L3; beim Erwachsenen L1/2.' },
      { text: 'Die Tuffier-Linie liegt meist in Höhe L4/5.', correct: true, explanation: 'Sie wird palpatorisch oft zu tief eingeschätzt; tatsächlich liegt die Punktion häufig ein Segment höher.' },
      { text: 'Der Duralsack endet beim Erwachsenen in Höhe L5.', correct: false, explanation: 'Er reicht bis S2.' },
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
    id: 'an-sba-hinterwand',
    type: 'sba',
    stem: 'Ein Patient entwickelt intraoperativ ST-Hebungen in II, III und aVF mit neu aufgetretenem AV-Block II. Grades. Welches Gefäß ist am wahrscheinlichsten betroffen?',
    options: ['Linker Hauptstamm', 'RIVA proximal', 'R. circumflexus beim Rechtsversorgungstyp', 'Rechte Koronararterie', 'Erster Diagonalast'],
    answer: 3,
    explanation:
      'Inferiore Ableitungen und AV-Block sprechen für die RCA, die bei etwa 85 % den AV-Knoten versorgt. Der RCX versorgt die Hinterwand nur beim Linksversorgungstyp. RIVA und Diagonalast zeigen sich in den Brustwandableitungen.',
  },
  {
    id: 'an-sba-wachintubation',
    type: 'sba',
    stem: 'Welche Struktur wird bei der transtrachealen Injektion von Lokalanästhetikum zur Wachintubation durchstochen?',
    options: ['Membrana thyrohyoidea', 'Lig. cricothyroideum', 'Lig. hyoepiglotticum', 'Pars membranacea der Trachea', 'Lig. vocale'],
    answer: 1,
    explanation:
      'Die Nadel wird durch das Lig. cricothyroideum in die Trachea vorgeschoben; der Hustenstoß verteilt das Lokalanästhetikum unter und über die Stimmlippen. Die Membrana thyrohyoidea ist der Ort des Blocks des R. internus des N. laryngeus superior.',
  },
  {
    id: 'an-sba-horner',
    type: 'sba',
    stem: 'Nach einem Interskalenusblock zeigt die Patientin Miosis und Ptosis auf der blockierten Seite. Was ist die Ursache?',
    options: [
      'Intrathekale Ausbreitung',
      'Blockade des N. phrenicus',
      'Mitbetäubung des zervikalen Sympathikus mit Ganglion stellatum',
      'Blockade des N. laryngeus recurrens',
      'Intravasale Injektion in die A. vertebralis',
    ],
    answer: 2,
    explanation:
      'Ausbreitung zum zervikalen Grenzstrang erzeugt ein Horner-Syndrom; es ist harmlos und klingt mit dem Block ab. Phrenicus- und Recurrensbeteiligung zeigen sich als Zwerchfellhochstand bzw. Heiserkeit.',
  },
]

export default questions
