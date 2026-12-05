import { createHashRouter, RouterProvider } from 'react-router'
import Layout from './components/Layout'
import CardsPage from './pages/CardsPage'
import ChapterPage from './pages/ChapterPage'
import GlossaryPage from './pages/GlossaryPage'
import HomePage from './pages/HomePage'
import QuizPage from './pages/QuizPage'
import SearchPage from './pages/SearchPage'
import SettingsPage from './pages/SettingsPage'
import TocPage from './pages/TocPage'

// Hash routing: works offline and on any static host without server rewrites.
const router = createHashRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'inhalt', element: <TocPage /> },
      { path: 'kapitel/:id', element: <ChapterPage /> },
      { path: 'begriffe', element: <GlossaryPage /> },
      { path: 'fragen', element: <QuizPage /> },
      { path: 'karten', element: <CardsPage /> },
      { path: 'suche', element: <SearchPage /> },
      { path: 'einstellungen', element: <SettingsPage /> },
      { path: '*', element: <p className="page">Seite nicht gefunden.</p> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
