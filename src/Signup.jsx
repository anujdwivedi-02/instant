import React from 'react';
import './Signup.css';
import { Link } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import FacebookLogin from 'react-facebook-login/dist/facebook-login-render-props';

const Signup = () => {
  return (
    <div className="signup-page">
      <div className="signup-left">
        <h2 className="signup-heading">Instant Freelancer <br /><span className="signup-sub">supercharge your productivity</span></h2>
        <h3 className="signup-title">Sign up</h3>
        <GoogleLogin
          onSuccess={credentialResponse => {
            // Handle Google signup success
            console.log('Google signup success', credentialResponse);
            // TODO: Send credentialResponse.credential to backend
          }}
          onError={() => {
            alert('Google Signup Failed');
          }}
          render={renderProps => (
            <button className="signup-social google" onClick={renderProps.onClick} disabled={renderProps.disabled} type="button">
              Continue with Google
            </button>
          )}
        />
        <FacebookLogin
          appId="YOUR_FACEBOOK_APP_ID"
          autoLoad={false}
          callback={response => {
            // Handle Facebook signup success
            console.log('Facebook signup success', response);
            // TODO: Send response.accessToken to backend
          }}
          render={renderProps => (
            <button className="signup-social facebook" onClick={renderProps.onClick} type="button">
              Continue with Facebook
            </button>
          )}
        />
        <div className="signup-or">OR</div>
        <form className="signup-form">
          <div className="signup-row">
            <input type="text" placeholder="First Name" required />
            <input type="text" placeholder="Last Name" required />
          </div>
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />
          <div className="signup-agree">
            <input type="checkbox" id="agree" required />
            <label htmlFor="agree">I agree to the <a href="#">User Agreement</a> and <a href="#">Privacy Policy</a>.</label>
          </div>
          <button className="signup-btn" type="submit">Join Instant Freelance</button>
        </form>
        <div className="signup-login">Already have an account? <Link to="/login">Log in</Link></div>
      </div>
      <div className="signup-right">
        <img src={require('./Tag image.png')} alt="Signup Art" className="signup-art" /><br></br>
        <div className="signup-tagline">with Instant Freelance.</div>
      </div>
    </div>
  );
};

export default Signup;
