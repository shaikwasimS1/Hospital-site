import Nav from './Components/Nav'
import Hero from './Components/Hero'
import HealthCarousel from './Components/HealthCarousel'
import Footer from './Components/Footer'


const Landing = () => {
  return (
    <div className="min-h-screen flex flex-col">
      
      {/* NAVBAR */}
      <Nav />
      {/* HERO */}
      <div className="flex-1">
        <Hero />
      </div>
      <div className="flex-1">
        <HealthCarousel/>
      </div>
      <div className="flex-1">
        <Footer/>
      </div>
    </div>
  )
}

export default Landing


