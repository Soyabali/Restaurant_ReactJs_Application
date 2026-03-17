import { Link, useLocation } from 'react-router-dom';
import './Header.css';

export default function Header() {
  const location = useLocation();

  const handleNavClick = (e, sectionId) => {
    // Only prevent default and scroll if on home page
    if (location.pathname === '/') {
      e.preventDefault();
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <div className="logo">
          <Link to="/">
            <h1>JAMES BEARD<br/>FOUNDATION</h1>
          </Link>
        </div>

        {/* Navigation Menu */}
        <nav className="nav-menu">
          <a 
            href="#our-work" 
            className="nav-link" 
            onClick={(e) => handleNavClick(e, 'our-work')}
          >
            Our Work
          </a>
          <a 
            href="#dine-discover" 
            className="nav-link" 
            onClick={(e) => handleNavClick(e, 'dine-discover')}
          >
            Dine + Discover
          </a>
          <a 
            href="#support-us" 
            className="nav-link" 
            onClick={(e) => handleNavClick(e, 'support-us')}
          >
            Support Us
          </a>
          <a 
            href="#about-us" 
            className="nav-link" 
            onClick={(e) => handleNavClick(e, 'about-us')}
          >
            About Us
          </a>
        </nav>

        {/* Search Icon */}
        <div className="header-actions">
          <button className="search-btn" aria-label="Search">
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
