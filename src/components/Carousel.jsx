import { useState } from 'react';
import './Carousel.css';

// Import images using Vite's built-in image handling
// Note: Make sure these image files exist in src/assets/
const bgImage1 = new URL('../assets/bg.avif', import.meta.url).href;
const bgImage2 = new URL('../assets/bg2.avif', import.meta.url).href;
const bgImage3 = new URL('../assets/bg3.avif', import.meta.url).href;
const bgImage4 = new URL('../assets/bg4.avif', import.meta.url).href;

// Placeholder image (using a gradient as fallback)
const placeholderImage = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><defs><linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:%23333333;stop-opacity:1" /><stop offset="100%" style="stop-color:%23000000;stop-opacity:1" /></linearGradient></defs><rect width="1200" height="800" fill="url(%23grad1)"/></svg>';

export default function Carousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: bgImage1,
      fallback: placeholderImage,
      title: 'The 2026 James Beard <br/> America Classic'
    },
    {
      image: bgImage2,
      fallback: placeholderImage,
      title: 'The 2026 Independent <br/> Restaurant Industry Report'
    },
    {
      image: bgImage3,
      fallback: placeholderImage,
      title: 'About the James Beard <br/> Award'
    },
    {
      image: bgImage4,
      fallback: placeholderImage,
      title: 'Experience dining event <br/> around the country'
    },
    {
      image: bgImage1,
      fallback: placeholderImage,
      title: 'Visit Platform for the <br/> Ultimate culinary experience'
    }
  ];

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="carousel">
      {/* Background Image */}
      <div className="carousel-background">
        <img 
          src={slides[currentSlide].image} 
          alt={`Slide ${currentSlide + 1}`}
          className="carousel-image"
          onError={(e) => { e.target.src = slides[currentSlide].fallback; }}
        />
        <div className="carousel-overlay"></div>
      </div>

      {/* Content */}
      <div className="carousel-content">
        <div className="carousel-text">
          <h2 dangerouslySetInnerHTML={{ __html: slides[currentSlide].title }}></h2>
        </div>

        {/* Navigation Bar */}
        <div className="carousel-nav">
          {/* Left Side - Text and Learn More */}
          <div className="nav-left">
            <p className="nav-text">Discover the best culinary experiences</p>
            <button className="learn-more-btn">
              Learn more
              <span className="forward-icon">→</span>
            </button>
          </div>

          {/* Right Side - Previous/Next Controls */}
          <div className="nav-right">
            <button 
              className="carousel-btn carousel-btn-prev"
              onClick={handlePrev}
              aria-label="Previous slide"
            >
              <span className="btn-symbol">−</span>
            </button>
            <button 
              className="carousel-btn carousel-btn-next"
              onClick={handleNext}
              aria-label="Next slide"
            >
              <span className="btn-symbol">+</span>
            </button>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="carousel-indicators">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
}
