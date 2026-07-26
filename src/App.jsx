import { Route, Routes } from 'react-router-dom'
import AppShell from './components/AppShell'
import HomePage from './pages/HomePage'
import NoteDetailPage from './pages/NoteDetailPage'
import NoteEditPage from './pages/NoteEditPage'

function App() {
  return (
    <Routes>
        <Route element={<AppShell />}>
        <Route element={<HomePage />} index />
        <Route element={<NoteDetailPage />} path="notes/:noteId" />
        <Route element={<NoteEditPage />} path="notes/:noteId/edit" />
      </Route>
    </Routes>
  )
}

export default App
