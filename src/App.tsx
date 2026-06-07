import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Welcome } from './pages/Welcome'
import { Profile } from './pages/Profile'
import { Goals } from './pages/Goals'
import { Pilot } from './pages/Pilot'
import { Guidance } from './pages/Guidance'
import { RentVsBuy } from './pages/RentVsBuy'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Welcome />} />
          <Route path="profile" element={<Profile />} />
          <Route path="goals" element={<Goals />} />
          <Route path="rent-vs-buy" element={<RentVsBuy />} />
          <Route path="pilot" element={<Pilot />} />
          <Route path="guidance" element={<Guidance />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
