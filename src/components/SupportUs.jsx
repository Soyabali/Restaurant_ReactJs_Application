import './SupportUs.css';

const SupportUs = () => {
  const supportOptions = [
    {
      id: 1,
      title: 'Become a Member',
      content: 'Join our community of food enthusiasts and supporters. Gain exclusive access to member-only events, special discounts on dining experiences, and priority reservations at our partner restaurants. Enjoy the benefits of membership while supporting culinary excellence.'
    },
    {
      id: 2,
      title: 'Become a Donor',
      content: 'Make a meaningful impact through direct charitable contributions. Your donation supports our mission to celebrate exceptional cuisine and foster culinary innovation. Every contribution helps us continue our important work in the food community.'
    },
    {
      id: 3,
      title: 'Become a Sponsor',
      content: 'Partner with us to showcase your brand through exclusive sponsorship opportunities. Gain visibility at our prestigious events and align your business with culinary excellence. Sponsorships support our initiatives and create meaningful connections.'
    }
  ];

  return (
    <section className="support-us-section">
      <div className="support-container">
        <div className="support-header">
          <h2>Support Us</h2>
        </div>

        {/* Support Options Grid */}
        <div className="support-grid">
          {supportOptions.map(option => (
            <div key={option.id} className="support-card">
              <h3>{option.title}</h3>
              <p>{option.content}</p>
              <button className="support-btn">Learn More</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SupportUs;
