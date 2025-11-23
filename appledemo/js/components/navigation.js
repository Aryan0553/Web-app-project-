export function initNavigation() {
  // Mobile menu toggle functionality
  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('.main-nav');
  
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      mainNav.classList.toggle('active');
      menuToggle.classList.toggle('active');
    });
  }
  
  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Close mobile menu if open
      if (mainNav.classList.contains('active')) {
        mainNav.classList.remove('active');
        menuToggle.classList.remove('active');
      }
      
      // Get the target section
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        // Smooth scroll to the target
        targetSection.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });
  
  // Header scroll behavior
  const header = document.querySelector('.site-header');
  
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }
  
  // Testimonial navigation
  const prevButton = document.querySelector('.testimonial-nav.prev');
  const nextButton = document.querySelector('.testimonial-nav.next');
  const dots = document.querySelectorAll('.testimonial-dots .dot');
  const testimonials = document.querySelectorAll('.testimonial-card');
  
  let currentTestimonial = 0;
  
  function showTestimonial(index) {
    // Hide all testimonials
    testimonials.forEach((testimonial, i) => {
      testimonial.style.display = 'none';
      dots[i].classList.remove('active');
    });
    
    // Show the selected testimonial
    testimonials[index].style.display = 'block';
    dots[index].classList.add('active');
    currentTestimonial = index;
  }
  
  if (prevButton && nextButton && dots.length > 0 && testimonials.length > 0) {
    // Initial setup
    showTestimonial(0);
    
    // Navigate through testimonials
    prevButton.addEventListener('click', () => {
      const newIndex = currentTestimonial === 0 ? testimonials.length - 1 : currentTestimonial - 1;
      showTestimonial(newIndex);
    });
    
    nextButton.addEventListener('click', () => {
      const newIndex = currentTestimonial === testimonials.length - 1 ? 0 : currentTestimonial + 1;
      showTestimonial(newIndex);
    });
    
    // Dot navigation
    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        showTestimonial(index);
      });
    });
    
    // Auto-rotate testimonials
    setInterval(() => {
      const newIndex = currentTestimonial === testimonials.length - 1 ? 0 : currentTestimonial + 1;
      showTestimonial(newIndex);
    }, 6000);
  }
  
  // Add form submission handler
  const contactForm = document.getElementById('contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Get form values
      const name = contactForm.elements.name.value;
      const email = contactForm.elements.email.value;
      const subject = contactForm.elements.subject.value;
      const message = contactForm.elements.message.value;
      
      // In a real app, we would send this data to a server
      console.log('Form submitted:', { name, email, subject, message });
      
      // Display success message
      contactForm.innerHTML = `
        <div class="form-success">
          <svg viewBox="0 0 24 24" width="48" height="48">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
          <h3>Thank You!</h3>
          <p>Your message has been sent successfully. We'll get back to you soon.</p>
        </div>
      `;
    });
  }
}