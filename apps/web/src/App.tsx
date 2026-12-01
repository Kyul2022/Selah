import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { Accueil } from './pages/Accueil'
import { Compte } from './pages/Compte'
import { Defi } from './pages/Defi'
import { Planner } from './pages/Planner'
import { Reglages } from './pages/Reglages'

const basename =
  import.meta.env.BASE_URL === '/' ? undefined : import.meta.env.BASE_URL.replace(/\/$/, '')

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<Accueil />} />
          <Route path="planner" element={<Planner />} />
          <Route path="defi" element={<Defi />} />
          <Route path="compte" element={<Compte />} />
          <Route path="reglages" element={<Reglages />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
