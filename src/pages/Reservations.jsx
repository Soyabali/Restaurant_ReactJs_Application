import { useState } from 'react';
import Hero from '../components/Hero';
import './Reservations.css';

export default function Reservations() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2'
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
    console.log('Reservation submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '2'
      });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="reservations">
      <Hero 
        title="Make a Reservation"
        subtitle="Book your table for an unforgettable dining experience"
      />

      <section className="reservations-content">
        <div className="container">
          <div className="reservations-wrapper">
            {/* Info Section */}
            <div className="reservation-info">
              <h2>Restaurant Hours</h2>
              <div className="hours">
                <p><strong>Monday - Thursday:</strong> 11:00 AM - 10:00 PM</p>
                <p><strong>Friday - Saturday:</strong> 11:00 AM - 11:00 PM</p>
                <p><strong>Sunday:</strong> 10:00 AM - 9:00 PM</p>
              </div>

              <h2 style={{ marginTop: '2rem' }}>Contact Us</h2>
              <div className="contact-info">
                <p><strong>Phone:</strong> (555) 123-4567</p>
                <p><strong>Email:</strong> reservations@restaurant.com</p>
                <p><strong>Address:</strong> 123 Main Street<br/>City, State 12345</p>
              </div>
            </div>

            {/* Form Section */}
            <div className="reservation-form">
              {submitted ? (
                <div className="success-message">
                  <h3>✓ Reservation Request Submitted!</h3>
                  <p>Thank you for your reservation. We'll confirm your booking via email shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h2>Reservation Form</h2>
                  
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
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
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="date">Date *</label>
                      <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="time">Time *</label>
                      <input
                        type="time"
                        id="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="guests">Number of Guests *</label>
                    <select
                      id="guests"
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      required
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                  </div>

                  <button type="submit" className="btn-submit">Reserve Now</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
