
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import Header from './Header.jsx';
import './Header.css';
import Footer from './Footer.jsx';
import './Footer.css';
import HeroSection from './HeroSection.jsx';
import './HeroSection.css';
import FeaturesSection from './FeaturesSection.jsx';
import './FeaturesSection.css';
import TalentSection from './TalentSection.jsx';
import './TalentSection.css';
import CategoriesSection from './CategoriesSection.jsx';
import './CategoriesSection.css';
import Signup from './Signup.jsx';
import './Signup.css';
import Login from './Login.jsx';
import './Login.css';


const App = () => (
	<GoogleOAuthProvider clientId="YOUR_GOOGLE_CLIENT_ID">
		<BrowserRouter>
			<Routes>
				<Route
					path="/signup"
					element={<Signup />}
				/>
				<Route
					path="/login"
					element={<Login />}
				/>
				<Route
					path="*"
					element={
						<div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
							<Header />
							<main style={{ flex: 1 }}>
								<HeroSection />
								<FeaturesSection />
								<TalentSection />
								<CategoriesSection />
							</main>
							<Footer />
						</div>
					}
				/>
			</Routes>
		</BrowserRouter>
	</GoogleOAuthProvider>
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
