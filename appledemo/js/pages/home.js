import { createHeroSection } from '../components/hero.js';
import { createFeaturesSection } from '../components/features.js';
import { createShowcaseSection } from '../components/showcase.js';
import { createTestimonialsSection } from '../components/testimonials.js';
import { createContactSection } from '../components/contact.js';
import { createFooter } from '../components/footer.js';

export function renderHomePage() {
  const app = document.getElementById('app');
  
  // Create header/navigation
  const header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = `
    <div class="container">
      <a href="#" class="logo">Horizon</a>
      <nav class="main-nav">
        <ul>
          <li><a href="#features" class="nav-link">Features</a></li>
          <li><a href="#showcase" class="nav-link">Products</a></li>
          <li><a href="#testimonials" class="nav-link">Reviews</a></li>
          <li><a href="#contact" class="nav-link">Contact</a></li>
        </ul>
      </nav>
      <div class="nav-controls">
        <button id="theme-toggle" aria-label="Toggle dark/light mode">
          <svg class="sun-icon" viewBox="0 0 24 24" width="24" height="24">
            <path d="M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm0-15a1 1 0 0 1 1 1v1a1 1 0 0 1-2 0V5a1 1 0 0 1 1-1zm0 15a1 1 0 0 1 1 1v1a1 1 0 0 1-2 0v-1a1 1 0 0 1 1-1zM5 12a1 1 0 0 1-1-1 1 1 0 0 1 1-1h1a1 1 0 0 1 0 2H5zm15 0a1 1 0 0 1-1-1 1 1 0 0 1 1-1h1a1 1 0 0 1 0 2h-1zM6.7 6.7a1 1 0 0 1 0-1.4l.7-.7a1 1 0 0 1 1.4 1.4l-.7.7a1 1 0 0 1-1.4 0zm9.9 9.9a1 1 0 0 1 0-1.4l.7-.7a1 1 0 0 1 1.4 1.4l-.7.7a1 1 0 0 1-1.4 0zm-9.9 0a1 1 0 0 1-1.4 0l-.7-.7a1 1 0 0 1 1.4-1.4l.7.7a1 1 0 0 1 0 1.4zm9.9-9.9a1 1 0 0 1-1.4 0l-.7-.7a1 1 0 0 1 1.4-1.4l.7.7a1 1 0 0 1 0 1.4z"/>
          </svg>
          <svg class="moon-icon" viewBox="0 0 24 24" width="24" height="24">
            <path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z"/>
          </svg>
        </button>
        <button class="menu-toggle" aria-label="Toggle menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
  `;
  
  // Create main content
  const main = document.createElement('main');
  
  // Add sections
  main.appendChild(createHeroSection());
  main.appendChild(createFeaturesSection());
  main.appendChild(createShowcaseSection());
  main.appendChild(createTestimonialsSection());
  main.appendChild(createContactSection());
  
  // Create footer
  const footer = createFooter();
  
  // Add all elements to the page
  app.appendChild(header);
  app.appendChild(main);
  app.appendChild(footer);
}