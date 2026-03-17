import Hero from '../components/Hero';
import './About.css';

export default function About() {
  return (
    <div className="about">
      <Hero 
        title="About Our Restaurant"
        subtitle="A legacy of culinary excellence"
      />

      <section className="about-content">
        <div className="container">
          <div className="about-section">
            <div className="about-text">
              <h2>Our Story</h2>
              <p>
                Founded in 2010, our restaurant has been a beacon of culinary excellence 
                in the heart of the city. We believe in creating memorable experiences 
                through exceptional food, impeccable service, and ambiance.
              </p>
              <p>
                Our journey began with a simple vision: to bring world-class dining to 
                our community. Today, we're proud to serve thousands of satisfied guests 
                each year.
              </p>
            </div>
            <div className="about-image">
              <div className="placeholder-image"></div>
            </div>
          </div>

          {/* Values Section */}
          <div className="values-section">
            <h2>Our Values</h2>
            <div className="values-grid">
              <div className="value-item">
                <h3>Quality</h3>
                <p>We source only the finest ingredients from trusted suppliers</p>
              </div>
              <div className="value-item">
                <h3>Innovation</h3>
                <p>Our chefs constantly create new dishes to delight our guests</p>
              </div>
              <div className="value-item">
                <h3>Excellence</h3>
                <p>Every detail matters in delivering an unforgettable experience</p>
              </div>
            </div>
          </div>

          {/* Team Section */}
          <div className="team-section">
            <h2>Meet Our Team</h2>
            <div className="team-grid">
              <div className="team-member">
                <div className="member-image"></div>
                <h3>Chef John</h3>
                <p className="role">Executive Chef</p>
                <p>20 years of international culinary experience</p>
              </div>
              <div className="team-member">
                <div className="member-image"></div>
                <h3>Sarah Johnson</h3>
                <p className="role">Head Sommelier</p>
                <p>Expert in wine pairing and selection</p>
              </div>
              <div className="team-member">
                <div className="member-image"></div>
                <h3>Marco Rodriguez</h3>
                <p className="role">Chef de Cuisine</p>
                <p>Specializing in modern French cuisine</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
