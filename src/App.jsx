import { useEffect } from 'react'
import './App.css'
import Hero from './components/Hero'
import Countdown from './components/Countdown'
import Story from './components/Story'
import Timeline from './components/Timeline'
import Gallery from './components/Gallery'
import Venue from './components/Venue'
import Footer from './components/Footer'
import { useScrollAnimations } from './hooks/useScrollAnimations'

function App() {
  useScrollAnimations()

  useEffect(() => {
    // Add Google Fonts
    const link = document.createElement('link')
    link.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Poppins:wght@300;400;500;600;700&family=Dancing+Script:wght@400;600;700&display=swap'
    link.rel = 'stylesheet'
    document.head.appendChild(link)

    return () => {
      document.head.removeChild(link)
    }
  }, [])

  return (
    <div className="app">
      
      <Hero />
      <Story />
      <Gallery />
      <Timeline />
      <Venue />
      <Countdown />
      
      <Footer />
    </div>
  )
}

export default App
