import React from 'react';
import './TalentSection.css';

// To change the background, update the image path below
const bgImage = require('./bg-talent.png'); // Replace with your image path

const TalentSection = () => {
  return (
    <section className="talent-section" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="talent-section__overlay">
        <div className="talent-section__left">
          <h2>
            Tap into a <br />
            <span className="talent-section__highlight">global talent network</span>
          </h2>
          <div className="talent-section__features">
            <div>
              <h3>Post your job</h3>
              <p>It's free and easy! Get lots of competitive bids that suit your budget in minutes. Start making your dreams reality.</p>
            </div>
            <div>
              <h3>Pay safely</h3>
              <p>Only pay for work when you are 100% satisfied with the outcome. Our milestone payment system protects you every step of the way.</p>
            </div>
            <div>
              <h3>Choose freelancers</h3>
              <p>No job is too big or complex. We've got freelancers for jobs of any size or budget, across 2700+ skills. Let our talent bring your ideas to life.</p>
            </div>
            <div>
              <h3>We're here to help</h3>
              <p>Your time is precious. Let our team of expert recruiters and co-pilots save you time finding talent, even managing your job if needed.</p>
            </div>
          </div>
        </div>
        <div className="talent-section__right">
          {/* Example cards, you can customize or map from data */}
          <div className="talent-card">
            <img className="talent-card__avatar" src="https://randomuser.me/api/portraits/men/32.jpg" alt="Freelancer 1" />
            <div className="talent-card__stars">★★★★★</div>
          </div>
          <div className="talent-card">
            <img className="talent-card__avatar" src="https://randomuser.me/api/portraits/women/44.jpg" alt="Freelancer 2" />
            <div className="talent-card__stars">★★★★★</div>
          </div>
          <div className="talent-card">
            <img className="talent-card__avatar" src="https://randomuser.me/api/portraits/men/65.jpg" alt="Freelancer 3" />
            <div className="talent-card__stars">★★★★★</div>
          </div>
          <div className="talent-card">
            <img className="talent-card__avatar" src="https://randomuser.me/api/portraits/women/68.jpg" alt="Freelancer 4" />
            <div className="talent-card__stars">★★★★★</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TalentSection;
