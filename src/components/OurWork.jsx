import { useState } from 'react';
import './OurWork.css';

const OurWork = () => {
  const [activeTab, setActiveTab] = useState('our-work');

  const tabs = [
    { id: 'our-work', label: 'Our Work' },
    { id: 'dine-discover', label: 'Dine + Discover' },
    { id: 'support-us', label: 'Support Us' }
  ];

  const ourWorkData = [
    {
      id: 1,
      title: 'Search and Reports',
      image: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=500&h=400&fit=crop'
    },
    {
      id: 2,
      title: 'JBF Institute',
      image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=500&h=400&fit=crop'
    },
    {
      id: 3,
      title: 'Industry Events',
      image: 'https://assets.nov.com/NCP4N68N/at/pwbcsxx82xrhk7n9th49mvpm/OTC_Booth_2019.jpg?auto=webp&width=1920'
    }
  ];

  const dineDiscoverData = [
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
      image: 'https://images.unsplash.com/photo-1504674900adfa3155b016e6e99f77cfcf3ed803?w=600&h=500&fit=crop'
    }
  ];

  const supportUsData = [
    {
      id: 1,
      title: 'Become a Member',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop'
    },
    {
      id: 2,
      title: 'Make a Donation',
      image: 'https://images.unsplash.com/photo-1488521787991-ed7fe863a305?w=500&h=400&fit=crop'
    },
    {
      id: 3,
      title: 'Corporate Partnerships',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop'
    }
  ];

  const getContentData = () => {
    switch(activeTab) {
      case 'our-work':
        return { title: 'Our Work', subtitle: 'Impact', data: ourWorkData, type: 'work' };
      case 'dine-discover':
        return { title: 'Dine + Discover', subtitle: 'Explore all upcoming events →', data: dineDiscoverData, type: 'events' };
      case 'support-us':
        return { title: 'Support Us', subtitle: 'Make a Difference', data: supportUsData, type: 'work' };
      default:
        return { title: 'Our Work', subtitle: 'Impact', data: ourWorkData, type: 'work' };
    }
  };

  const content = getContentData();

  return (
    <section className="our-work-section">
      {/* Tab Navigation */}
      <div className="tab-navigation">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content Section */}
      <div className="work-content">
        <div className="content-header">
          <div className="header-top">
            <h2>{content.title}</h2>
            <p className="subtitle">{content.subtitle}</p>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="cards-grid">
          {content.data.map(card => (
            <div key={card.id} className={`work-card ${content.type === 'events' ? 'event-card' : ''}`}>
              <img src={card.image} alt={card.title} className="card-image" />
              <div className="card-text">
                {content.type === 'events' && (
                  <p className="event-date">{card.date}</p>
                )}
                <h3>{card.title}</h3>
                {content.type === 'events' && card.description && (
                  <p className="event-description">{card.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurWork;
