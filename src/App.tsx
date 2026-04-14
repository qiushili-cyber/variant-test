import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutSection from './components/AboutSection'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import Brands from './components/Brands'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-light-grey">
      <Navbar />
      <Hero />
      <AboutSection />
      <Services />
      <Testimonials />
      <Brands />
      <Footer />
    </div>
  )
}
