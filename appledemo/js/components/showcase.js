export function createShowcaseSection() {
  const section = document.createElement('section');
  section.id = 'showcase';
  section.className = 'showcase-section';
  
  section.innerHTML = `
    <div class="container">
      <h2 class="section-title">Product Showcase</h2>
      <p class="section-subtitle">Explore our latest offerings</p>
      
      <div class="product-showcase">
        <div class="product-card reveal-element">
          <div class="product-image">
            <img src="https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Premium laptop" />
          </div>
          <div class="product-info">
            <h3>HorizonBook Pro</h3>
            <p>Our thinnest and most powerful laptop ever, featuring the new M2 chip.</p>
            <div class="product-price">From $1,299</div>
            <button class="button primary">Learn More</button>
          </div>
        </div>
        
        <div class="product-card reveal-element">
          <div class="product-image">
            <img src="https://images.pexels.com/photos/1298601/pexels-photo-1298601.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Premium smartphone" />
          </div>
          <div class="product-info">
            <h3>HorizonPhone 15</h3>
            <p>Revolutionary camera system with unprecedented low-light performance.</p>
            <div class="product-price">From $999</div>
            <button class="button primary">Learn More</button>
          </div>
        </div>
        
        <div class="product-card reveal-element">
          <div class="product-image">
            <img src="https://images.pexels.com/photos/2113994/pexels-photo-2113994.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Premium smartwatch" />
          </div>
          <div class="product-info">
            <h3>HorizonWatch Ultra</h3>
            <p>Advanced health monitoring and fitness tracking in an elegant design.</p>
            <div class="product-price">From $399</div>
            <button class="button primary">Learn More</button>
          </div>
        </div>
      </div>
    </div>
  `;
  
  return section;
}