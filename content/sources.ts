/** Source books and web resources. Text is never copied, only paraphrased in our own words. */
export const SOURCES: Record<string, { title: string; short: string; url?: string }> = {
  zwissler: { title: 'Zwißler (Hrsg.): Anästhesiologie', short: 'Zwißler' },
  morgan: { title: "Butterworth, Mackey, Wasnick: Morgan & Mikhail's Clinical Anesthesiology, 7th ed.", short: 'Morgan & Mikhail' },
  striebel: { title: 'Striebel (Hrsg.): Die Anästhesie, 4. Auflage 2019', short: 'Striebel' },
  dgai_preop: {
    title: 'Zöllner et al.: Präoperative Evaluation erwachsener Patientinnen und Patienten vor elektiven, nicht herz-thoraxchirurgischen Eingriffen. Gemeinsame Empfehlung von DGAI, DGCH und DGIM. Anästh Intensivmed 2024;65:240–270',
    short: 'DGAI/DGCH/DGIM 2024',
  },
  poc_coag: {
    title: 'Pütz et al.: Point-of-Care-basierte Gerinnungstherapie mit viskoelastischen Testverfahren. Anästh Intensivmed 2026;67:252–267',
    short: 'Pütz et al. 2026',
  },
  eeg1: {
    title: 'Purdon et al.: Clinical Electroencephalography for Anesthesiologists, Part I: Background and Basic Signatures. Anesthesiology 2015;123:937–960',
    short: 'Purdon et al. 2015',
  },
  deranged: {
    title: 'Yartsev: Deranged Physiology. Frei zugängliche Lernsammlung zur angewandten Physiologie und Intensivmedizin (CICM-Lehrplan)',
    short: 'Deranged Physiology',
    url: 'https://derangedphysiology.com/',
  },
  eeg2: {
    title: 'Clinical Electroencephalography for Anesthesiologists and Intensivists, Part 2: Physiologic Signatures and Active Management. Anesthesiology 2025;143:1595–1618',
    short: 'EEG Teil 2, 2025',
  },
  nap5: {
    title: 'Pandit, Cook et al.: 5th National Audit Project (NAP5) on accidental awareness during general anaesthesia. Royal College of Anaesthetists und Association of Anaesthetists, 2014',
    short: 'NAP5',
    url: 'https://rcoa.ac.uk/research/research-projects/national-audit-projects-naps/nap5-accidental-awareness-during-general',
  },
  nice_doa: {
    title: 'National Institute for Health and Care Excellence: Depth of anaesthesia monitors. BIS, E-Entropy und Narcotrend-Compact M (HTG292)',
    short: 'NICE HTG292',
    url: 'https://www.nice.org.uk/guidance/HTG292',
  },
}
