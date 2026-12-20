import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'icu-schock-haemodynamik',
  title: 'Schock und hämodynamisches Monitoring',
  summary: 'Schockformen, Sauerstoffangebot und Laktat, venöse Sättigung und CO₂-Differenz, Monitoring, Volumenreagibilität, Vasopressoren, kardiogener Schock und Anaphylaxie; Indikatorverdünnung und ihre Fehlerquellen; fokussierte Echokardiographie mit Herzzeitvolumen aus dem Ausflusstrakt; mechanische Kreislaufunterstützung von der Ballonpumpe bis zur veno-arteriellen ECMO',
  syllabus: ['icu.shock'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 137–141 Kreislaufinsuffizienz', pages: '1957–1987' },
    { book: 'zwissler', chapter: 'Kap. 27 Kardiozirkulatorisches und respiratorisches Monitoring', pages: '503–534' },
    { book: 'zwissler', chapter: 'Kap. 24 Herz-Kreislauf-wirksame Medikamente', pages: '433–458' },
    { book: 'morgan', chapter: 'Kap. 5 Cardiovascular Monitoring; Kap. 14 Adrenergic Agonists; Kap. 57 Critical Care' },
    {
      book: 'deranged',
      chapter: 'Practical use of central and mixed venous blood gases',
      url: 'https://derangedphysiology.com/main/cicm-primary-exam/cardiovascular-system/Chapter-451/practical-use-central-and-mixed-venous-blood-gases',
    },
    {
      book: 'deranged',
      chapter: 'The relationship of venous oxygenation and cellular metabolism',
      url: 'https://derangedphysiology.com/main/core-topics-intensive-care/arterial-blood-gas-interpretation/Chapter%208.0.1/relationship-venous-oxygenation-and-cellular-metabolism',
    },
  ],
  minutes: 45,
  practiceMinutes: 40,
  version: 3,
}

export default meta
