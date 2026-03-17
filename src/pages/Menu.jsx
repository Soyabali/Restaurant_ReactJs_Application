import { useState } from 'react';
import Hero from '../components/Hero';
import './Menu.css';

export default function Menu() {
  const [activeTab, setActiveTab] = useState('appetizers');

  const menuItems = {
    appetizers: [
      { name: 'Bruschetta Trio', price: '$12', description: 'Toasted bread with fresh tomatoes, basil, and garlic' },
      { name: 'Calamari Fritti', price: '$14', description: 'Crispy squid with lemon aioli' },
      { name: 'Shrimp Saganaki', price: '$15', description: 'Shrimp in tomato sauce with feta cheese' }
    ],
    mains: [
      { name: 'Ribeye Steak', price: '$32', description: 'Premium cut with truffle butter and seasonal vegetables' },
      { name: 'Pan-Seared Salmon', price: '$28', description: 'Fresh Atlantic salmon with lemon beurre blanc' },
      { name: 'Pasta Carbonara', price: '$24', description: 'Classic Italian pasta with pancetta and cream sauce' }
    ],
    desserts: [
      { name: 'Tiramisu', price: '$9', description: 'Traditional Italian dessert with espresso and mascarpone' },
      { name: 'Chocolate Lava Cake', price: '$10', description: 'Warm chocolate cake with a molten center' },
      { name: 'Panna Cotta', price: '$8', description: 'Silky smooth Italian cream dessert with berry coulis' }
    ],
    drinks: [
      { name: 'House Wine', price: '$8', description: 'Selection of red and white wines' },
      { name: 'Craft Cocktails', price: '$12', description: 'Hand-crafted beverages by our expert mixologist' },
      { name: 'Sparkling Water', price: '$4', description: 'Premium imported sparkling or still water' }
    ]
  };

  return (
    <div className="menu">
      <Hero 
        title="Our Menu"
        subtitle="Culinary creations to delight your palate"
      />

      <section className="menu-content">
        <div className="container">
          {/* Menu Tabs */}
          <div className="menu-tabs">
            <button 
              className={`tab ${activeTab === 'appetizers' ? 'active' : ''}`}
              onClick={() => setActiveTab('appetizers')}
            >
              Appetizers
            </button>
            <button 
              className={`tab ${activeTab === 'mains' ? 'active' : ''}`}
              onClick={() => setActiveTab('mains')}
            >
              Main Courses
            </button>
            <button 
              className={`tab ${activeTab === 'desserts' ? 'active' : ''}`}
              onClick={() => setActiveTab('desserts')}
            >
              Desserts
            </button>
            <button 
              className={`tab ${activeTab === 'drinks' ? 'active' : ''}`}
              onClick={() => setActiveTab('drinks')}
            >
              Drinks
            </button>
          </div>

          {/* Menu Items */}
          <div className="menu-items">
            {menuItems[activeTab].map((item, index) => (
              <div key={index} className="menu-item">
                <div className="item-header">
                  <h3>{item.name}</h3>
                  <span className="price">{item.price}</span>
                </div>
                <p className="description">{item.description}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="menu-cta">
            <a href="/reservations" className="btn-primary">Reserve Your Table</a>
          </div>
        </div>
      </section>
    </div>
  );
}
