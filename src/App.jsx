import Navbar from "./components/layout/Navbar"
import Footer from "./components/layout/Footer"
import Hero from "./components/section/Hero"
import MetricsStrip from "./components/section/MetricsStrip"
import Solutions from "./components/section/Solutions"
import Simulator from "./components/section/Simulator"
import Pillars from "./components/section/Pillars"
import Trust from "./components/section/Trust"
import ContactCta from "./components/section/ContactCta"


function App() {


  return (
    <>
     <Navbar />
     <Hero />
     <MetricsStrip />
     <Solutions />
     <Simulator />
     <Pillars />
     <Trust />
     <ContactCta />
     <Footer />
    </>
  )
}

export default App
