
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">

        {/* Brand */}
        <div className="footer-brand">
          <img src="images/logo.png" alt="AV Wooden Craft" />

          <p>
            Crafting wood into timeless masterpieces with passion,
            precision, and premium materials.
          </p>

          <div className="footer-social">

            {/* Facebook */}
            <a href="https://www.facebook.com/share/19Uf8DgPqw/" aria-label="Facebook">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4Z"/>
              </svg>
            </a>

            {/* Instagram */}
            <a href="https://www.instagram.com/avwoodencraft.official?utm_source=qr&avpt=MXNpbXJ4a3F0aTMwcg==" aria-label="Instagram">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none"/>
              </svg>
            </a>

          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Services</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Services */}
        <div className="footer-col">
          <h4>Our Services</h4>
          <span>Custom Furniture</span>
          <span>Modular Kitchen</span>
          <span>Wardrobes</span>
          <span>Interior Design</span>
          <span>Custom Carpentry</span>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h4>Contact</h4>

          <p>
            <span>☎</span> +91 9616945898
          </p>

          <p>
            <span>✉</span>avwoodencraft@gmail.com
          </p>

          <p>
            <span>⌖</span> Sahjanwa, Gorakhpur, Uttar Pradesh, India
          </p>
        </div>

      </div>

      
<div className="footer-bottom">
  <p>
    © {new Date().getFullYear()} AV Wooden Craft.
    All rights reserved.
  </p>

  <p className="developer-credit">
    Designed & Developed by{' '}
    <a
      href="https://chakriontechnologies.in/"
      target="_blank"
      rel="noopener noreferrer"
    >
      Chakrion Technologies
    </a>
  </p>
</div>

    </footer>
  );
}
