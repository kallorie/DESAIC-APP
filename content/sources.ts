/** Source books and web resources. Text is never copied, only paraphrased in our own words. */
export const SOURCES: Record<string, { title: string; short: string; url?: string }> = {
  zwissler: { title: 'Zwißler (Hrsg.): Anästhesiologie', short: 'Zwißler' },
  morgan: { title: "Butterworth, Mackey, Wasnick: Morgan & Mikhail's Clinical Anesthesiology, 7th ed.", short: 'Morgan & Mikhail' },
  striebel: { title: 'Striebel (Hrsg.): Die Anästhesie, 4. Auflage 2019', short: 'Striebel' },
  davis: { title: 'Davis, Kenny: Basic Physics and Measurement in Anaesthesia, 5th ed.', short: 'Davis & Kenny' },
  ssc2026: {
    title:
      'Prescott, Antonelli, Alhazzani et al.: Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2026. Crit Care Med und Intensive Care Med 2026',
    short: 'SSC 2026',
    url: 'https://www.sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026',
  },
  sepsis3: {
    title: 'Singer et al.: The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA 2016;315:801–810',
    short: 'Sepsis-3',
  },
  myles: { title: 'Myles, Gin: Statistical Methods for Anaesthesia and Intensive Care. Butterworth-Heinemann 2000', short: 'Myles & Gin' },
  erc_als2025: {
    title: 'Soar et al.: European Resuscitation Council Guidelines 2025 Adult Advanced Life Support. Resuscitation 2025;215 Suppl 1:110769',
    short: 'ERC 2025 ALS',
    url: 'https://pubmed.ncbi.nlm.nih.gov/41117572/',
  },
  erc_post2025: {
    title:
      'Nolan, Sandroni, Cariou et al.: European Resuscitation Council and European Society of Intensive Care Medicine guidelines 2025: post-resuscitation care. Intensive Care Med 2025',
    short: 'ERC/ESICM 2025',
    url: 'https://pubmed.ncbi.nlm.nih.gov/41123621/',
  },
  dgai_preop: {
    title:
      'Zöllner et al.: Präoperative Evaluation erwachsener Patientinnen und Patienten vor elektiven, nicht herz-thoraxchirurgischen Eingriffen. Gemeinsame Empfehlung von DGAI, DGCH und DGIM. Anästh Intensivmed 2024;65:240–270',
    short: 'DGAI/DGCH/DGIM 2024',
  },
  poc_coag: {
    title: 'Pütz et al.: Point-of-Care-basierte Gerinnungstherapie mit viskoelastischen Testverfahren. Anästh Intensivmed 2026;67:252–267',
    short: 'Pütz et al. 2026',
  },
  eeg1: {
    title:
      'Purdon et al.: Clinical Electroencephalography for Anesthesiologists, Part I: Background and Basic Signatures. Anesthesiology 2015;123:937–960',
    short: 'Purdon et al. 2015',
  },
  deranged: {
    title: 'Yartsev: Deranged Physiology. Frei zugängliche Lernsammlung zur angewandten Physiologie und Intensivmedizin (CICM-Lehrplan)',
    short: 'Deranged Physiology',
    url: 'https://derangedphysiology.com/',
  },
  eeg2: {
    title:
      'Clinical Electroencephalography for Anesthesiologists and Intensivists, Part 2: Physiologic Signatures and Active Management. Anesthesiology 2025;143:1595–1618',
    short: 'EEG Teil 2, 2025',
  },
  nap5: {
    title:
      'Pandit, Cook et al.: 5th National Audit Project (NAP5) on accidental awareness during general anaesthesia. Royal College of Anaesthetists und Association of Anaesthetists, 2014',
    short: 'NAP5',
    url: 'https://rcoa.ac.uk/research/research-projects/national-audit-projects-naps/nap5-accidental-awareness-during-general',
  },
  nice_doa: {
    title:
      'National Institute for Health and Care Excellence: Depth of anaesthesia monitors. BIS, E-Entropy und Narcotrend-Compact M (HTG292)',
    short: 'NICE HTG292',
    url: 'https://www.nice.org.uk/guidance/HTG292',
  },
  das2025: {
    title:
      'Ahmad et al.: Difficult Airway Society 2025 guidelines for management of unanticipated difficult tracheal intubation in adults. Br J Anaesth 2026;136:283–307',
    short: 'DAS 2025',
    url: 'https://www.bjanaesthesia.org.uk/article/S0007-0912(25)00693-2/fulltext',
  },
  das_ati: {
    title: 'Ahmad et al.: Difficult Airway Society guidelines for awake tracheal intubation (ATI) in adults. Anaesthesia 2020;75:509–528',
    short: 'DAS Wachintubation 2020',
    url: 'https://das.uk.com/guidelines/das-guidelines-for-awake-tracheal-intubation-ati-in-adults/',
  },
  dgai_airway: {
    title:
      'Deutsche Gesellschaft für Anästhesiologie und Intensivmedizin: S1-Leitlinie Atemwegsmanagement, AWMF-Register 001/028, Fassung 2023',
    short: 'DGAI S1 Atemwegsmanagement 2023',
    url: 'https://register.awmf.org/de/leitlinien/detail/001-028',
  },
  nap4: {
    title:
      'Cook, Woodall, Frerk: Major complications of airway management in the UK. 4th National Audit Project (NAP4) des Royal College of Anaesthetists und der Difficult Airway Society, 2011',
    short: 'NAP4',
    url: 'https://rcoa.ac.uk/research/research-projects/national-audit-projects-naps/nap4-major-complications-airway',
  },
  cochrane_vl: {
    title:
      'Hansel et al.: Videolaryngoscopy versus direct laryngoscopy for adults undergoing tracheal intubation. Cochrane Database Syst Rev 2022;4:CD011136',
    short: 'Cochrane Videolaryngoskopie 2022',
    url: 'https://www.cochrane.org/CD011136',
  },
  cochrane_airwaytests: {
    title:
      'Roth et al.: Bedside tests for predicting difficult airways in apparently normal adult patients. Cochrane Database Syst Rev 2018;5:CD008874',
    short: 'Cochrane Atemwegstests 2018',
    url: 'https://www.cochrane.org/CD008874',
  },
  tci_review: {
    title: 'Fernandes et al.: Target-Controlled Infusion of Propofol: A Systematic Review of Recent Results. J Pers Med 2025',
    short: 'TCI-Übersicht 2025',
    url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12034585/',
  },
  remimazolam: {
    title: 'Sneyd: Remimazolam for anaesthesia and sedation. Anesthesiology and Perioperative Science 2023;1:19',
    short: 'Sneyd 2023',
    url: 'https://link.springer.com/article/10.1007/s44254-023-00021-7',
  },
  dexmedetomidin: {
    title: 'Weerink et al.: Clinical Pharmacokinetics and Pharmacodynamics of Dexmedetomidine. StatPearls/Clinical Pharmacokinetics, National Library of Medicine',
    short: 'StatPearls Dexmedetomidin',
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK513303/',
  },
  nmb_pregnancy: {
    title: 'Neuromuscular blocking agents in obstetric anaesthesia: placental transfer, magnesium interaction and reversal. PMC, National Library of Medicine',
    short: 'PMC Relaxanzien in der Geburtshilfe',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6688427/',
  },
  medication_safety: {
    title: 'Wahr et al.: Medication safety in the operating room — literature and expert-based recommendations. PMC, National Library of Medicine',
    short: 'PMC Medikationssicherheit im OP',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5704774/',
  },
  dental_injury: {
    title: 'Dental injury associated with anaesthesia: incidence, risk factors and management. PMC, National Library of Medicine',
    short: 'PMC Zahnschäden in der Anästhesie',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6465742/',
  },
  hrs_ica: {
    title: 'Club International Ascites: Diagnosis and management of hepatorenal syndrome (HRS-AKI). PMC, National Library of Medicine',
    short: 'PMC Hepatorenales Syndrom',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8637104/',
  },
  crrt_dosing: {
    title: 'Antimicrobial dosing during continuous renal replacement therapy. PMC, National Library of Medicine',
    short: 'PMC Dosierung unter CRRT',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7079471/',
  },
  portal_hypertension: {
    title: 'Portal hypertension: pressure gradient, variceal bleeding and ascites management. PMC, National Library of Medicine',
    short: 'PMC Portale Hypertension',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9099117/',
  },
  acute_liver_failure: {
    title: 'Acute liver failure: intensive care management, cerebral oedema and transplantation criteria. PMC, National Library of Medicine',
    short: 'PMC Akutes Leberversagen',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6396327/',
  },
  pris: {
    title: 'Singh, Anjankar: Propofol-Related Infusion Syndrome. StatPearls, National Library of Medicine',
    short: 'StatPearls PRIS',
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK541077/',
  },
  etomidate_mortality: {
    title: 'Sklar, Wijeysundera: Etomidate for induction in critically ill adults. Editorial zu Wunsch et al., Anesthesiology 2024',
    short: 'Sklar und Wijeysundera 2024',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11568430/',
  },
  asa_nmb: {
    title:
      'Thilen et al.: 2023 American Society of Anesthesiologists Practice Guidelines for Monitoring and Antagonism of Neuromuscular Blockade. Anesthesiology 2023;138:13-41',
    short: 'ASA-Leitlinie 2023',
    url: 'https://pubmed.ncbi.nlm.nih.gov/36520073/',
  },
  esaic_nmb: {
    title:
      'Fuchs-Buder et al.: Peri-operative management of neuromuscular blockade. A guideline from the European Society of Anaesthesiology and Intensive Care. Eur J Anaesthesiol 2023;40:82-94',
    short: 'ESAIC-Leitlinie 2023',
    url: 'https://pubmed.ncbi.nlm.nih.gov/36377554/',
  },
  residual_block: {
    title:
      'Özbey et al.: Residual neuromuscular block in the postanesthesia care unit: incidence, risk factors, and effect of neuromuscular monitoring and reversal agents. Turk J Med Sci 2022;52:1656-1664',
    short: 'Özbey 2022',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10395735/',
  },
  asra_last: {
    title: 'Neal, Neal, Weinberg: ASRA Local Anesthetic Systemic Toxicity Checklist, Fassung 2020. Reg Anesth Pain Med 2021;46:81-82',
    short: 'ASRA-Checkliste 2020',
    url: 'https://asra.com/the-asra-family/special-interest-groups/ultrasonography-sig/ultrasonography-in-pain-medicine-sig-article-item/guidelines/2020/11/01/checklist-for-treatment-of-local-anesthetic-systemic-toxicity',
  },
  last_review: {
    title: 'Mahajan, Derian: Local anesthetic systemic toxicity. CMAJ 2022;194:E1288',
    short: 'CMAJ 2022',
    url: 'https://www.cmaj.ca/content/194/37/E1288',
  },
  esaic_bleeding: {
    title:
      'Kietaibl et al.: Management of severe peri-operative bleeding: Guidelines from the European Society of Anaesthesiology and Intensive Care. Second update 2022. Eur J Anaesthesiol 2023;40:226-304',
    short: 'ESAIC-Blutungsleitlinie 2023',
    url: 'https://pubmed.ncbi.nlm.nih.gov/36855941/',
  },
  baek_haemotherapie: {
    title: 'Bundesärztekammer: Querschnitts-Leitlinien zur Therapie mit Blutkomponenten und Plasmaderivaten, Gesamtnovelle 2020',
    short: 'Querschnitts-Leitlinien 2020',
    url: 'https://www.bundesaerztekammer.de/fileadmin/user_upload/_old-files/downloads/pdf-Ordner/MuE/Querschnitts-Leitlinien_BAEK_zur_Therapie_mit_Blutkomponenten_und_Plasmaderivaten-Gesamtnovelle_2020.pdf',
  },
  eaaci_anaphylaxis: {
    title: 'Muraro et al.: EAACI guidelines: Anaphylaxis (2021 update). Allergy 2022;77:357-377',
    short: 'EAACI 2021',
    url: 'https://pubmed.ncbi.nlm.nih.gov/34343358/',
  },
  esaic_esra_antithrombotic: {
    title:
      'Kietaibl, Ferrandis, Godier et al.: Regional anaesthesia in patients on antithrombotic drugs: Joint ESAIC/ESRA guidelines. Eur J Anaesthesiol 2022;39:100-132',
    short: 'ESAIC/ESRA 2022',
    url: 'https://pubmed.ncbi.nlm.nih.gov/34980845/',
  },
  kinsella2018: {
    title:
      'Kinsella, Carvalho, Dyer et al.: International consensus statement on the management of hypotension with vasopressors during caesarean section under spinal anaesthesia. Anaesthesia 2018;73:71-92',
    short: 'Konsensus Kinsella 2018',
    url: 'https://pubmed.ncbi.nlm.nih.gov/29090733/',
  },
  esc_ncs2022: {
    title:
      'Halvorsen, Mehilli, Cassese et al.: 2022 ESC Guidelines on cardiovascular assessment and management of patients undergoing non-cardiac surgery. Eur Heart J 2022;43:3826–3924',
    short: 'ESC 2022 nichtkardiale Chirurgie',
    url: 'https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/non-cardiac-surgery/',
  },
  erc_nls2025: {
    title:
      'Hogeveen, Monnelly, Binkhorst et al.: European Resuscitation Council Guidelines 2025 Newborn Resuscitation and Support of Transition of Infants at Birth. Resuscitation 2025;215 Suppl 1:110766',
    short: 'ERC 2025 NLS',
    url: 'https://www.resus.org.uk/node/36506',
  },
  erc_pls2025: {
    title:
      'Djakow, Turner, Skellett et al.: European Resuscitation Council Guidelines 2025 Paediatric Life Support. Resuscitation 2025;215 Suppl 1:110767',
    short: 'ERC 2025 PLS',
    url: 'https://pubmed.ncbi.nlm.nih.gov/41117571/',
  },
  erc_ethics2025: {
    title: 'European Resuscitation Council Guidelines 2025 Ethics in Resuscitation. Resuscitation 2025;215 Suppl 1:110734',
    short: 'ERC 2025 Ethik',
    url: 'https://pubmed.ncbi.nlm.nih.gov/41117566/',
  },
  s3_palliativ: {
    title:
      'Leitlinienprogramm Onkologie (DKG, DKH, AWMF): S3-Leitlinie Palliativmedizin für Patientinnen und Patienten mit einer nicht-heilbaren Krebserkrankung, AWMF-Register 128/001OL, Fassung 2026',
    short: 'S3-Leitlinie Palliativmedizin',
    url: 'https://register.awmf.org/assets/guidelines/128-001OLk_S3_Palliativmedizin-PatientInnen-nicht-heilbaren-Krebserkrankung_2026-07.pdf',
  },
  divi_ethik2016: {
    title:
      'Neitzke, Burchardi, Duttge et al.: Grenzen der Sinnhaftigkeit von Intensivmedizin. Positionspapier der Sektion Ethik der DIVI. Med Klin Intensivmed Notfmed 2016;111:486–492',
    short: 'DIVI Ethik 2016',
    url: 'https://pubmed.ncbi.nlm.nih.gov/27457820/',
  },
  gold2026: {
    title: 'Global Initiative for Chronic Obstructive Lung Disease: Global Strategy for the Diagnosis, Management and Prevention of COPD, Pocket Guide 2026',
    short: 'GOLD 2026',
    url: 'https://goldcopd.org/wp-content/uploads/2025/11/GOLD-Pocket-Guide-2026-v1.1-20Nov2025_WMV.pdf',
  },
  consort_ni: {
    title: 'Piaggio et al.: Reporting of Noninferiority and Equivalence Randomized Trials (CONSORT-Erweiterung), JAMA 2012',
    short: 'CONSORT Non-Inferiority',
  },
  starling_revised: {
    title: 'Woodcock & Woodcock: Revised Starling equation and the glycocalyx model of transvascular fluid exchange, Br J Anaesth 2012',
    short: 'Woodcock & Woodcock 2012',
  },
  ewgsop2: {
    title: 'Cruz-Jentoft et al.: Sarcopenia – revised European consensus on definition and diagnosis (EWGSOP2), Age Ageing 2019',
    short: 'EWGSOP2',
  },
  or_fire_advisory: {
    title: 'American Society of Anesthesiologists Task Force: Practice Advisory for the Prevention and Management of Operating Room Fires (Update), Anesthesiology 2013',
    short: 'ASA Advisory OR Fires 2013',
  },
  eras_esophagectomy: {
    title: 'Low et al.: Guidelines for Perioperative Care in Esophagectomy – Enhanced Recovery After Surgery (ERAS) Society Recommendations, World J Surg 2019',
    short: 'ERAS Ösophagektomie 2019',
  },
  erc_special2021: {
    title: 'Lott et al.: European Resuscitation Council Guidelines 2021 – Cardiac arrest in special circumstances. Resuscitation 2021;161:152–219',
    short: 'ERC 2021 Sondersituationen',
    url: 'https://pubmed.ncbi.nlm.nih.gov/33773826/',
  },
}
