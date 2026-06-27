import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import StickyCTA from './components/StickyCTA'
import Home from './pages/Home'
import DoctorProfile from './pages/DoctorProfile'
import Services from './pages/Services'
import BeforeAfterGallery from './pages/BeforeAfterGallery'
import AppointmentBooking from './pages/AppointmentBooking'
import FAQ from './pages/FAQ'
import Testimonials from './pages/Testimonials'
import Contact from './pages/Contact'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/doctor" element={<DoctorProfile />} />
            <Route path="/services" element={<Services />} />
            <Route path="/gallery" element={<BeforeAfterGallery />} />
            <Route path="/appointment" element={<AppointmentBooking />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <StickyCTA />
      </div>
    </BrowserRouter>
  )
}

export default App
