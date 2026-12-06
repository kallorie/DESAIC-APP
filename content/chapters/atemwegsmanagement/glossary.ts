import type { GlossaryEntry } from '../../glossary.ts'

const C = 'atemwegsmanagement'

const S1 = 'wie-oft-der-atemweg-schwierig-ist-und-was-die-tests-vorhersagen'
const S2 = 'präoxygenierung-und-die-zeit-bis-zum-sättigungsabfall'
const S3 = 'maskenbeatmung-und-supraglottische-atemwege'
const S4 = 'laryngoskopie-direkt-video-und-die-hilfsmittel'
const S5 = 'rapid-sequence-induction-und-aspirationsschutz'
const S6 = 'der-unerwartet-schwierige-atemweg-plan-a-bis-d'
const S7 = 'wachintubation-extubation-und-dokumentation'

const entries: GlossaryEntry[] = [
  {
    term: 'Schwierige Intubation',
    aliases: ['difficult intubation'],
    chapter: C,
    section: S1,
    short: 'Intubation, die mehr als zwei Versuche braucht; die Zählweise richtet sich nach dem, was den Patienten gefährdet.',
  },
  {
    term: 'Schwierige Maskenbeatmung',
    aliases: ['difficult mask ventilation'],
    chapter: C,
    section: S1,
    short: 'Die Oxygenierung lässt sich über die Maske nicht auf den Ausgangswert bringen; Häufigkeit etwa 6 %.',
  },
  {
    term: 'Mallampati-Klassifikation',
    aliases: ['Mallampati', 'Mallampati-Test'],
    chapter: C,
    section: S1,
    short: 'Beurteilung der sichtbaren Rachenstrukturen bei offenem Mund; Sensitivität für die schwierige Intubation nur etwa 0,51.',
  },
  {
    term: 'Upper-Lip-Bite-Test',
    aliases: ['ULBT'],
    chapter: C,
    section: S1,
    short: 'Prüfung, ob die unteren Schneidezähne die Oberlippe erreichen; empfindlichster Einzeltest, Sensitivität etwa 0,67.',
  },
  {
    term: 'Thyromentaler Abstand',
    aliases: ['thyromental distance'],
    chapter: C,
    section: S1,
    short: 'Abstand von Schildknorpel zu Kinnspitze bei überstrecktem Kopf; unter 6 bis 7 cm auffällig, Sensitivität aber nur 0,24.',
  },
  {
    term: 'Anästhesieausweis',
    aliases: ['Anästhesie-Ausweis'],
    chapter: C,
    section: S1,
    short: 'Dokument für den Patienten nach schwierigem Atemweg: Befund, erfolgreiches Vorgehen und gescheiterte Verfahren.',
  },
  {
    term: 'Peroxygenierung',
    aliases: ['peroxygenation'],
    chapter: C,
    section: S2,
    short: 'Durchgehende Sauerstoffgabe vor, während und zwischen den Atemwegsmanövern; Oberbegriff der DAS-Leitlinie 2025.',
  },
  {
    term: 'Denitrogenierung',
    aliases: ['Stickstoffauswaschung'],
    chapter: C,
    section: S2,
    short: 'Ersatz des Stickstoffs der funktionellen Residualkapazität durch Sauerstoff; schafft den Speicher für die Apnoe.',
  },
  {
    term: 'Endexspiratorischer Sauerstoff',
    aliases: ['ETO2', 'ETO₂'],
    chapter: C,
    section: S2,
    short: 'Messgröße am Narkosegerät; ein Wert von mindestens 0,9 zeigt, dass die Präoxygenierung abgeschlossen ist.',
  },
  {
    term: 'Apnoeische Oxygenierung',
    aliases: ['apnoeic oxygenation'],
    chapter: C,
    section: S2,
    short: 'Sauerstoffnachstrom während der Apnoe, weil mehr Sauerstoff aufgenommen als Kohlendioxid abgegeben wird.',
  },
  {
    term: 'THRIVE-Verfahren',
    aliases: ['THRIVE', 'transnasal humidified rapid-insufflation ventilatory exchange'],
    chapter: C,
    section: S2,
    short: 'Nutzung des nasalen High-Flow während der Apnoe; verlängert die Apnoetoleranz und bremst den Kohlendioxidanstieg auf etwa 0,15 kPa/min.',
  },
  {
    term: 'Sichere Apnoezeit',
    aliases: ['safe apnoea time'],
    chapter: C,
    section: S2,
    short: 'Zeit von der Apnoe bis zum Abfall der Sättigung unter 90 %; ergibt sich aus Speicher, Verbrauch und Shunt.',
  },
  {
    term: 'Supraglottischer Atemweg',
    aliases: ['Larynxmaske', 'supraglottic airway device', 'SAD'],
    chapter: C,
    section: S3,
    short: 'Gerät, das oberhalb der Stimmritze abdichtet; Geräte der zweiten Generation haben einen Drainagekanal und dichten bis etwa 30 cmH₂O.',
  },
  {
    term: 'Esmarch-Handgriff',
    aliases: ['jaw thrust'],
    chapter: C,
    section: S3,
    short: 'Vorschieben des Unterkiefers, das den Zungengrund von der Rachenhinterwand abhebt; Grundlage der Zwei-Hände-Maskentechnik.',
  },
  {
    term: 'Guedel-Tubus',
    aliases: ['oropharyngealer Tubus'],
    chapter: C,
    section: S3,
    short: 'Oraler Hilfstubus, der die Zunge vom Rachen abhält; beim wachen Patienten löst er Würgen aus.',
  },
  {
    term: 'Wendl-Tubus',
    aliases: ['nasopharyngealer Tubus'],
    chapter: C,
    section: S3,
    short: 'Nasal eingeführter Hilfstubus; wird auch bei flacher Narkose toleriert, bei Schädelbasisfraktur zurückhaltend einsetzen.',
  },
  {
    term: 'Cuffdruck',
    aliases: ['Manschettendruck'],
    chapter: C,
    section: S3,
    short: 'Druck in der Dichtmanschette; wird gemessen und auf höchstens 60 cmH₂O eingestellt, weil darüber Schleimhaut- und Nervenschäden drohen.',
  },
  {
    term: 'Cormack-Lehane-Klassifikation',
    aliases: ['Cormack und Lehane'],
    chapter: C,
    section: S4,
    short: 'Vier Grade der Sicht bei der direkten Laryngoskopie, von voller Sicht auf die Stimmritze bis zu nicht sichtbarer Epiglottis.',
  },
  {
    term: 'POGO-Wert',
    aliases: ['percentage of glottic opening'],
    chapter: C,
    section: S4,
    short: 'Sichtbarer Anteil der Stimmritze in Prozent; feinere Abstufung als die Grade nach Cormack und Lehane.',
  },
  {
    term: 'Videolaryngoskopie',
    aliases: ['Videolaryngoskop'],
    chapter: C,
    section: S4,
    short: 'Laryngoskopie mit Kamera an der Spatelspitze; Gerät der ersten Wahl für Plan A, senkt misslungene Intubationen deutlich.',
  },
  {
    term: 'Bougie',
    aliases: ['Introducer', 'Eschmann-Stab'],
    chapter: C,
    section: S4,
    short: 'Halbstarrer Führungsstab mit gebogener Spitze, über den der Tubus eingeführt wird; bei Grad III/IV nicht blind vorschieben.',
  },
  {
    term: 'Rampenlagerung',
    aliases: ['ramped position'],
    chapter: C,
    section: S4,
    short: 'Lagerung mit Ausrichtung von äußerem Gehörgang und Jugulum auf einer Höhe; Standard bei Adipositas.',
  },
  {
    term: 'Rapid Sequence Induction',
    aliases: ['RSI', 'Blitzeinleitung'],
    chapter: C,
    section: S5,
    short: 'Einleitung bei erhöhtem Aspirationsrisiko: Oberkörper hoch, vollständige Präoxygenierung, Hypnotikum und Relaxans ohne Pause.',
  },
  {
    term: 'Krikoiddruck',
    aliases: ['Sellick-Handgriff', 'cricoid force'],
    chapter: C,
    section: S5,
    short: 'Druck auf den Ringknorpel zur Kompression der Speiseröhre; Evidenz schwach, nach deutscher Leitlinie ohne Rolle, bei schlechter Sicht zu lösen.',
  },
  {
    term: 'Physiologisch schwieriger Atemweg',
    aliases: ['physiologically difficult airway'],
    chapter: C,
    section: S5,
    short: 'Anatomisch unauffälliger Atemweg bei einem Patienten, dessen Kreislauf oder Gasaustausch die Einleitung kaum verträgt.',
  },
  {
    term: 'Cannot intubate, cannot oxygenate',
    aliases: ['CICO'],
    chapter: C,
    section: S6,
    short: 'Lage, in der weder Intubation noch Beatmung über Maske oder supraglottischen Atemweg gelingt; Auslöser für Plan D.',
  },
  {
    term: 'Notfallzugang am Hals',
    aliases: ['eFONA', 'Koniotomie', 'Krikothyreotomie'],
    chapter: C,
    section: S6,
    short: 'Chirurgischer Zugang durch das Ligamentum cricothyroideum mit Skalpell Nr. 10, Bougie und Tubus mit 6,0 mm Innendurchmesser.',
  },
  {
    term: 'Ligamentum cricothyroideum',
    aliases: ['Membrana cricothyroidea'],
    chapter: C,
    section: S6,
    short: 'Bindegewebige Verbindung zwischen Schild- und Ringknorpel; Ort des Notfallzugangs, bei erwarteter Schwierigkeit sonografisch markieren.',
  },
  {
    term: 'Wachintubation',
    aliases: ['awake tracheal intubation', 'ATI'],
    chapter: C,
    section: S7,
    short: 'Sicherung des Atemwegs am wachen, spontan atmenden Patienten; Verfahren der Wahl beim erwartet schwierigen Atemweg.',
  },
  {
    term: 'Topikalisierung',
    aliases: ['Oberflächenanästhesie des Atemwegs'],
    chapter: C,
    section: S7,
    short: 'Örtliche Betäubung der Atemwegsschleimhaut vor der Wachintubation; höchstens 9 mg/kg Lidocain bezogen auf das Magermasse-Gewicht.',
  },
  {
    term: 'Umintubationskatheter',
    aliases: ['airway exchange catheter'],
    chapter: C,
    section: S7,
    short: 'Hohler Katheter, der nach der Extubation in der Trachea bleibt und die Reintubation ermöglicht; Insufflation nur als Notbehelf.',
  },
  {
    term: 'Leckagetest',
    aliases: ['cuff leak test'],
    chapter: C,
    section: S7,
    short: 'Messung des Leckvolumens bei entblocktem Cuff; über etwa 110 ml spricht gegen einen Post-Extubationsstridor.',
  },
]

export default entries
