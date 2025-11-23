export function initAnimations() {
  // Intersection Observer for reveal animations
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observe all elements with reveal classes
  const revealElements = document.querySelectorAll('.reveal-element');
  const revealTextElements = document.querySelectorAll('.reveal-text');
  
  revealElements.forEach(element => {
    observer.observe(element);
  });
  
  revealTextElements.forEach(element => {
    observer.observe(element);
  });
  
  // Parallax effect for hero section
  const heroSection = document.getElementById('hero');
  
  if (heroSection) {
    window.addEventListener('scroll', () => {
      const scrollPosition = window.scrollY;
      const heroImage = heroSection.querySelector('.hero-image img');
      
      if (heroImage) {
        // Apply parallax effect
        heroImage.style.transform = `translateY(${scrollPosition * 0.2}px)`;
      }
    });
  }
  
  // Product card hover effects
  const productCards = document.querySelectorAll('.product-card');
  
  productCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.classList.add('hovered');
    });
    
    card.addEventListener('mouseleave', () => {
      card.classList.remove('hovered');
    });
  });
  
  // Feature card hover effects
  const featureCards = document.querySelectorAll('.feature-card');
  
  featureCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.classList.add('hovered');
    });
    
    card.addEventListener('mouseleave', () => {
      card.classList.remove('hovered');
    });
  });
}