document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Menu Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const header = document.querySelector('.site-header');
    const navLinks = document.querySelectorAll('.nav-links a, .nav-actions a');
    
    hamburger.addEventListener('click', () => {
        header.classList.toggle('nav-active');
    });

    // Close mobile menu when clicking any link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (header.classList.contains('nav-active')) {
                header.classList.remove('nav-active');
            }
        });
    });

    // --- Smooth Scroll Observer for Fade-up Animation ---
    const reveals = document.querySelectorAll('.reveal');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Run once
            }
        });
    }, revealOptions);

    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });
});