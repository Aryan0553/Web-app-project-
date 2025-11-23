export function createFooter() {
  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  
  footer.innerHTML = `
    <div class="container">
      <div class="footer-content">
        <div class="footer-column">
          <h3>Horizon</h3>
          <p>Creating innovative products that elevate your digital lifestyle.</p>
        </div>
        
        <div class="footer-column">
          <h4>Products</h4>
          <ul>
            <li><a href="#showcase">HorizonBook Pro</a></li>
            <li><a href="#showcase">HorizonPhone 15</a></li>
            <li><a href="#showcase">HorizonWatch Ultra</a></li>
            <li><a href="#showcase">Accessories</a></li>
          </ul>
        </div>
        
        <div class="footer-column">
          <h4>Company</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Press</a></li>
            <li><a href="#">Sustainability</a></li>
          </ul>
        </div>
        
        <div class="footer-column">
          <h4>Support</h4>
          <ul>
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Warranty</a></li>
            <li><a href="#">Returns</a></li>
          </ul>
        </div>
      </div>
      
      <div class="footer-bottom">
        <div class="copyright">
          &copy; ${new Date().getFullYear()} Horizon Technologies. All rights reserved.
        </div>
        <div class="footer-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Sitemap</a>
        </div>
      </div>
    </div>
  `;
  
  return footer;
}