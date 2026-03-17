import './Awards.css';

const Awards = () => {
  const awardData = [
    {
      id: 1,
      title: 'Best Restaurant Award 2025',
      image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&h=500&fit=crop'
    },
    {
      id: 2,
      title: 'Chef Excellence Award',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=500&fit=crop'
    },
    {
      id: 3,
      title: 'Culinary Innovation Award',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=500&fit=crop'
    }
  ];

  return (
    <section className="awards-section">
      <div className="awards-content">
        <div className="awards-header">
          <h2>Award</h2>
        </div>

        {/* Awards Cards Grid */}
        <div className="awards-grid">
          {awardData.map(award => (
            <div key={award.id} className="award-card">
              <img src={award.image} alt={award.title} className="award-image" />
              <div className="award-text">
                <h3>{award.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Awards;
