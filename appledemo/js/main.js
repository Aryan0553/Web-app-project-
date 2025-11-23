import { initNavigation } from './components/navigation.js';
import { initAnimations } from './utils/animations.js';
import { renderHomePage } from './pages/home.js';
import { initThemeToggle } from './utils/theme.js';

// Initialize the website
document.addEventListener('DOMContentLoaded', () => {
  // Render the main content
  renderHomePage();
  
  // Initialize components
  initNavigation();
  initAnimations();
  initThemeToggle();
});