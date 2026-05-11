import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Philosophy from './components/Philosophy'
import Experience from './components/Experience'
import About from './components/About'
import AppointmentForm from './components/AppointmentForm'
import SerenityExperience from './components/SerenityExperience'
import Footer from './components/Footer'
import useReveal from './hooks/useReveal'

export default function App() {
  useReveal()

  return (
    <div style={{ overflowX: 'hidden' }}>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Philosophy />
        <Experience />
        <About />
        <SerenityExperience />
        <AppointmentForm />
      </main>
      <Footer />
    </div>
  )
}
