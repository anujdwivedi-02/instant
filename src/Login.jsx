import React from 'react';
import './Login.css';
import { Link } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import FacebookLogin from 'react-facebook-login/dist/facebook-login-render-props';

const Login = () => {
  return (
    <div className="login-page">
      <div className="login-left">
        <h2 className="login-heading">Welcome Back</h2>
        <h3 className="login-title">Log in</h3>
        <GoogleLogin
          onSuccess={credentialResponse => {
            // Handle Google login success
            console.log('Google login success', credentialResponse);
            // TODO: Send credentialResponse.credential to backend
          }}
          onError={() => {
            alert('Google Login Failed');
          }}
          render={renderProps => (
            <button className="login-social google" onClick={renderProps.onClick} disabled={renderProps.disabled} type="button">
              Continue with Google
            </button>
          )}
        />
        <FacebookLogin
          appId="YOUR_FACEBOOK_APP_ID"
          autoLoad={false}
          callback={response => {
            // Handle Facebook login success
            console.log('Facebook login success', response);
            // TODO: Send response.accessToken to backend
          }}
          render={renderProps => (
            <button className="login-social facebook" onClick={renderProps.onClick} type="button">
              Continue with Facebook
            </button>
          )}
        />
        <div className="login-or">OR</div>
        <form className="login-form">
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />
          <button className="login-btn" type="submit">Log In</button>
        </form>
        <div className="login-signup">Don't have an account? <Link to="/signup">Sign up</Link></div>
      </div>
      <div className="login-right">
        <img src={require('./Tag image.png')} alt="Login Art" className="login-art" />
        <div className="login-tagline">with Instant Freelance.</div>
      </div>
    </div>
  );
};

export default Login;
