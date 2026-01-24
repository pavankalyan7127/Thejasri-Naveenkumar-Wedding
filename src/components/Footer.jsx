import { useEffect, useRef, useState } from 'react'
import '../styles.css'

function Footer() {
  const footerRef = useRef(null)
  const [animateIn, setAnimateIn] = useState(false)

  useEffect(() => {
    const el = footerRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setAnimateIn(entry.isIntersecting),
      { threshold: 0.25 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <footer ref={footerRef} className={`footer ${animateIn ? 'footer-animate' : ''}`}>
      <div className="container">
        <p className="footer-text">With love, <br />Thejasri & Naveen</p>
        <p className="footer-subtext">Looking forward to celebrating with you!</p>
        <div className="social-links">
          <a href="#" className="directions-btn">
            Go to top
          </a>
          
        </div>
      </div>
    </footer>
  )
}

export default Footer
