// ============ MENU MOBILE ============
const burger = document.getElementById('burger');
const navList = document.querySelector('.nav-list');
const navLinks = document.querySelectorAll('.nav-link');

burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    navList.classList.toggle('active');
});

// Fermer le menu quand on clique sur un lien
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        burger.classList.remove('active');
        navList.classList.remove('active');
    });
});

// ============ HEADER AU SCROLL ============
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ============ ANIMATION AU SCROLL ============
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in, .service-card, .testimonial').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// ============ COMPTEURS ANIMÉS ============
const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = +counter.getAttribute('data-target');
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += step;
                if (current < target) {
                    counter.textContent = Math.ceil(current) + '+';
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target + '+';
                }
            };
            updateCounter();
            counterObserver.unobserve(counter);
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));

// ============ EFFET DE TYPING ============
const typedElement = document.getElementById('typed');
const words = ['Développeur', 'Designer', 'Marketeur', 'Créateur'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
        typedElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typedElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 300;
    }

    setTimeout(type, typeSpeed);
}

type();

// ============ FORMULAIRE DE CONTACT ============
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    // Validation simple
    if (!name || !email || !subject || !message) {
        formStatus.textContent = '❌ Veuillez remplir tous les champs';
        formStatus.className = 'form-status error';
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        formStatus.textContent = '❌ Email invalide';
        formStatus.className = 'form-status error';
        return;
    }

    // Simulation d'envoi
    formStatus.textContent = '⏳ Envoi en cours...';
    formStatus.className = 'form-status';

    setTimeout(() => {
        formStatus.textContent = '✅ Message envoyé avec succès ! Je vous répondrai bientôt.';
        formStatus.className = 'form-status success';
        contactForm.reset();

        // Masquer le message après 5 secondes
        setTimeout(() => {
            formStatus.textContent = '';
        }, 5000);
    }, 1500);

    /* 
    // Pour un vrai envoi, utilisez un service comme Formspree, EmailJS, ou votre backend :
    fetch('https://formspree.io/f/VOTRE_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message })
    })
    .then(response => { ... })
    */
});

// ============ SMOOTH SCROLL POUR LES LIENS ============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            const offset = 80;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============ MESSAGE D'ACCUEIL ============
console.log('%c👋 Bienvenue sur mon portfolio !', 'color: #6366f1; font-size: 20px; font-weight: bold;');
console.log('%cSite créé avec ❤️', 'color: #ec4899; font-size: 14px;');
