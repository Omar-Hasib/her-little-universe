import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import Welcome from './pages/Welcome'
import Home from './pages/Home'
import Gallery from './pages/Gallery'
import Letters from './pages/Letters'
import Surprises from './pages/Surprises'
import Secret from './pages/Secret'

function EntryGate() {
  const location = useLocation()
  const entered = sessionStorage.getItem('tawhi-entered') === 'yes'
  // Show the welcome experience on the first visit in this browser session.
  // After the visitor enters, the regular hybrid-navigation site is rendered.
  if (!entered) return <Welcome />
  return <Layout />
}

export default function App() {
  return <Routes>
    <Route path="/" element={<EntryGate />}>
      <Route index element={<Home />} />
      <Route path="gallery" element={<Gallery />} />
      <Route path="letters" element={<Letters />} />
      <Route path="surprises" element={<Surprises />} />
      <Route path="secret" element={<Secret />} />
    </Route>
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
}