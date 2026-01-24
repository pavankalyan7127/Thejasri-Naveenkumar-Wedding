import { useRef, useEffect, useState } from 'react'
import '../styles.css'
import image1 from '../assets/Save the Date/1.JPG'
import image2 from '../assets/Save the Date/2.JPG'
import image3 from '../assets/Save the Date/3.JPG'
import image4 from '../assets/Save the Date/4.JPG'

function Gallery() {
  const galleryItems = useRef([])
  const headerRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -100px 0px' }
    )

    galleryItems.current.forEach((item) => {
      if (item) observer.observe(item)
    })

    return () => {
      galleryItems.current.forEach((item) => {
        if (item) observer.unobserve(item)
      })
    }
  }, [])

  // Observer for header animation - triggers every time section enters viewport
  useEffect(() => {
    if (!headerRef.current) return

    const headerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Reset and restart animation
            setIsVisible(false)
            // Force reflow to ensure reset happens
            void headerRef.current?.offsetHeight
            // Then trigger animation again
            setTimeout(() => {
              setIsVisible(true)
            }, 10)
          } else {
            // Reset when leaving viewport so animation can restart next time
            setIsVisible(false)
          }
        })
      },
      { threshold: 0.3, rootMargin: '0px 0px -50px 0px' }
    )

    headerObserver.observe(headerRef.current)

    return () => {
      if (headerRef.current) {
        headerObserver.unobserve(headerRef.current)
      }
    }
  }, [])

  const galleryImages = [image1, image2, image3, image4]

  // Function to split text into letters with animation
  const splitTextIntoLetters = (text, className) => {
    return text.split('').map((char, index) => {
      // Preserve spaces
      if (char === ' ') {
        return <span key={index} className="letter-space"> </span>
      }
      return (
        <span
          key={index}
          className={`letter ${className}`}
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          {char}
        </span>
      )
    })
  }

  return (
    <section className="gallery-section" id="gallery">
      <div className="container">
        <div ref={headerRef} className={`save-the-date-header ${isVisible ? 'animate-letters' : ''}`}>
          <h2 className="save-the-date">
            {splitTextIntoLetters('SAVE THE DATE', 'title-letter')}
          </h2>
          <p className="save-the-date">
            {splitTextIntoLetters('22 . 02 . 26', 'date-letter')}
          </p>
        </div>
        <div className="gallery-grid">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              ref={(el) => (galleryItems.current[index] = el)}
              className="gallery-item animate-on-scroll"
            >
              <div className="gallery-image">
                <img src={image} alt={`Save the Date ${index + 1}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
