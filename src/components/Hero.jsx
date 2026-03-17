import './Hero.css';

export default function Hero({ 
  title = 'Welcome to Our Restaurant',
  subtitle = 'Experience culinary excellence',
  backgroundImage = null,
  ctaText = 'Explore Menu',
  ctaLink = '#'
}) {
  return (
    <section 
      className="hero"
      style={backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : {}}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h2 className="hero-title">{title}</h2>
        <p className="hero-subtitle">{subtitle}</p>
        <a href={ctaLink} className="hero-cta">{ctaText}</a>
      </div>
    </section>
  );
}
