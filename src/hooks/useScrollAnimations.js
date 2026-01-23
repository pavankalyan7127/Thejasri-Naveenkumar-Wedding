import { useEffect } from 'react'

export function useScrollAnimations() {
  useEffect(() => {
    let lastScrollY = 0
    let ticking = false

    const updateParallax = () => {
      const scrollY = window.scrollY
      const hero = document.querySelector('.hero')
      const heroContent = document.querySelector('.hero-content')

      if (hero && scrollY < window.innerHeight) {
        const parallaxValue = scrollY * 0.5
        if (heroContent) {
          heroContent.style.transform = `translateY(${parallaxValue}px)`
          heroContent.style.opacity = 1 - (scrollY / window.innerHeight) * 0.5
        }
      }

      // Animate decorative circles
      const circles = document.querySelectorAll('.decorative-circle')
      circles.forEach((circle, index) => {
        const speed = (index + 1) * 0.1
        const translateY = scrollY * speed
        const translateX = Math.sin(scrollY * 0.01 + index) * 20
        circle.style.transform = `translate(${translateX}px, ${translateY}px)`
      })

      // Animate mandalas
      const mandalas = document.querySelectorAll('.mandala')
      mandalas.forEach((mandala, index) => {
        const speed = (index + 1) * 0.05
        const rotate = scrollY * speed
        mandala.style.transform = `rotate(${rotate}deg)`
      })

      // Animate flower petals
      const petals = document.querySelectorAll('.flower-petal')
      petals.forEach((petal, index) => {
        const speed = (index + 1) * 0.08
        const translateY = scrollY * speed
        const translateX = Math.cos(scrollY * 0.01 + index) * 30
        petal.style.transform = `translate(${translateX}px, ${translateY}px) rotate(${scrollY * 0.1}deg)`
      })

      // Timeline items should stay fixed - no parallax animation
      // Removed parallax for timeline items to keep them fixed during scroll

      // Parallax for gallery items
      const galleryItems = document.querySelectorAll('.gallery-item')
      galleryItems.forEach((item, index) => {
        const rect = item.getBoundingClientRect()
        const elementTop = rect.top + window.scrollY
        const scrollProgress = (scrollY - elementTop + window.innerHeight) / (window.innerHeight * 1.5)

        if (scrollProgress > 0 && scrollProgress < 1) {
          const rotate = (scrollProgress - 0.5) * 5
          const scale = 0.95 + scrollProgress * 0.1
          item.style.transform = `rotate(${rotate}deg) scale(${scale})`
        }
      })

      // Parallax for story cards
      const storyCards = document.querySelectorAll('.story-card')
      storyCards.forEach((card, index) => {
        const rect = card.getBoundingClientRect()
        const elementTop = rect.top + window.scrollY
        const scrollProgress = (scrollY - elementTop + window.innerHeight) / (window.innerHeight * 1.5)

        if (scrollProgress > 0 && scrollProgress < 1) {
          const translateY = (scrollProgress - 0.5) * -20
          card.style.transform = `translateY(${translateY}px)`
        }
      })

      lastScrollY = scrollY
      ticking = false
    }

    const requestTick = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateParallax)
        ticking = true
      }
    }

    window.addEventListener('scroll', requestTick)
    updateParallax()

    // Add scroll-triggered animations to section titles
    const sectionTitles = document.querySelectorAll('.section-title')
    const titleObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.8s ease-out'
          }
        })
      },
      { threshold: 0.5 }
    )

    sectionTitles.forEach((title) => {
      titleObserver.observe(title)
    })

    return () => {
      window.removeEventListener('scroll', requestTick)
      sectionTitles.forEach((title) => {
        titleObserver.unobserve(title)
      })
    }
  }, [])
}
