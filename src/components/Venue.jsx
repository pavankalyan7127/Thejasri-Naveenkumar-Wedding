import { useRef, useEffect } from 'react'
import '../styles.css'

function Venue() {
  const venueInfoRef = useRef(null)
  const venueMapRef = useRef(null)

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

    if (venueInfoRef.current) observer.observe(venueInfoRef.current)
    if (venueMapRef.current) observer.observe(venueMapRef.current)

    return () => {
      if (venueInfoRef.current) observer.unobserve(venueInfoRef.current)
      if (venueMapRef.current) observer.unobserve(venueMapRef.current)
    }
  }, [])

  const createRipple = (e) => {
    const button = e.currentTarget
    const circle = document.createElement('span')
    const diameter = Math.max(button.clientWidth, button.clientHeight)
    const radius = diameter / 2

    circle.style.width = circle.style.height = `${diameter}px`
    circle.style.left = `${e.clientX - button.offsetLeft - radius}px`
    circle.style.top = `${e.clientY - button.offsetTop - radius}px`
    circle.classList.add('ripple')

    const ripple = button.getElementsByClassName('ripple')[0]
    if (ripple) {
      ripple.remove()
    }

    button.appendChild(circle)
  }

  const mapsLink = 'https://maps.app.goo.gl/hCAcHRM9w2HpPMWH6'

  return (
    <section className="venue-section" id="venue">
      <div className="container">
        <h2 className="section-title">Wedding Venue</h2>
        <div className="venue-content">
          <div ref={venueInfoRef} className="venue-info animate-on-scroll">
            <h3>PMP Dhanalakshmi Mahal</h3>
            <p className="venue-address">
              <span className="address-icon">📍</span>
              National Highway 46, Phase 1, Sathuvachari, Vellore, Tamil Nadu 632009
            </p>
            
            <a
              href={mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="directions-btn"
              onClick={createRipple}
            >
              Get Directions
            </a>
          </div>
          <div ref={venueMapRef} className="venue-map animate-on-scroll">
            <div className="map-container">
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="map-link-wrapper"
              >
                <iframe
                  src="https://www.google.com/maps?q=PMP+Dhanalakshmi+Mahal,+National+Highway+46,+Phase+1,+Sathuvachari,+Vellore,+Tamil+Nadu+632009&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, pointerEvents: 'none' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="PMP Dhanalakshmi Mahal - Wedding Venue"
                ></iframe>
                <div className="map-overlay">
                  <span className="map-click-text">Click to view on Google Maps</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Venue
