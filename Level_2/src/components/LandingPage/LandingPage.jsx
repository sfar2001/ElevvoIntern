import React, { useState } from 'react';
import '../LandingPage/styles.css';
import Orb from '../Orb/Orb';
import { href, Navigate } from 'react-router-dom';

const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="landing-page">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-brand">
            <a href="/">TASK<span className="logo-accent">FLOW</span></a>
          </div>
          
          {/* Mobile menu button */}
          <button className={`menu-toggle ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu} aria-label="Toggle menu">
            <span></span>
            <span></span>
            <span></span>
          </button>
          
          {/* Navigation links */}
          <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <li><a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a></li>
            <li><a href="#features" onClick={() => setIsMenuOpen(false)}>Features</a></li>
              <li><button className="cta-button" onClick={() => window.location.href='/MainPage'}>Get Started</button></li>

          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      
      <section id="home" className="hero-section">
  {/* Orb as background */}
  <div className="orb-background">
    <Orb
      hoverIntensity={0.5}
      rotateOnHover={true}
      hue={0}
      forceHoverState={false}
    />
  </div>
  
  {/* Hero content */}
  <div className="hero-content">
    <h1>Build <span className="text-accent"> Your Amazing</span> Task Flow</h1>
    <p className="hero-subtitle">Discover powerful features designed to elevate your workflow and productivity</p>
    <div className="hero-buttons">
      <button className="primary-button">Start Free Trial</button>
      <button className="secondary-button">Learn More</button>
    </div>
  </div>
  <div className="hero-blur"></div>
</section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="section-header">
          <h2>Key <span className="text-accent">Features</span></h2>
          <p className="section-subtitle">Everything you need to succeed</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">✅</div>
            <h3>Smart Task Organization</h3>
            <p className="feature-text">Automatically categorize and prioritize your tasks based on deadlines, importance, and your personal work habits — so you always know what to focus on next.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔄</div>
            <h3>Real-Time Collaboration</h3>
            <p className="feature-text">Share projects with your team, assign tasks instantly, and track updates in real-time — ensuring everyone stays on the same page, no matter where they are.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Insightful Progress Tracking</h3>
            <p className="feature-text">Visual dashboards and productivity analytics help you see where your time goes, track completion rates, and celebrate milestones.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <a href="/">TASK<span className="logo-accent">FLOW</span></a>
            <p className="footer-text">Building the future, one pixel at a time</p>
          </div>
          <div className="footer-links">
            <div className="link-group">
              <h4>Product</h4>
              <a href="#features">Features</a>
              <a href="#pricing">Pricing</a>
              <a href="#demo">Demo</a>
            </div>
            <div className="link-group">
              <h4>Company</h4>
              <a href="#about">About</a>
              <a href="#blog">Blog</a>
              <a href="#careers">Careers</a>
            </div>
            <div className="link-group">
              <h4>Support</h4>
              <a href="#contact">Contact</a>
              <a href="#help">Help Center</a>
              <a href="#docs">Documentation</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Your Company. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;