export function createHeroSection() {
  const section = document.createElement('section');
  section.id = 'hero';
  section.className = 'hero-section';
  
  section.innerHTML = `
    <div class="container">
      <div class="hero-content">
        <h1 class="reveal-text">Reimagine what's possible</h1>
        <p class="reveal-text">Introducing our newest innovation. Designed to transform your experience with unparalleled performance and elegance.</p>
        <div class="cta-buttons reveal-element">
          <a href="#showcase" class="button primary">Explore Products</a>
          <a href="#features" class="button secondary">Learn More</a>
        </div>
      </div>
      <div class="hero-image reveal-element">
        <img src="https://images.pexels.com/photos/1619651/pexels-photo-1619651.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Premium product showcase" />
      </div>
    </div>
  `;
  
  return section;
}