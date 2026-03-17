import './AboutUsSection.css';

const AboutUsSection = () => {
  return (
    <section className="about-us-section">
      <div className="about-container">
        <div className="about-content">
          <div className="about-text">
            <h2>About Us</h2>
            <p>
              The James Beard Foundation is dedicated to celebrating, preserving, and elevating the role of food culture in American life. Since our founding, we have been passionate about recognizing culinary excellence and supporting talented chefs, food writers, restaurateurs, and the broader food community.
            </p>
            <p>
              Our mission is to celebrate exceptional cuisine, honor culinary traditions, foster innovation, and support the people behind the food we love. We believe that great food brings people together and has the power to transform communities.
            </p>
            <p>
              Through our awards, scholarships, publications, and events, we help shape the future of food while celebrating its diverse voices and traditions. We work closely with chefs, farmers, food activists, and culinary professionals to advocate for policies that improve the food system and support those working in the culinary world.
            </p>
            <div className="about-stats">
              <div className="stat">
                <h4>50+</h4>
                <p>Years of Excellence</p>
              </div>
              <div className="stat">
                <h4>1000+</h4>
                <p>Award Winners</p>
              </div>
              <div className="stat">
                <h4>100+</h4>
                <p>Annual Events</p>
              </div>
            </div>
          </div>
          <div className="about-image">
            <img 
              src="https://as1.ftcdn.net/jpg/05/39/65/40/1000_F_539654005_M7XZRGAG3TAarymgapSSgSUdgkNKQL2G.jpg" 
              alt="About Us"
              className="about-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
