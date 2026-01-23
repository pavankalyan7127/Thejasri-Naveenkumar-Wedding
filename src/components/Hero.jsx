import { useState, useEffect } from 'react'
import '../styles.css'
import hero1 from '../assets/Hero/1.JPG'
import hero2 from '../assets/Hero/2.JPG'
import hero3 from '../assets/Hero/3.JPG'
import hero4 from '../assets/Hero/4.JPG'
import hero5 from '../assets/Hero/5.JPG'
import hero6 from '../assets/Hero/6.JPG'

function Hero() {
  const [currentImage, setCurrentImage] = useState(0)
  const images = [hero1, hero2, hero3, hero4, hero5, hero6]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length)
    }, 2000) // Change image every 2 seconds

    return () => clearInterval(interval)
  }, [images.length])

  return (
    <section className="hero" id="home">
      <div className="hero-slideshow">
        {images.map((image, index) => {
          const isActive = index === currentImage
          const isPrev = index === (currentImage - 1 + images.length) % images.length
          
          return (
            <div
              key={index}
              className={`hero-slide ${isActive ? 'active' : isPrev ? 'prev' : ''}`}
              style={{ backgroundImage: `url(${image})` }}
            />
          )
        })}
      </div>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-text animate-fade-in">
          <h1 className="couple-names">
          <p className="wedding-subtitle">We Cordially Invite you for </p>
            <span className="name-1">Thejasri</span>
            <span className="ampersand">&</span>
            <span className="name-2">Naveenkumar</span>
          <p className="wedding-subtitle">Wedding Ceremony</p>
          </h1>
          <div className="scroll-indicator">
            <span>Scroll to explore</span>
            <div className="scroll-arrow"></div>
          </div>
        </div>
      </div>
      <div className="hero-decoration">
        {/* <div className="decorative-circle circle-1"></div>
        <div className="decorative-circle circle-2"></div>
        <div className="decorative-circle circle-3"></div> */}
      </div>
    </section>
  )
}

export default Hero
