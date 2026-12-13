import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'nf-abcde',
    front: 'ABCDE?',
    back: 'Airway, Breathing, Circulation, Disability, Exposure; Probleme sofort behandeln, nach jeder Maßnahme neu bei A.',
  },
  {
    id: 'nf-d',
    front: 'Was gehört zu D?',
    back: 'Bewusstsein (AVPU/GCS), Pupillen, Glukose, Lateralisierung.',
  },
  {
    id: 'nf-frueh',
    front: 'Frühwarnzeichen vor innerklinischem Stillstand?',
    back: 'Steigende Atemfrequenz, sinkende SpO₂, Tachykardie, Hypotonie, Bewusstseinsänderung, Oligurie.',
  },
  {
    id: 'nf-rrt',
    front: 'Rapid-Response-Team?',
    back: 'Intensivkompetenz auf Normalstation, ausgelöst durch Frühwarnscore, bevor der Stillstand eintritt.',
  },
  {
    id: 'nf-crm',
    front: 'Kernpunkte des Crisis Resource Management?',
    back: 'Teamleitung, klare Rollen, geschlossene Kommunikation, früh Hilfe rufen, Ressourcen und Checklisten nutzen, Lage zusammenfassen.',
  },
  {
    id: 'nf-sbar',
    front: 'SBAR?',
    back: 'Situation, Background, Assessment, Recommendation: strukturierte Übergabe.',
  },
  {
    id: 'nf-acs-ekg',
    front: 'ACS: Zeitziele?',
    back: '12-Kanal-EKG binnen 10 min; STEMI: primäre PCI binnen etwa 120 min, sonst Lyse.',
  },
  {
    id: 'nf-acs-o2',
    front: 'Sauerstoff beim ACS?',
    back: 'Nur bei SpO₂ unter 90 %; Hyperoxie ohne Nutzen.',
  },
  {
    id: 'nf-nitro-ki',
    front: 'Nitrate: Kontraindikationen?',
    back: 'Hypotonie, rechtsventrikulärer Infarkt, PDE-5-Hemmer-Einnahme.',
  },
  {
    id: 'nf-le-patho',
    front: 'Lungenembolie: warum Schock?',
    back: 'RV-Dilatation, steigende Wandspannung, fallender koronarer Perfusionsdruck, Septumverschiebung, sinkendes HZV.',
  },
  {
    id: 'nf-le-diag',
    front: 'Lungenembolie: Diagnostik?',
    back: 'Klinische Wahrscheinlichkeit (Wells/Genf); niedrig: D-Dimer; hoch: CT-Angiographie; instabil: Echo.',
  },
  {
    id: 'nf-le-risk',
    front: 'Lungenembolie: Risikoklassen?',
    back: 'Hoch: Schock. Intermediär-hoch: RV-Belastung und Troponin. Intermediär-niedrig: sPESI ≥ 1 oder ein Befund. Niedrig: sPESI 0.',
  },
  {
    id: 'nf-le-ther',
    front: 'Hochrisiko-Lungenembolie: Therapie?',
    back: 'Systemische Lyse; bei Kontraindikation Katheter- oder chirurgische Embolektomie, ECMO; Noradrenalin, Volumen zurückhaltend.',
  },
  {
    id: 'nf-asthma-zeichen',
    front: 'Lebensbedrohlicher Asthmaanfall: Zeichen?',
    back: 'Silent Chest, Erschöpfung, Zyanose, Bradykardie, Bewusstseinstrübung, normaler oder steigender paCO₂.',
  },
  {
    id: 'nf-asthma-ther',
    front: 'Asthmaanfall: Therapie?',
    back: 'O₂, Salbutamol und Ipratropium inhalativ, Prednisolon, Magnesium i.v., ggf. β₂-Mimetikum i.v., Ketamin.',
  },
  {
    id: 'nf-obstr-beatm',
    front: 'Beatmung bei Obstruktion?',
    back: 'Niedrige Frequenz, lange Exspiration, kleine Tidalvolumina, permissive Hyperkapnie; bei Kollaps diskonnektieren.',
  },
  {
    id: 'nf-copd',
    front: 'COPD-Exazerbation?',
    back: 'Ziel-SpO₂ 88–92 %; NIV bei respiratorischer Azidose.',
  },
  {
    id: 'nf-lungenoedem',
    front: 'Kardiales Lungenödem: Therapie?',
    back: 'Oberkörper hoch, Nitrate bei ausreichendem Blutdruck, Schleifendiuretikum, CPAP oder NIV.',
  },
  {
    id: 'nf-tox-basis',
    front: 'Vergiftung: Basisvorgehen?',
    back: 'ABCDE, Glukose, Temperatur, EKG (QRS, QT), BGA mit Anionenlücke, Giftinformationszentrum.',
  },
  {
    id: 'nf-kohle',
    front: 'Aktivkohle?',
    back: 'Innerhalb etwa 1 h bei relevanter Menge und geschütztem Atemweg; bindet nicht Alkohole, Säuren, Laugen, Metalle, Lithium.',
  },
  {
    id: 'nf-opioid',
    front: 'Opioid-Toxidrom und Therapie?',
    back: 'Miosis, Koma, Atemdepression; Naloxon titriert, Renarkotisierung beachten.',
  },
  {
    id: 'nf-anticholinerg',
    front: 'Anticholinerges Syndrom?',
    back: 'Mydriasis, Tachykardie, trockene rote Haut, Hyperthermie, Darmatonie, Harnverhalt, Delir; Physostigmin (nicht bei TCA).',
  },
  {
    id: 'nf-sympath',
    front: 'Sympathomimetisches Syndrom?',
    back: 'Mydriasis, Tachykardie, Hypertonie, Hyperthermie, Schwitzen, Agitation; Benzodiazepine, Kühlung.',
  },
  {
    id: 'nf-cholinerg',
    front: 'Cholinerges Syndrom?',
    back: 'Miosis, Bradykardie, Speichel, Bronchorrhö, Erbrechen, Durchfall; Atropin hochdosiert, Obidoxim.',
  },
  {
    id: 'nf-tca',
    front: 'Trizyklika-Vergiftung?',
    back: 'Natriumkanalblockade: breiter QRS, Arrhythmien, Krampfanfälle, anticholinerg; Natriumbicarbonat.',
  },
  {
    id: 'nf-paracetamol',
    front: 'Paracetamolvergiftung?',
    back: 'Spiegel ab 4 h ins Nomogramm; N-Acetylcystein, am besten binnen 8 h; Leberversagen nach 24–72 h.',
  },
  {
    id: 'nf-dialyse',
    front: 'Welche Gifte sind dialysierbar?',
    back: 'Klein, wenig proteingebunden: Lithium, Methanol, Ethylenglykol, Salicylate.',
  },
  {
    id: 'nf-hypo-stadien',
    front: 'Hypothermie-Stadien?',
    back: 'Mild 35–32 °C (Zittern), mittel 32–28 °C (getrübt), schwer unter 28 °C (bewusstlos); unter 30 °C VF-Gefahr.',
  },
  {
    id: 'nf-hypo-ecls',
    front: 'Wann ECLS-Zentrum bei Hypothermie?',
    back: 'Instabilität (systolisch unter 90 mmHg, ventrikuläre Arrhythmien), Kerntemperatur unter 30 °C, Kreislaufstillstand.',
  },
  {
    id: 'nf-hypo-cpr',
    front: 'Reanimation bei Hypothermie?',
    back: 'Unter 30 °C max. 3 Schocks, kein Adrenalin; 30–35 °C Intervalle verdoppeln; bis zur Wiedererwärmung reanimieren.',
  },
  {
    id: 'nf-afterdrop',
    front: 'Afterdrop?',
    back: 'Weiterer Abfall der Kerntemperatur nach Rettung durch Rückstrom kalten Blutes aus der Peripherie.',
  },
  {
    id: 'nf-ertrinken',
    front: 'Ertrinken: Kernpunkte?',
    back: 'Hypoxie zentral; 5 initiale Beatmungen; PEEP; verzögertes Lungenödem möglich; Süß- vs. Salzwasser bedeutungslos.',
  },
  {
    id: 'nf-hitzschlag',
    front: 'Hitzschlag?',
    back: 'Kerntemperatur über 40 °C mit ZNS-Störung; sofortige Kühlung, am besten Eintauchen; Antipyretika unwirksam.',
  },
]

export default cards
