import './Mission.css';

export default function Mission() {
  return (
    <section className="mission">
      {/* Animated Heading */}
      <div className="mission-header">
        <h2 className="animated-title">
          <span className="text-fade text-1">Our</span>
          <span className="text-fade text-2">Mission</span>
          <span className="text-fade text-3">is</span>
          <span className="text-fade text-4">to</span>
          <span className="text-fade text-5">celebrate</span>
          <span className="text-fade text-6">culinary</span>
          <span className="text-fade text-7">excellence</span>
        </h2>
      </div>

      {/* Content Section */}
      <div className="mission-content">
        {/* Left - Mission Text */}
        <div className="mission-text">
          <p>
            James Beard Foundation believes in a vibrant, equitable,
            and sustainable independent restaurant industry that
            stands as a cornerstone of American culture, community
            and economy — and drives towards a better food
            system. We amplify and recognize, educate and train
            those committed to excellence — fostering a deep
            appreciation among food lovers for the industry's vital
            contributions to food culture.
          </p>
        </div>

        {/* Right - Rotating Circle */}
        <div className="mission-circle-container">
          <div className="rotating-circle">
            <svg viewBox="0 0 200 200" className="circle-svg">
              <defs>
                <path
                  id="circlePath"
                  d="M 100, 100 m -80, 0 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0"
                  fill="none"
                />
              </defs>
              <text className="circle-text">
                <textPath href="#circlePath" startOffset="0%">
                  Good Food For Good • Good Food For Good • Good Food For Good • 
                </textPath>
              </text>
            </svg>
            <div className="circle-center">
              <span className="circle-icon">🍽️</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
