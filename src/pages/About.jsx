import React from 'react'
import './About.css'

export default function About() {
  return (
    <div className="about-container">
      <div className="about-hero">
        <h1 className="about-title">About Movie Hub</h1>
        <p className="about-subtitle">Your ultimate destination for discovering and exploring movies</p>
      </div>
      
      <div className="about-content">
        <div className="about-section">
          <div className="about-card">
            <h2>🎯 Our Mission</h2>
            <p>
              Movie Hub is dedicated to providing movie enthusiasts with a seamless and 
              enjoyable experience for discovering new films. We believe that everyone 
              deserves access to comprehensive movie information and recommendations.
            </p>
          </div>
          
          <div className="about-card">
            <h2>🌟 Features</h2>
            <ul>
              <li>Extensive movie database with detailed information</li>
              <li>Beautiful and intuitive user interface</li>
              <li>Responsive design for all devices</li>
              <li>Fast and reliable search functionality</li>
              <li>Movie recommendations based on your preferences</li>
            </ul>
          </div>
        </div>
        
        <div className="about-section">
          <div className="about-card">
            <h2>🛠️ Technology</h2>
            <p>
              Built with modern web technologies including React, React Router, 
              and CSS3 with custom properties. Our platform ensures fast loading 
              times and smooth user interactions.
            </p>
          </div>
          
          <div className="about-card">
            <h2>📞 Contact</h2>
            <p>
              Have questions or suggestions? We'd love to hear from you! 
              Reach out to our team at support@moviehub.com or connect with 
              us on social media.
            </p>
          </div>
        </div>
      </div>
      
      <div className="about-stats">
        <div className="stat-item">
          <h3>10,000+</h3>
          <p>Movies in Database</p>
        </div>
        <div className="stat-item">
          <h3>24/7</h3>
          <p>Available Service</p>
        </div>
        <div className="stat-item">
          <h3>99.9%</h3>
          <p>Uptime Guarantee</p>
        </div>
      </div>
    </div>
  )
}
