import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero__content">
        <h1>Hire the best freelancers<br />for any job, Instantly.</h1>
        <ul className="hero__list">
          <li>World's largest freelance marketplace</li>
          <li>Any job you can possibly think of</li>
          <li>Pay only when you're 100% happy</li>         
          <li> 0% Plateform fee</li>
          
        </ul>
        <div className="hero__actions">
          <button className="hero__btn hero__btn--primary">Hire a Freelancer</button>
          <button className="hero__btn hero__btn--secondary">Earn Money Freelancing</button>
        </div>
      </div>
      <div className="hero__caption">
        This architectural design cost $500 USD and took 15 days
      </div>
    </section>
  );
};

export default HeroSection;
