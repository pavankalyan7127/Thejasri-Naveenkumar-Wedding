import { useState, useEffect, useRef } from 'react'
import '../styles.css'

function Countdown() {
  const sectionRef = useRef(null)
  const [animateIn, setAnimateIn] = useState(false)
  const [timeLeft, setTimeLeft] = useState({
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00'
  })

  useEffect(() => {
    const updateCountdown = () => {
      // Target: 21/02/2026, 12:00 AM (midnight) — local time
      // (Month is 0-based in JS Date: 1 = February)
      const weddingDate = new Date(2026, 1, 21, 0, 0, 0).getTime()
      const now = new Date().getTime()
      const distance = weddingDate - now

      if (distance > 0) {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24))
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
        const seconds = Math.floor((distance % (1000 * 60)) / 1000)

        setTimeLeft({
          days: String(days).padStart(2, '0'),
          hours: String(hours).padStart(2, '0'),
          minutes: String(minutes).padStart(2, '0'),
          seconds: String(seconds).padStart(2, '0')
        })
      } else {
        // If wedding date has passed, show zeros
        setTimeLeft({
          days: '00',
          hours: '00',
          minutes: '00',
          seconds: '00'
        })
      }
    }

    // Update immediately
    updateCountdown()
    // Then update every second
    const interval = setInterval(updateCountdown, 1000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setAnimateIn(entry.isIntersecting),
      { threshold: 0.25 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`countdown-section ${animateIn ? 'countdown-animate' : ''}`}
      id="countdown"
    >
      <div className="container">
        <h2 className="section-title counting-down countdown-title">
          Counting Down to The Special Day
        </h2>
        <div className="countdown-timer">
          <div className="countdown-item">
            <div className="countdown-number">{timeLeft.days}</div>
            <div className="countdown-label">Days</div>
          </div>
          <div className="countdown-item">
            <div className="countdown-number">{timeLeft.hours}</div>
            <div className="countdown-label">Hours</div>
          </div>
          <div className="countdown-item">
            <div className="countdown-number">{timeLeft.minutes}</div>
            <div className="countdown-label">Minutes</div>
          </div>
          <div className="countdown-item">
            <div className="countdown-number">{timeLeft.seconds}</div>
            <div className="countdown-label">Seconds</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Countdown
