import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'physik-monitoring',
  title: 'Monitoring und Messprinzipien',
  summary:
    'Die physikalischen Messprinzipien des Narkosemonitorings: Druckwandler mit Dehnungsmessstreifen und Wheatstone-Brücke, Nullabgleich und hydrostatischer Fehler; Resonanz und Dämpfung der invasiven Druckmessung mit dem Schnellspültest; die oszillometrische Blutdruckmessung; die Pulsoxymetrie nach Lambert-Beer mit Absorptionsspektren, Kalibrierkurve und Fehlerquellen; Kapnometrie und Kapnogrammmuster; die Gasanalyse mit Infrarot, Paramagnetismus und Brennstoffzelle; Thermistor und Thermoelement; sowie Pneumotachograph und Hitzdraht-Anemometer',
  syllabus: ['physics.monitoring'],
  sources: [
    {
      book: 'davis',
      chapter: 'Pressure, oximetry, gas analysis, temperature and flow measurement',
    },
    { book: 'davis', chapter: 'Ultrasound, the Doppler effect and fibreoptics' },
    { book: 'morgan', chapter: 'Kap. 5 Cardiovascular Monitoring' },
    { book: 'morgan', chapter: 'Kap. 6 Noncardiovascular Monitoring' },
  ],
  minutes: 40,
  practiceMinutes: 35,
  version: 2,
}

export default meta
