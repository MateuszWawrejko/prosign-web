// ===== SCROLL REVEAL ANIMATION =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const delay = parseFloat(entry.target.dataset.revealDelay) || 0;
            entry.target.style.animation = `slide-up 0.8s ease-out ${delay}s forwards`;
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with data-reveal attribute and assign JS-controlled delays
document.querySelectorAll('[data-reveal]').forEach((element, i) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(40px)';
    // staggered delays (0.1s, 0.25s, 0.4s, ...)
    element.dataset.revealDelay = (0.1 + i * 0.15).toString();
    observer.observe(element);
});

// ===== FORM HANDLING =====
const inquiryForm = document.getElementById('inquiryForm');

if (inquiryForm) {
    inquiryForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Collect form data
        const formData = new FormData(inquiryForm);
        const data = {
            name: formData.get('name'),
            company: formData.get('company'),
            phone: formData.get('phone'),
            message: formData.get('message'),
            timestamp: new Date().toISOString()
        };

        // Log form submission (replace with actual backend endpoint)
        console.log('Inquiry submitted:', data);

        // Show success message
        const button = inquiryForm.querySelector('button[type="submit"]');
        const originalText = button.textContent;
        button.textContent = '✓ Message Sent!';
        button.style.background = 'linear-gradient(135deg, #00ABBD 0%, #374CA0 100%)';

        // Reset form
        inquiryForm.reset();

        // Restore button after 3 seconds
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
        }, 3000);

        // In production, send to backend:
        /*
        try {
            const response = await fetch('/api/inquiry', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            if (response.ok) {
                // Show success
            }
        } catch (error) {
            console.error('Submission error:', error);
        }
        */
    });
}

// ===== SMOOTH SCROLL FOR CTA BUTTONS =====
document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('click', (e) => {
        // If it's the hero CTA button, scroll to contact section
        if (button.closest('.hero')) {
            e.preventDefault();
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== KEYBOARD SHORTCUTS (Optional) =====
document.addEventListener('keydown', (e) => {
    // Press 'C' to scroll to contact — ignore if typing in a form field
    if (e.key === 'c' || e.key === 'C') {
        const active = document.activeElement;
        if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable)) {
            return; // don't trigger while user is typing
        }
        const contactEl = document.getElementById('contact');
        if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
    }
});

// ===== DYNAMIC GLOW EFFECT ON MOUSE MOVE (Optional Enhancement) =====
const heroGlow = document.querySelector('.hero-glow');
if (heroGlow) {
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        heroGlow.style.transform = `translate(calc(-50% + ${x * 20}px), calc(-50% + ${y * 20}px))`;
    });
}

// ===== SCROLL-TRIGGERED PARALLAX (Subtle) =====
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heroGlow = document.querySelector('.hero-glow');
    
    if (heroGlow && scrollY < window.innerHeight) {
        heroGlow.style.transform = `translate(-50%, calc(-50% + ${scrollY * 0.3}px))`;
    }
});
 
