import { useState, useRef, useEffect } from 'react'
import '../styles.css'

function RSVP() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    attendance: '',
    guests: '',
    message: ''
  })

  const formRef = useRef(null)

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

    if (formRef.current) observer.observe(formRef.current)

    return () => {
      if (formRef.current) observer.unobserve(formRef.current)
    }
  }, [])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(
      `Thank you ${formData.name}! Your RSVP has been received. We'll send a confirmation to ${formData.email}.`
    )
    setFormData({
      name: '',
      email: '',
      phone: '',
      attendance: '',
      guests: '',
      message: ''
    })
  }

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

  return (
    <section className="rsvp-section" id="rsvp">
      <div className="container">
        <h2 className="section-title">RSVP</h2>
        <p className="rsvp-subtitle">We would love to celebrate with you!</p>
        <form ref={formRef} className="rsvp-form animate-on-scroll" onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <select
              name="attendance"
              value={formData.attendance}
              onChange={handleChange}
              required
            >
              <option value="">Will you be attending?</option>
              <option value="yes">Yes, I'll be there!</option>
              <option value="no">Sorry, can't make it</option>
            </select>
          </div>
          <div className="form-group">
            <input
              type="number"
              name="guests"
              placeholder="Number of Guests"
              min="1"
              value={formData.guests}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <textarea
              name="message"
              placeholder="Any special requests or messages..."
              rows="4"
              value={formData.message}
              onChange={handleChange}
            ></textarea>
          </div>
          <button type="submit" className="submit-btn" onClick={createRipple}>
            Send RSVP
          </button>
        </form>
      </div>
    </section>
  )
}

export default RSVP
