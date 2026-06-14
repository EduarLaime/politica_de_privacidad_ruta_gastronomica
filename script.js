/* 
==================================================
  Guía: Gastronomía Sacabeña - Interactive Script
  Developer: NovaCode
==================================================
*/

document.addEventListener('DOMContentLoaded', () => {
    // 1. Intersection Observer for Fade-In Effects on Scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: Stop observing once it's visible to only animate once
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const sections = document.querySelectorAll('.section-block');
    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // 2. Active Link Highlighting in Table of Contents on Scroll
    const mainContent = document.querySelector('.content');
    const navLinks = document.querySelectorAll('.toc a');

    const updateActiveLink = () => {
        let fromTop = window.scrollY + 150; // Offset for header/padding

        sections.forEach(section => {
            if (
                section.offsetTop <= fromTop &&
                section.offsetTop + section.offsetHeight > fromTop
            ) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (section.getAttribute('id') === link.getAttribute('href').substring(1)) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', updateActiveLink);

    // 3. Smooth Scrolling for TOC Links (Fallback if CSS scroll-behavior is not supported)
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 40, // Adjust for top spacing
                    behavior: 'smooth'
                });
            }
        });
    });

    // Initialize state
    updateActiveLink();
});
