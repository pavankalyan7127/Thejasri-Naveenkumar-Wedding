import { useRef, useEffect, useState } from 'react'
import '../styles.css'
import arrivalImage from '../assets/Marriage Schedule/Bride & Groom Arrival.png'
import djPartyImage from '../assets/Marriage Schedule/DJ Party Begins.png'
import receptionImage from '../assets/Marriage Schedule/Reception.png'
import dinnerImage from '../assets/Marriage Schedule/Dinner.png'
import muhurthamImage from '../assets/Marriage Schedule/Muhurtham.png'
import breakfastImage from '../assets/Marriage Schedule/Breakfast.png'

function Timeline() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const timelineRef = useRef(null)
  const timelineItems = useRef([])
  const [pointerPosition, setPointerPosition] = useState(0)
  const [activeItems, setActiveItems] = useState({})
  const [titleInView, setTitleInView] = useState(false)
  const [isMorning, setIsMorning] = useState(false)

  // Map titles to images
  const imageMap = {
    'Bride & Groom Arrival': arrivalImage,
    'DJ Party Begins': djPartyImage,
    'Reception': receptionImage,
    'Dinner': dinnerImage,
    'Muhurtham': muhurthamImage,
    'Breakfast': breakfastImage
  }

  const events = [
    {
      time: '21st February 2026, 06:30 PM',
      title: 'Bride & Groom Arrival',
      description: 'The grand entrance where all eyes and hearts welcome the couple.'
    },

    {
      time: '21st February 2026, 06:45 PM',
      title: 'DJ Party Begins',
      description: 'Lights up, beats drop, and the celebration hits the dance floor.'
    },
    {
      time: '21st February 2026, 7:00 PM',
      title: 'Reception',
      description: 'An elegant evening of smiles, greetings, and heartfelt wishes.'
    },
    {
      time: '21st February 2026, 7:30 PM',
      title: 'Dinner',
      description: 'A delicious feast served with love and togetherness.'
    },
    {
      time: '22nd February 2026, 7:30 AM',
      title: 'Muhurtham',
      description: 'The sacred moment when two souls are forever united.'
    },
    {
      time: '22nd February 2026, 7:30 AM',
      title: 'Breakfast',
      description: 'A warm morning meal shared as newly joined families.'
    }

  ]

  useEffect(() => {
    const el = titleRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setTitleInView(entry.isIntersecting),
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return

      const section = sectionRef.current
      const sectionRect = section.getBoundingClientRect()
      const windowHeight = window.innerHeight
      const scrollY = window.scrollY

      // Calculate section boundaries
      const sectionTop = sectionRect.top + scrollY
      const sectionBottom = sectionRect.bottom + scrollY
      const totalHeight = sectionBottom - sectionTop
      
      // Current scroll position relative to section
      const currentScroll = scrollY + windowHeight * 0.5
      const relativeScroll = currentScroll - sectionTop
      
      // Calculate pointer position (0 to 100%)
      const progress = Math.min(Math.max(relativeScroll / totalHeight, 0), 1)
      setPointerPosition(progress * 100)

      // Check which items are active - only the one closest to pointer
      const newActiveItems = {}
      let closestIndex = -1
      let closestDistance = Infinity
      
      // Calculate pointer's absolute position on the timeline
      const pointerAbsolutePosition = sectionTop + relativeScroll
      
      // First, initialize all items as inactive
      timelineItems.current.forEach((item, index) => {
        if (item) {
          newActiveItems[index] = false
        }
      })
      
      // Then find the closest item
      timelineItems.current.forEach((item, index) => {
        if (item) {
          const itemRect = item.getBoundingClientRect()
          const itemCenter = itemRect.top + scrollY + (itemRect.height / 2)
          
          // Calculate distance from pointer to item center
          const distance = Math.abs(pointerAbsolutePosition - itemCenter)
          
          // Track the closest item
          if (distance < closestDistance) {
            closestDistance = distance
            closestIndex = index
          }
        }
      })
      
      // Only activate the closest item if it's within reasonable range (200px)
      if (closestIndex !== -1 && closestDistance < 200) {
        newActiveItems[closestIndex] = true
      }

      // Night (cards 1–4) vs morning (cards 5–6): switch when pointer reaches 5th card
      const fifthItem = timelineItems.current[4]
      let morning = false
      if (fifthItem) {
        const fifthRect = fifthItem.getBoundingClientRect()
        const fifthTop = fifthRect.top + scrollY
        morning = pointerAbsolutePosition >= fifthTop
      }
      setIsMorning(morning)
      
      setActiveItems(newActiveItems)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section ref={sectionRef} className="timeline-section" id="schedule">
      <div
        className="timeline-section-bg-overlay"
        style={{ opacity: isMorning ? 1 : 0 }}
        aria-hidden="true"
      />
      <div className="container timeline-section-content">
        <h2
          ref={titleRef}
          className={`section-title wedding-schedule ${titleInView ? 'wedding-schedule-animate' : ''}`}
        >
          Wedding Schedule
        </h2>
        <div ref={timelineRef} className="timeline">
          {/* Vertical White Line */}
          <div className="timeline-vertical-line"></div>
          
          {/* Red Pointer */}
          <div 
            className="timeline-scroll-pointer"
            style={{
              top: `${pointerPosition}%`,
              transform: 'translate(-50%, -50%)'
            }}
          ></div>

          {events.map((event, index) => (
            <div
              key={index}
              ref={(el) => (timelineItems.current[index] = el)}
              className={`timeline-item ${activeItems[index] ? 'active' : ''}`}
            >
              <div className="timeline-content">
                <div className="timeline-time">{event.time}</div>
                <h3>{event.title}</h3>
                {imageMap[event.title] && (
                  <div className="timeline-image-wrapper">
                    <img 
                      src={imageMap[event.title]} 
                      alt={event.title}
                      className="timeline-image"
                    />
                  </div>
                )}
                <p>{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Timeline
