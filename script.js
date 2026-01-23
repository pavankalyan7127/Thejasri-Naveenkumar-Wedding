// Countdown Timer
function updateCountdown() {
    const weddingDate = new Date('2026-01-23T19:00:00').getTime();
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance > 0) {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    } else {
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
    }
}

// Update countdown every second
setInterval(updateCountdown, 1000);
updateCountdown();

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Add parallax effect based on scroll position
            if (entry.target.classList.contains('gallery-item')) {
                const rect = entry.target.getBoundingClientRect();
                const scrollY = window.scrollY;
                const elementTop = rect.top + scrollY;
                const windowHeight = window.innerHeight;
                const scrollProgress = (scrollY - elementTop + windowHeight) / (windowHeight * 2);
                
                if (scrollProgress > 0 && scrollProgress < 1) {
                    const translateY = (scrollProgress - 0.5) * 30;
                    entry.target.style.transform = `translateY(${translateY}px) scale(1)`;
                }
            }
        }
    });
}, observerOptions);

// Observe all elements with animate-on-scroll class
document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// Parallax effect for hero section
let lastScrollY = 0;
let ticking = false;

function updateParallax() {
    const scrollY = window.scrollY;
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    
    if (hero && scrollY < window.innerHeight) {
        const parallaxValue = scrollY * 0.5;
        heroContent.style.transform = `translateY(${parallaxValue}px)`;
        heroContent.style.opacity = 1 - (scrollY / window.innerHeight) * 0.5;
    }

    // Animate decorative circles
    const circles = document.querySelectorAll('.decorative-circle');
    circles.forEach((circle, index) => {
        const speed = (index + 1) * 0.1;
        const translateY = scrollY * speed;
        const translateX = Math.sin(scrollY * 0.01 + index) * 20;
        circle.style.transform = `translate(${translateX}px, ${translateY}px)`;
    });

    // Animate mandalas
    const mandalas = document.querySelectorAll('.mandala');
    mandalas.forEach((mandala, index) => {
        const speed = (index + 1) * 0.05;
        const rotate = scrollY * speed;
        mandala.style.transform = `rotate(${rotate}deg)`;
    });

    // Animate flower petals
    const petals = document.querySelectorAll('.flower-petal');
    petals.forEach((petal, index) => {
        const speed = (index + 1) * 0.08;
        const translateY = scrollY * speed;
        const translateX = Math.cos(scrollY * 0.01 + index) * 30;
        petal.style.transform = `translate(${translateX}px, ${translateY}px) rotate(${scrollY * 0.1}deg)`;
    });

    // Parallax for timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        const elementTop = rect.top + window.scrollY;
        const scrollProgress = (scrollY - elementTop + window.innerHeight) / (window.innerHeight * 1.5);
        
        if (scrollProgress > 0 && scrollProgress < 1) {
            const translateX = index % 2 === 0 
                ? (scrollProgress - 0.5) * -30 
                : (scrollProgress - 0.5) * 30;
            item.style.transform = `translateX(${translateX}px)`;
        }
    });

    // Parallax for gallery items
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        const elementTop = rect.top + window.scrollY;
        const scrollProgress = (scrollY - elementTop + window.innerHeight) / (window.innerHeight * 1.5);
        
        if (scrollProgress > 0 && scrollProgress < 1) {
            const rotate = (scrollProgress - 0.5) * 5;
            const scale = 0.95 + (scrollProgress * 0.1);
            item.style.transform = `rotate(${rotate}deg) scale(${scale})`;
        }
    });

    // Parallax for story cards
    const storyCards = document.querySelectorAll('.story-card');
    storyCards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const elementTop = rect.top + window.scrollY;
        const scrollProgress = (scrollY - elementTop + window.innerHeight) / (window.innerHeight * 1.5);
        
        if (scrollProgress > 0 && scrollProgress < 1) {
            const translateY = (scrollProgress - 0.5) * -20;
            card.style.transform = `translateY(${translateY}px)`;
        }
    });

    lastScrollY = scrollY;
    ticking = false;
}

function requestTick() {
    if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
    }
}

window.addEventListener('scroll', requestTick);
updateParallax();

// RSVP Form Submission
const rsvpForm = document.querySelector('.rsvp-form');
if (rsvpForm) {
    rsvpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(rsvpForm);
        const name = rsvpForm.querySelector('input[type="text"]').value;
        const email = rsvpForm.querySelector('input[type="email"]').value;
        
        // Show success message (in a real app, you'd send this to a server)
        alert(`Thank you ${name}! Your RSVP has been received. We'll send a confirmation to ${email}.`);
        
        // Reset form
        rsvpForm.reset();
    });
}

// Add scroll-triggered animations to section titles
const sectionTitles = document.querySelectorAll('.section-title');
const titleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.8s ease-out';
        }
    });
}, { threshold: 0.5 });

sectionTitles.forEach(title => {
    titleObserver.observe(title);
});

// Add hover effects to countdown items
const countdownItems = document.querySelectorAll('.countdown-item');
countdownItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateY(-10px) scale(1.05)';
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateY(0) scale(1)';
    });
});

// Add ripple effect to buttons
function createRipple(event) {
    const button = event.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
    circle.classList.add('ripple');

    const ripple = button.getElementsByClassName('ripple')[0];
    if (ripple) {
        ripple.remove();
    }

    button.appendChild(circle);
}

const buttons = document.querySelectorAll('.submit-btn, .directions-btn');
buttons.forEach(button => {
    button.addEventListener('click', createRipple);
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .submit-btn, .directions-btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize animations on load
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    
    // Trigger initial animations
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.classList.add('animate-fade-in');
    }
});
