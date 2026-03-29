import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'

import Splash          from './screens/Splash'
import Home            from './screens/Home'
import SpeechStudio    from './screens/SpeechStudio'
import LifeSkills      from './screens/LifeSkills'
import Lesson          from './screens/Lesson'
import MoneySkills     from './screens/MoneySkills'
import Signs           from './screens/Signs'
import RealTalk        from './screens/RealTalk'
import SpeakUp         from './screens/SpeakUp'
import Simulation      from './screens/Simulation'
import CalmCorner      from './screens/CalmCorner'
import WrapUp          from './screens/WrapUp'
import FamilyDashboard from './screens/FamilyDashboard'

export default function App() {
  return (
    <BrowserRouter>
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/"               element={<Splash />} />
          <Route path="/home"           element={<Home />} />
          <Route path="/speech"         element={<SpeechStudio />} />
          <Route path="/life-skills"    element={<LifeSkills />} />
          <Route path="/lesson/:id"     element={<Lesson />} />
          <Route path="/money"          element={<MoneySkills />} />
          <Route path="/signs"          element={<Signs />} />
          <Route path="/real-talk"      element={<RealTalk />} />
          <Route path="/speak-up"       element={<SpeakUp />} />
          <Route path="/simulation"     element={<Simulation />} />
          <Route path="/calm"           element={<CalmCorner />} />
          <Route path="/wrap-up"        element={<WrapUp />} />
          <Route path="/family"         element={<FamilyDashboard />} />
          {/* Catch-all */}
          <Route path="*"              element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </BrowserRouter>
  )
}
