import React from 'react';
import './FeaturesSection.css';

const FeaturesSection = () => {
  return (
    <section className="features">
      <div className="features__container">
        <h2>
          <span className="features__highlight">Supercharge Your Productivity</span>
          <span className="features__normal"> with Instant Freelance</span>
        </h2>
        <div className="features__grid">
          <div className="features__item">
            <h3>The best talent</h3>
            <p>Discover reliable professionals by exploring their portfolios and immersing yourself in the feedback shared on their profiles.</p>
          </div>
          <div className="features__item">
            <h3>Fast bids</h3>
            <p>Get quick, no-obligation quotes from skilled freelancers. 80% of jobs receive bids within 60 seconds. Your idea is just moments from reality.</p>
          </div>
          <div className="features__item">
            <h3>Quality work</h3>
            <p>With Instant Freelance's talent pool at your fingertips, you'll find quality talent to get what you need done.</p>
          </div>
          <div className="features__item">
            <h3>Be in control</h3>
            <p>Stay in the loop while on the move. Chat with your freelancers and get real time updates with our mobile app. Anytime, anywhere.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
