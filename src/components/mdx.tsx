import { createContext, useContext, type ReactNode } from 'react'
import { AtLeast, Only } from '../depth'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db/db'
import { setSectionRead } from '../db/progress'
import { IconCheck } from './Icons'
import AlveolarGas from '../widgets/AlveolarGas'
import O2Curve from '../widgets/O2Curve'
import OxygenContent from '../widgets/OxygenContent'
import CoronaryBalance from '../widgets/CoronaryBalance'
import FrcClosing from '../widgets/FrcClosing'
import PvLoop from '../widgets/PvLoop'
import OxygenCascade from '../widgets/OxygenCascade'
import Spirogram from '../widgets/Spirogram'
import HypoxiaMechanisms from '../widgets/HypoxiaMechanisms'
import WiggersDiagram from '../widgets/WiggersDiagram'
import ConductionSystem from '../widgets/ConductionSystem'
import FrankStarling from '../widgets/FrankStarling'
import CoronaryFlow from '../widgets/CoronaryFlow'
import ActionPotential from '../widgets/ActionPotential'
import Endplate from '../widgets/Endplate'
import TofMonitor from '../widgets/TofMonitor'
import MembranePotential from '../widgets/MembranePotential'
import SaltatoryConduction from '../widgets/SaltatoryConduction'
import { klinikWidgets } from '../widgets/klinik'
import { pharmWidgets } from '../widgets/pharm'

export const ChapterContext = createContext<string>('')

function SectionHeading({ id, children }: { id?: string; children?: ReactNode }) {
  const chapterId = useContext(ChapterContext)
  const row = useLiveQuery(() => (id ? db.sections.get(`${chapterId}#${id}`) : undefined), [chapterId, id])
  const read = !!row?.read
  return (
    <h2 id={id} className="section-heading" data-section>
      <span>{children}</span>
      {id && (
        <button
          className={`read-toggle ${read ? 'is-read' : ''}`}
          onClick={() => setSectionRead(chapterId, id, !read)}
          aria-pressed={read}
          title={read ? 'Als ungelesen markieren' : 'Als gelesen markieren'}
        >
          <IconCheck />
          <span className="read-label">{read ? 'Gelesen' : 'Gelesen?'}</span>
        </button>
      )}
    </h2>
  )
}

function Box({ kind, title, children }: { kind: string; title: string; children: ReactNode }) {
  return (
    <aside className={`box box-${kind}`}>
      <div className="box-title">{title}</div>
      <div className="box-body">{children}</div>
    </aside>
  )
}

/** Key fact to memorise. */
const Merke = ({ children, title = 'Merke' }: { children: ReactNode; title?: string }) => (
  <Box kind="merke" title={title}>{children}</Box>
)
/** Clinical relevance for anaesthesia/ICU practice. */
const Klinik = ({ children, title = 'Klinik' }: { children: ReactNode; title?: string }) => (
  <Box kind="klinik" title={title}>{children}</Box>
)
/** Typical EDAIC pitfall or favourite exam topic. */
const Pruefung = ({ children, title = 'Prüfungsfalle' }: { children: ReactNode; title?: string }) => (
  <Box kind="pruefung" title={title}>{children}</Box>
)
/** English terms as used in the exam. */
const Englisch = ({ children }: { children: ReactNode }) => (
  <Box kind="englisch" title="Englische Fachbegriffe">{children}</Box>
)

/** Kernaussagen eines Abschnitts, nur in der Stufe "Kurz" sichtbar. */
const Kurz = ({ children }: { children: ReactNode }) => (
  <Only depth="kurz">
    <div className="kurzfassung">{children}</div>
  </Only>
)

/** Vollständiger Abschnittstext, ab der Stufe "Standard". */
const Lang = ({ children }: { children: ReactNode }) => <AtLeast depth="standard">{children}</AtLeast>

/** Herleitungen und Feinheiten, nur in der Stufe "Ausführlich". */
const Vertiefung = ({ children, title = 'Vertiefung' }: { children: ReactNode; title?: string }) => (
  <AtLeast depth="ausfuehrlich">
    <Box kind="vertiefung" title={title}>
      {children}
    </Box>
  </AtLeast>
)

const Table = (props: React.ComponentProps<'table'>) => (
  <div className="table-wrap">
    <table {...props} />
  </div>
)

export const mdxComponents = {
  h2: SectionHeading,
  table: Table,
  Merke,
  Klinik,
  Pruefung,
  Englisch,
  Kurz,
  Lang,
  Vertiefung,
  O2Curve,
  AlveolarGas,
  OxygenContent,
  FrcClosing,
  PvLoop,
  CoronaryBalance,
  OxygenCascade,
  Spirogram,
  HypoxiaMechanisms,
  WiggersDiagram,
  ConductionSystem,
  FrankStarling,
  CoronaryFlow,
  ActionPotential,
  Endplate,
  TofMonitor,
  MembranePotential,
  SaltatoryConduction,
  ...klinikWidgets,
  ...pharmWidgets,
}
