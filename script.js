/* 
  2026 Taiwan International Orchid Show - Scripts
  Smooth scroll, fade-in animations, and interactive elements.
*/

document.addEventListener('DOMContentLoaded', () => {

  // Navbar background change on scroll
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.style.background = 'rgba(255, 255, 255, 0.8)';
      nav.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
    } else {
      nav.style.background = 'rgba(255, 255, 255, 0.1)';
      nav.style.boxShadow = 'none';
    }
  });

  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-active');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Add fade-in-up class to elements
  const animElements = document.querySelectorAll('.about-card, .timeline-item, .section-header');
  animElements.forEach(el => {
    el.classList.add('reveal-init');
    observer.observe(el);
  });

  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach(el => {
    observer.observe(el);
  });

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });

  // Activity CTA button click simulator
  const cta = document.querySelector('.cta-button');
  cta.addEventListener('click', (e) => {
    if (cta.getAttribute('href') === '#register') {
      e.preventDefault();
      alert('2026 報名系統將於 2025 年 12 月正式開放，敬請期待！');
    }
  });

});
