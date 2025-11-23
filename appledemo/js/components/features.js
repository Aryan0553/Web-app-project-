export function createFeaturesSection() {
  const section = document.createElement('section');
  section.id = 'features';
  section.className = 'features-section';
  
  section.innerHTML = `
    <div class="container">
      <h2 class="section-title">Breakthrough Features</h2>
      <p class="section-subtitle">Designed with attention to every detail</p>
      
      <div class="features-grid">
        <div class="feature-card reveal-element">
          <div class="feature-icon">
            <svg viewBox="0 0 24 24" width="48" height="48">
              <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zm0-18c4.411 0 8 3.589 8 8s-3.589 8-8 8-8-3.589-8-8 3.589-8 8-8zm3.707 5.293a1 1 0 0 0-1.414 0L11 12.586l-1.293-1.293a1 1 0 1 0-1.414 1.414l2 2a1 1 0 0 0 1.414 0l4-4a1 1 0 0 0 0-1.414z"/>
            </svg>
          </div>
          <h3>Exceptional Performance</h3>
          <p>Up to 2x faster processing with our latest chipset technology, enabling seamless multitasking.</p>
        </div>
        
        <div class="feature-card reveal-element">
          <div class="feature-icon">
            <svg viewBox="0 0 24 24" width="48" height="48">
              <path d="M17 3H7c-1.665 0-3 1.335-3 3v12c0 1.665 1.335 3 3 3h10c1.665 0 3-1.335 3-3V6c0-1.665-1.335-3-3-3zm1 15c0 .55-.45 1-1 1H7c-.55 0-1-.45-1-1V6c0-.55.45-1 1-1h10c.55 0 1 .45 1 1v12zm-7-9c-1.105 0-2 .895-2 2s.895 2 2 2 2-.895 2-2-.895-2-2-2zm0 6c-2.205 0-4-1.795-4-4s1.795-4 4-4 4 1.795 4 4-1.795 4-4 4z"/>
            </svg>
          </div>
          <h3>Stunning Display</h3>
          <p>Immersive visuals with our revolutionary Retina XDR display featuring true-to-life colors.</p>
        </div>
        
        <div class="feature-card reveal-element">
          <div class="feature-icon">
            <svg viewBox="0 0 24 24" width="48" height="48">
              <path d="M12 4C7.582 4 4 7.582 4 12s3.582 8 8 8 8-3.582 8-8-3.582-8-8-8zm0 14c-3.309 0-6-2.691-6-6s2.691-6 6-6 6 2.691 6 6-2.691 6-6 6zm1-7h4a1 1 0 0 0 0-2h-4V6a1 1 0 0 0-2 0v3H7a1 1 0 0 0 0 2h4v3a1 1 0 0 0 2 0v-3z"/>
            </svg>
          </div>
          <h3>All-Day Battery</h3>
          <p>Industry-leading battery life with up to 22 hours of continuous usage on a single charge.</p>
        </div>
        
        <div class="feature-card reveal-element">
          <div class="feature-icon">
            <svg viewBox="0 0 24 24" width="48" height="48">
              <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm7 10c0 4.52-2.98 8.69-7 9.93-4.02-1.24-7-5.41-7-9.93V6.3l7-3.11 7 3.11V11zm-11.59.59L6 13l4 4 8-8-1.41-1.42L10 14.17l-2.59-2.58z"/>
            </svg>
          </div>
          <h3>Advanced Security</h3>
          <p>State-of-the-art security features with biometric authentication and encrypted storage.</p>
        </div>
      </div>
    </div>
  `;
  
  return section;
}