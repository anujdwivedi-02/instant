import React from 'react';
import './Header.css';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="header">
      <div className="header__left">
        <img src={require('./logo.png')} alt="Instant Freelance Logo" className="header__logo-img" />
        <span className="header__brand">Instant Freelance</span>
      </div>
      <div className="header__right">
        <Link to="/login" className="header__btn header__btn--login">Log In</Link>
        <Link to="/signup" className="header__btn header__btn--signup">Sign Up</Link>
      </div>
    </header>
  );
};

export default Header;
