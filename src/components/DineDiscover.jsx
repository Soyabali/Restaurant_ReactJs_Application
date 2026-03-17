import './DineDiscover.css';

const DineDiscover = () => {
  const eventData = [
    {
      id: 1,
      date: 'Thu, Mar 5',
      title: 'Collab Dinner: Holi: A Celebration of Contemporary Indian Cuisine',
      description: 'Experience the vibrant flavors of traditional Indian cooking',
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&h=500&fit=crop'
    },
    {
      id: 2,
      date: 'Tue, Mar 10',
      title: 'JBF Greens NYC x Nuyores',
      description: 'Featuring Oscar Lorenzzi and Jonathan Charnay',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=500&fit=crop'
    },
    {
      id: 3,
      date: 'Thu, Mar 19',
      title: 'Taste America: Philadelphia',
      description: 'Presented by Capital One',
      image: 'https://assets.nov.com/NCP4N68N/at/pwbcsxx82xrhk7n9th49mvpm/OTC_Booth_2019.jpg?auto=webp&width=1920'
    }
  ];

  return (
    <section className="dine-discover-section">
      {/* Content Section */}
      <div className="dine-content">
        <div className="dine-header">
          <div className="header-top">
            <h2>Dine + Discover</h2>
            <p className="subtitle">Explore all upcoming events →</p>
          </div>
        </div>

        {/* Events Cards Grid */}
        <div className="events-grid">
          {eventData.map(event => (
            <div key={event.id} className="event-card">
              <img src={event.image} alt={event.title} className="event-image" />
              <div className="event-text">
                <p className="event-date">{event.date}</p>
                <h3>{event.title}</h3>
                <p className="event-description">{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DineDiscover;
