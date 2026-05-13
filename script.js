// Scroll Reveal Animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
});

// Navigation Background Change on Scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.padding = '1rem 2rem';
        nav.style.background = 'rgba(7, 9, 7, 0.95)';
    } else {
        nav.style.padding = '1.5rem 2rem';
        nav.style.background = 'rgba(7, 9, 7, 0.8)';
    }
});

// Form Submission Handling
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulate sending animation
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = '전송 중...';
        btn.disabled = true;

        setTimeout(() => {
            alert('감사합니다! 메시지가 성공적으로 전송되었습니다.');
            contactForm.reset();
            btn.innerText = originalText;
            btn.disabled = false;
        }, 1500);
    });
}

// Mobile Menu Placeholder (If needed in future)
// For now, responsive CSS hides nav links, but we could add a toggle here.
