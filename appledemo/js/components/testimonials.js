export function createTestimonialsSection() {
  const section = document.createElement('section');
  section.id = 'testimonials';
  section.className = 'testimonials-section';
  
  section.innerHTML = `
    <div class="container">
      <h2 class="section-title">What Our Customers Say</h2>
      <p class="section-subtitle">Real experiences from real people</p>
      
      <div class="testimonials-slider">
        <div class="testimonial-card reveal-element">
          <div class="testimonial-rating">★★★★★</div>
          <blockquote>
            "The HorizonBook Pro has transformed how I work. The battery life is incredible, and the performance is unmatched for creative professionals."
          </blockquote>
          <div class="testimonial-author">
            <img src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Alex Thompson" class="author-image" />
            <div class="author-info">
              <div class="author-name">Alex Thompson</div>
              <div class="author-title">Graphic Designer</div>
            </div>
          </div>
        </div>
        
        <div class="testimonial-card reveal-element">
          <div class="testimonial-rating">★★★★★</div>
          <blockquote>
            "I've been using the HorizonPhone 15 for three months, and the camera quality is simply mind-blowing. Night mode photos look like they were taken in daylight."
          </blockquote>
          <div class="testimonial-author">
            <img src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Sarah Johnson" class="author-image" />
            <div class="author-info">
              <div class="author-name">Sarah Johnson</div>
              <div class="author-title">Photographer</div>
            </div>
          </div>
        </div>
        
        <div class="testimonial-card reveal-element">
          <div class="testimonial-rating">★★★★★</div>
          <blockquote>
            "The HorizonWatch Ultra has been a game-changer for my fitness journey. The health insights are accurate and the battery lasts for days."
          </blockquote>
          <div class="testimonial-author">
            <img src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Michael Chen" class="author-image" />
            <div class="author-info">
              <div class="author-name">Michael Chen</div>
              <div class="author-title">Fitness Instructor</div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="testimonial-controls">
        <button class="testimonial-nav prev" aria-label="Previous testimonial">
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
          </svg>
        </button>
        <div class="testimonial-dots">
          <button class="dot active" aria-label="Testimonial 1"></button>
          <button class="dot" aria-label="Testimonial 2"></button>
          <button class="dot" aria-label="Testimonial 3"></button>
        </div>
        <button class="testimonial-nav next" aria-label="Next testimonial">
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
          </svg>
        </button>
      </div>
    </div>
  `;
  
  return section;
}