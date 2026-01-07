import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__main">
        <div className="footer__brand-section">
          <img src={require('./logo.png')} alt="Instant Freelance Logo" className="footer__logo-img" />
          <span className="footer__brand">Instant Freelance</span>
        </div>
        <div className="footer__links">
          <div>
            <h4>Freelancer</h4>
            <ul>
              <li>Categories</li>
              <li>Projects</li>
              <li>Contests</li>
              <li>Freelancers</li>
              <li>Membership</li>
            </ul>
          </div>
          <div>
            <h4>About</h4>
            <ul>
              <li>About us</li>
              <li>How it Works</li>
              <li>Security</li>
              <li>Careers</li>
            </ul>
          </div>
          <div>
            <h4>Terms</h4>
            <ul>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
            </ul>
          </div>
          <div>
            <h4>Partners</h4>
            <ul>
              <li>Escrow.com</li>
              <li>Loadshift</li>
            </ul>
          </div>
          <div>
            <h4>Apps</h4>
            <ul>
              <li>App Store</li>
              <li>Google Play</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer__bottom">
        <span className="footer__copyright">© 2026 Instant Freelance. All rights reserved.</span>
      </div>
    </footer>
  );
};

export default Footer;
