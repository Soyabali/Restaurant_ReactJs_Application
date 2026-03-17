import { useState } from 'react';
import Hero from '../components/Hero';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Message submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="contact">
      <Hero 
        title="Get in Touch"
        subtitle="We'd love to hear from you"
      />

      <section className="contact-content">
        <div className="container">
          <div className="contact-wrapper">
            {/* Contact Info */}
            <div className="contact-info-section">
              <h2>Contact Information</h2>
              
              <div className="info-box">
                <div className="info-icon">📍</div>
                <div>
                  <h3>Location</h3>
                  <p>123 Main Street<br/>City, State 12345</p>
                </div>
              </div>

              <div className="info-box">
                <div className="info-icon">📞</div>
                <div>
                  <h3>Phone</h3>
                  <p>(555) 123-4567</p>
                  <p className="small">Reservations: (555) 123-4568</p>
                </div>
              </div>

              <div className="info-box">
                <div className="info-icon">✉️</div>
                <div>
                  <h3>Email</h3>
                  <p>hello@restaurant.com</p>
                  <p className="small">Reservations: reservations@restaurant.com</p>
                </div>
              </div>

              <div className="info-box">
                <div className="info-icon">🕐</div>
                <div>
                  <h3>Hours</h3>
                  <p>Mon-Thu: 11:00 AM - 10:00 PM<br/>
                    Fri-Sat: 11:00 AM - 11:00 PM<br/>
                    Sun: 10:00 AM - 9:00 PM</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-section">
              {submitted ? (
                <div className="success-message">
                  <h3>✓ Message Sent!</h3>
                  <p>Thank you for reaching out. We'll get back to you as soon as possible.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h2>Send us a Message</h2>

                  <div className="form-group">
                    <label htmlFor="name">Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">Subject *</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder="What is this about?"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Your message here..."
                      rows="5"
                    ></textarea>
                  </div>

                  <button type="submit" className="btn-submit">Send Message</button>
                </form>
              )}
            </div>
          </div>

          {/* Map Section */}
          <div className="map-section">
            <h2>Find Us</h2>
            <div className="map-placeholder">
              <div className="map-icon">🗺️</div>
              <p>Map location would be displayed here</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
