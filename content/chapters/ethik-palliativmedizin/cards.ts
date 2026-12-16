import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  { id: 'ep-prinzipien', front: 'Vier Prinzipien der Medizinethik?', back: 'Autonomie, Nichtschaden, Fürsorge, Gerechtigkeit (Beauchamp und Childress).' },
  { id: 'ep-saeulen', front: 'Zwei Voraussetzungen jeder Behandlung?', back: 'Ärztliche Indikation (erreichbares Therapieziel) und Einwilligung des Patienten oder Vertreters.' },
  { id: 'ep-aussichtslos', front: 'Medizinische Aussichtslosigkeit?', back: 'Das angestrebte Therapieziel ist nicht erreichbar; immer auf ein bestimmtes Ziel bezogen.' },
  { id: 'ep-einwilligungsfaehig', front: 'Einwilligungsfähigkeit?', back: 'Verstehen, auf die eigene Lage beziehen, abwägen, Entscheidung mitteilen; für jede Entscheidung einzeln beurteilt.' },
  { id: 'ep-pv', front: 'Voraussetzungen der Patientenverfügung?', back: 'Schriftlich, unterschrieben, einwilligungsfähiger Volljähriger, konkrete Maßnahmen und Situationen; § 1827 BGB (früher § 1901a); jederzeit formlos widerrufbar.' },
  { id: 'ep-rangfolge', front: 'Rangfolge des Patientenwillens?', back: 'Aktuell erklärter Wille → Patientenverfügung → Behandlungswünsche → mutmaßlicher Wille → mutmaßliche Einwilligung im Notfall.' },
  { id: 'ep-vertreter', front: 'Wer vertritt einen einwilligungsunfähigen Erwachsenen?', back: 'Bevollmächtigter (Vorsorgevollmacht), Betreuer (Betreuungsgericht), Ehegatte nach § 1358 BGB höchstens sechs Monate.' },
  { id: 'ep-gericht', front: 'Wann wird das Betreuungsgericht eingeschaltet?', back: 'Wenn Arzt und Vertreter über den Patientenwillen bei lebensgefährlichen Maßnahmen oder deren Beendigung uneins sind (§ 1829 BGB).' },
  { id: 'ep-zeugen', front: 'Erwachsener Zeuge Jehovas lehnt Blut ab?', back: 'Ablehnung ist bindend, auch bei Lebensgefahr; blutsparende Verfahren nach Absprache. Bei Kindern kann das Familiengericht die Einwilligung ersetzen.' },
  { id: 'ep-zielaenderung', front: 'Therapiezieländerung?', back: 'Wechsel von Heilung oder Lebensverlängerung zu Linderung; konkrete Festlegungen (keine Reanimation, keine Eskalation) dokumentieren; Versorgung fortführen.' },
  { id: 'ep-withhold', front: 'Nicht beginnen gegen beenden?', back: 'Ethisch und rechtlich gleichwertig; zeitlich begrenzter Therapieversuch mit festgelegter Neubewertung.' },
  { id: 'ep-recht', front: 'Rechtslage am Lebensende in Deutschland?', back: 'Therapiebegrenzung nach Willen zulässig, auch aktiv (BGH 2010)\nLinderung mit möglicher Lebensverkürzung zulässig\nTötung auf Verlangen verboten (§ 216 StGB)\nHilfe zur Selbsttötung nicht strafbar' },
  { id: 'ep-extubation', front: 'Beendigung der Beatmung am Lebensende?', back: 'Vorher Opioid und Benzodiazepin gegen Atemnot und Angst, nachtitrieren; Muskelrelaxanzien beenden; Angehörige vorbereiten.' },
  { id: 'ep-dnar', front: 'Was umfasst DNAR?', back: 'Nur den Verzicht auf Reanimation bei Kreislaufstillstand; nicht auf Intensivtherapie, Operation oder Schmerztherapie.' },
  { id: 'ep-dnar-op', front: 'DNAR vor einer Operation?', back: 'Erforderliche Neubewertung: volle, maßnahmenbezogene oder zielbezogene Reanimation; Zeitpunkt der Wiederinkraftsetzung dokumentieren.' },
  { id: 'ep-palliativ', front: 'Ziel der Palliativmedizin?', back: 'Lebensqualität von Patienten mit nicht heilbarer, fortschreitender Erkrankung und Angehörigen durch Vorbeugen und Lindern von Leiden; früh integriert, multiprofessionell.' },
  { id: 'ep-opioid', front: 'Opioidtherapie in der Palliativmedizin?', back: 'Nach Wirkung titrieren, Bedarf ein Zehntel bis ein Sechstel der Tagesdosis, Laxans immer; bei schwerer Niereninsuffizienz Hydromorphon oder Fentanyl statt Morphin.' },
  { id: 'ep-atemnot', front: 'Atemnot palliativ?', back: 'Opioid niedrig dosiert, Handventilator auf das Gesicht, Lagerung; Sauerstoff nur bei Hypoxämie; Benzodiazepin bei Angst.' },
  { id: 'ep-uebelkeit', front: 'Antiemetikum nach Ursache?', back: 'Gastroparese: Metoclopramid\nMetabolisch, Medikamente: Haloperidol\nHirndruck: Dexamethason\nObstruktion: Butylscopolamin, Octreotid, Dexamethason\nUnklar: Levomepromazin' },
  { id: 'ep-rasseln', front: 'Rasselatmung?', back: 'Lagerung, Flüssigkeit reduzieren, Angehörige aufklären, Anticholinergika (Butylscopolamin, Glycopyrronium); kein routinemäßiges Absaugen.' },
  { id: 'ep-sedierung', front: 'Palliative Sedierung?', back: 'Bei therapierefraktären Symptomen, Teamentscheidung und Einwilligung; Midazolam erste Wahl; so tief wie nötig; Opioide nicht als Sedativa.' },
  { id: 'ep-spikes', front: 'SPIKES?', back: 'Setting, Perception, Invitation, Knowledge, Emotions, Strategy and Summary.' },
]

export default cards
