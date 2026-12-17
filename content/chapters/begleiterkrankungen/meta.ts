import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'begleiterkrankungen',
  title: 'Anästhesie bei Begleiterkrankungen',
  summary:
    'Herzinsuffizienz, pulmonale Hypertonie sowie Herzschrittmacher und ICD; COPD, Adipositas und obstruktive Schlafapnoe mit Gewichtsbezügen der Dosierung; chronische Nieren- und Lebererkrankung mit Medikamentenwahl; Parkinson, Epilepsie, Psychopharmaka und Substanzgebrauch; rheumatoide Arthritis, Sichelzellkrankheit, Porphyrie und Trisomie 21; präoperative Anämie, Polyzythämie, Methämoglobinämie und G6PD-Mangel; Patienten nach Herz-, Lungen-, Nieren- und Lebertransplantation',
  syllabus: ['special.disease'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 94 Anästhesie bei Patienten mit Herzinsuffizienz', pages: '1607 ff.' },
    {
      book: 'zwissler',
      chapter: 'Kap. 98 Anästhesie bei Patienten mit Herzschrittmachern und implantierbaren Kardioverter-Defibrillatoren (ICD)',
    },
    { book: 'zwissler', chapter: 'Kap. 102 Anästhesie bei Patienten mit Cor pulmonale', pages: '1663–1666' },
    { book: 'zwissler', chapter: 'Kap. 104 Anästhesie bei Patienten mit Schlafapnoesyndrom', pages: '1675–1682' },
    { book: 'zwissler', chapter: 'Kap. 107 Anästhesie bei Patienten mit Porphyrie', pages: '1703–1708' },
    { book: 'zwissler', chapter: 'Kap. 110 Anästhesie bei Patienten mit Adipositas', pages: '1725 ff.' },
    { book: 'zwissler', chapter: 'Kap. 112 Anästhesie bei Patienten mit Anämien, Polyzythämien und Methämoglobinämie', pages: '1705–1714' },
    { book: 'zwissler', chapter: 'Kap. 123 Anästhesie nach Organtransplantation' },
    { book: 'morgan', chapter: 'Kap. 6 Noncardiovascular Monitoring' },
    { book: 'morgan', chapter: 'Kap. 21 Anesthesia for Patients with Cardiovascular Disease' },
    { book: 'morgan', chapter: 'Kap. 28 Anesthesia for Patients with Neurological & Psychiatric Diseases' },
    { book: 'morgan', chapter: 'Kap. 31 Anesthesia for Patients with Kidney Disease' },
    { book: 'morgan', chapter: 'Kap. 34 Anesthesia for Patients with Liver Disease' },
  ],
  minutes: 75,
  version: 2,
}

export default meta
