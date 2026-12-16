import type { GlossaryEntry } from './glossary.ts'
import { INTENSIV_GLOSSARY } from './glossary-intensiv/index.ts'
import praeop from './chapters/praeop-evaluation/glossary.ts'
import regional from './chapters/regionalanaesthesie-rueckenmarknah/glossary.ts'
import peripher from './chapters/regionalanaesthesie-peripher/glossary.ts'
import geburtshilfe from './chapters/anaesthesie-geburtshilfe/glossary.ts'
import akutschmerz from './chapters/akutschmerztherapie/glossary.ts'
import aufwachraum from './chapters/aufwachraum/glossary.ts'
import fluessigkeit from './chapters/fluessigkeit-transfusion/glossary.ts'
import komplikationen from './chapters/perioperative-komplikationen/glossary.ts'
import thorax from './chapters/thoraxanaesthesie/glossary.ts'
import neuro from './chapters/neuroanaesthesie/glossary.ts'
import trauma from './chapters/trauma-verbrennungen/glossary.ts'
import nierenversagen from './chapters/icu-nierenversagen/glossary.ts'
import neurointensiv from './chapters/neurointensivmedizin/glossary.ts'
import icuSedierung from './chapters/icu-sedierung-ernaehrung/glossary.ts'
import notfaelle from './chapters/notfaelle/glossary.ts'
import chronischerSchmerz from './chapters/chronischer-schmerz/glossary.ts'
import begleiterkrankungen from './chapters/begleiterkrankungen/glossary.ts'
import hnoAugeMkg from './chapters/hno-auge-mkg/glossary.ts'
import uroOrthoLaparoskopie from './chapters/uro-ortho-laparoskopie/glossary.ts'
import kinder from './chapters/kinderanaesthesie/glossary.ts'
import herzgefaess from './chapters/herz-gefaesschirurgie/glossary.ts'
import geriatrie from './chapters/geriatrische-patienten/glossary.ts'
import narkosetiefe from './chapters/narkosetiefe-eeg/glossary.ts'
import atemweg from './chapters/atemwegsmanagement/glossary.ts'
import anatomie from './chapters/anatomie-anaesthesie/glossary.ts'
import allgemein from './chapters/allgemeinanaesthesie/glossary.ts'
import herz from './chapters/innere-herz-kreislauf/glossary.ts'
import lunge from './chapters/innere-lunge/glossary.ts'
import endokrin from './chapters/innere-endokrin-neuromuskulaer/glossary.ts'
import befund from './chapters/befundinterpretation/glossary.ts'
import neugeborene from './chapters/reanimation-neugeborene-kinder/glossary.ts'
import ethik from './chapters/ethik-palliativmedizin/glossary.ts'

/**
 * Fachbegriffe der klinischen Kapitel (Paper B).
 *
 * Jedes klinische Kapitel führt seine Begriffe in einer eigenen Datei
 * `content/chapters/<kapitel-id>/glossary.ts` (Default-Export: GlossaryEntry[]).
 * Hier werden sie nur eingesammelt, damit parallel entstehende Kapitel nicht
 * dieselbe große Datei ändern.
 */
export const GLOSSARY_KLINIK: GlossaryEntry[] = [
  // Intensiv-, Notfall- und Schmerzmedizin (eigener Ordner)
  ...INTENSIV_GLOSSARY,
  ...praeop,
  ...regional,
  ...peripher,
  ...geburtshilfe,
  ...akutschmerz,
  ...aufwachraum,
  ...fluessigkeit,
  ...komplikationen,
  ...thorax,
  ...neuro,
  ...trauma,
  ...nierenversagen,
  ...neurointensiv,
  ...icuSedierung,
  ...notfaelle,
  ...chronischerSchmerz,
  ...begleiterkrankungen,
  ...hnoAugeMkg,
  ...uroOrthoLaparoskopie,
  ...kinder,
  ...herzgefaess,
  ...geriatrie,
  ...narkosetiefe,
  ...atemweg,
  ...anatomie,
  ...allgemein,
  ...herz,
  ...lunge,
  ...endokrin,
  ...befund,
  ...neugeborene,
  ...ethik,
]
