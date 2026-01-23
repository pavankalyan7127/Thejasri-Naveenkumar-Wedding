import { useRef, useEffect, useState } from 'react'
import '../styles.css'
import brideImage from '../assets/About bride and groom/bride.JPG'
import groomImage from '../assets/About bride and groom/Groom.JPG'

function Story() {
  const sectionRef = useRef(null)
  const brideSectionRef = useRef(null)
  const groomSectionRef = useRef(null)
  const timelineRef = useRef(null)
  const [pointerPosition, setPointerPosition] = useState(0)
  const [brideActive, setBrideActive] = useState(false)
  const [groomActive, setGroomActive] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || !brideSectionRef.current || !groomSectionRef.current) return

      const section = sectionRef.current
      const brideSection = brideSectionRef.current
      const groomSection = groomSectionRef.current
      
      const sectionRect = section.getBoundingClientRect()
      const brideRect = brideSection.getBoundingClientRect()
      const groomRect = groomSection.getBoundingClientRect()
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

      // Check if bride section is active (pointer has reached it)
      const brideCenter = brideRect.top + scrollY + brideRect.height / 2
      const brideActive = currentScroll >= brideCenter - 100
      setBrideActive(brideActive)

      // Check if groom section is active (pointer has reached it)
      const groomCenter = groomRect.top + scrollY + groomRect.height / 2
      const groomActive = currentScroll >= groomCenter - 100
      setGroomActive(groomActive)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section ref={sectionRef} className="about-section" id="story">
      <div className="container">
        <h2 className="section-title">About the Groom & Bride</h2>
        
        {/* Timeline Structure */}
        <div className="timeline-container">
          {/* Vertical White Line */}
          <div ref={timelineRef} className="timeline-line"></div>
          
          {/* Red Pointer */}
          <div 
            className="timeline-pointer"
            style={{
              top: `${pointerPosition}%`,
              transform: 'translate(-50%, -50%)'
            }}
          ></div>

          {/* Bride Section - Image LEFT, Text RIGHT */}
          <div ref={brideSectionRef} className="about-item bride-item">
            <div className="about-image-container">
              <div 
                className={`about-image-wrapper ${brideActive ? 'active' : ''}`}
              >
                <img 
                  src={brideImage} 
                  alt="Bride" 
                  className="about-image"
                />
              </div>
              <div className="timeline-connector connector-left"></div>
            </div>
            <div 
              className={`about-text-container ${brideActive ? 'active' : ''}`}
            >
              <h3 className="about-title">THEJASRI </h3>
              <h5 className='degree'>B.Sc. (Maths), M.Sc. (Data Science) <br /> Business Analyst, Ninjacart, Bangalore</h5>
              <p className="about-text">
                A beautiful soul with a heart full of love and dreams. Thejasri brings joy and warmth 
                to everyone around her. Her kindness, grace, and infectious smile light up every room she enters.
              </p>
              
            </div>
          </div>

          {/* Groom Section - Image RIGHT, Text LEFT */}
          <div ref={groomSectionRef} className="about-item groom-item">
            <div 
              className={`about-text-container ${groomActive ? 'active' : ''}`}
            >
              <h3 className="about-title">NAVEENKUMAR</h3>
              <h5 className='degree'>B.C.A.,  M.Tech., <br /> Senior Associate Consultant(VMware), Infosys, Bangalore</h5>
              <p className="about-text">
                A charming gentleman with a heart of gold. Naveen is known for his warmth, humor, and 
                unwavering dedication to those he loves. His presence brings comfort and happiness to everyone.
              </p>
              
            </div>
            <div className="about-image-container">
              <div 
                className={`about-image-wrapper ${groomActive ? 'active' : ''}`}
              >
                <img 
                  src={groomImage} 
                  alt="Groom" 
                  className="about-image"
                />
              </div>
              <div className="timeline-connector connector-right"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Story
