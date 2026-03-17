import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Footer Sections */}
        <div className="footer-content">
          {/* About Section */}
          <div className="footer-section">
            <h3>About Us</h3>
            <p>Experience culinary excellence with our finest dining and memorable service.</p>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h3>Contact</h3>
            <p>Email: hello@restaurant.com</p>
            <p>Phone: (555) 123-4567</p>
            <p>Address: 123 Main St, City, State 12345</p>
          </div>

          {/* Social Links */}
          <div className="footer-section">
            <h3>Follow Us</h3>
            <div className="social-links">
              <a href="#facebook" className="social-link">Facebook</a>
              <a href="#instagram" className="social-link">Instagram</a>
              <a href="#twitter" className="social-link">Twitter</a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>&copy; {currentYear} Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
