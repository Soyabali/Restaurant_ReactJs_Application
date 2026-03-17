import AboutUsSection from '../components/AboutUsSection';
import Awards from '../components/Awards';
import Carousel from '../components/Carousel';
import DineDiscover from '../components/DineDiscover';
import Mission from '../components/Mission';
import OurWork from '../components/OurWork';
import SupportUs from '../components/SupportUs';
import './Home.css';

export default function Home() {
  return (
    <div className="home">
      {/* Carousel Section */}
      <Carousel />

      {/* Mission Section */}
      <Mission/>

      {/* Our Work Section */}
      <section id="our-work">
        <OurWork />
      </section>

      {/* Awards Section */}
      <Awards />

      {/* Dine + Discover Section */}
      <section id="dine-discover">
        <DineDiscover />
      </section>

      {/* Support Us Section */}
      <section id="support-us">
        <SupportUs />
      </section>

      {/* About Us Section */}
      <section id="about-us">
        <AboutUsSection />
      </section>

{/*     
      <Hero 
        title="Welcome to Our Restaurant"
        subtitle="Experience fine dining at its finest"
        ctaText="Explore Our Menu"
        ctaLink="/menu"
      /> */}

      {/* Features Section */}
      {/* <section className="features">
        <div className="container">
          <h2>Why Choose Us</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🍽️</div>
              <h3>Premium Cuisine</h3>
              <p>Crafted by award-winning chefs using the finest ingredients</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👨‍🍳</div>
              <h3>Expert Chef</h3>
              <p>Years of culinary expertise and international training</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🥂</div>
              <h3>Fine Wines</h3>
              <p>Curated selection of wines from around the world</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✨</div>
              <h3>Ambiance</h3>
              <p>Elegant setting perfect for any celebration or gathering</p>
            </div>
          </div>
        </div>
      </section> */}

      {/* CTA Section */}
      {/* <section className="cta-section">
        <div className="container">
          <h2>Ready to Experience Excellence?</h2>
          <p>Book your table today and enjoy an unforgettable dining experience</p>
          <div className="cta-buttons">
            <a href="/reservations" className="btn-primary-lg">Make a Reservation</a>
            <a href="/menu" className="btn-secondary-lg">View Our Menu</a>
          </div>
        </div>
      </section> */}
    </div>
  );
}
