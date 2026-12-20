import type { ChapterMeta } from '../../../src/content/types'

const meta: ChapterMeta = {
  id: 'blut-gerinnung',
  title: 'Blut, Gerinnung und Transfusion',
  summary:
    'Zusammensetzung und Rheologie des Blutes, Erythropoese und Anämieformen, primäre Hämostase, das zellbasierte Modell der Gerinnung, Globaltests, Fibrinolyse und Tranexamsäure, viskoelastische Diagnostik, Gerinnungsstörungen, AB0-System, Transfusionstrigger, Transfusionsreaktionen und die perioperative Anaphylaxie; Leukozyten und Immunsystem, Zytokinantwort und Akute-Phase-Reaktion, transfusionsassoziierte Immunmodulation und das Komplementsystem',
  syllabus: ['physio.blood'],
  sources: [
    { book: 'zwissler', chapter: 'Kap. 10 Anästhesiologische Beurteilung des Patienten: Blut und Blutgerinnung', pages: '199–210' },
    { book: 'morgan', chapter: 'Kap. 51 Fluid Management and Blood Component Therapy' },
    { book: 'striebel', chapter: 'Kap. 11 Blutgerinnung, Blutprodukte und Transfusion' },
    { book: 'zwissler', chapter: 'Kap. 65 Perioperative Immunreaktion' },
    {
      book: 'esaic_bleeding',
      chapter: 'Transfusionstrigger, Fibrinogen- und Thrombozytenschwellen, Antifibrinolytika',
      url: 'https://pubmed.ncbi.nlm.nih.gov/36855941/',
    },
    {
      book: 'baek_haemotherapie',
      chapter: 'Kapitel 1 Erythrozytenkonzentrate und Kapitel 11 Unerwünschte Wirkungen',
      url: 'https://www.bundesaerztekammer.de/fileadmin/user_upload/_old-files/downloads/pdf-Ordner/MuE/Querschnitts-Leitlinien_BAEK_zur_Therapie_mit_Blutkomponenten_und_Plasmaderivaten-Gesamtnovelle_2020.pdf',
    },
    { book: 'poc_coag', chapter: 'Point-of-care-Gerinnungsdiagnostik' },
    {
      book: 'eaaci_anaphylaxis',
      chapter: 'Diagnostik und Akuttherapie der Anaphylaxie',
      url: 'https://pubmed.ncbi.nlm.nih.gov/34343358/',
    },
    {
      book: 'deranged',
      chapter: 'Physiological basis of routine coagulation studies',
      url: 'https://derangedphysiology.com/main/cicm-primary-exam/haematological-system/Chapter-111/physiological-basis-routine-coagulation-studies',
    },
    {
      book: 'deranged',
      chapter: 'Haemostasis and coagulation',
      url: 'https://derangedphysiology.com/main/cicm-primary-exam/haematological-system/Chapter-018/haemostasis-and-coagulation',
    },
  ],
  minutes: 50,
  practiceMinutes: 45,
  version: 3,
}

export default meta
