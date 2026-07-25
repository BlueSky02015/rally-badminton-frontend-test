import { Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import Events from './pages/Events'
import FindPlayers from './pages/FindPlayers'
import Members from './pages/Members'
import Membership from './pages/Membership'

export default function App() {
  return (
    <>
      {/* Lets keyboard users jump past the nav straight to page content */}
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/players" element={<FindPlayers />} />
          <Route path="/members" element={<Members />} />
          <Route path="/membership" element={<Membership />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
