import { useRef, useEffect } from 'react'
import '../styles.css'
import image1 from '../assets/Save the Date/1.JPG'
import image2 from '../assets/Save the Date/2.JPG'
import image3 from '../assets/Save the Date/3.JPG'
import image4 from '../assets/Save the Date/4.JPG'

function Gallery() {
  const galleryItems = useRef([])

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

  const galleryImages = [image1, image2, image3, image4]

  return (
    <section className="gallery-section" id="gallery">
      <div className="container">
        <div className="save-the-date-header">
          <h2 className="save-the-date">Save the Date</h2>
          <p className="save-the-date">22 . 02 . 26</p>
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
