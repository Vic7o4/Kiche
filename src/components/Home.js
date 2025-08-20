import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

function Home() {
  const navigate = useNavigate();

  const handleRegisterClick = () => {
    console.log('Register Now button clicked');
    console.log('Attempting to navigate to /register');
    try {
      navigate('/register');
      console.log('Navigation function called');
    } catch (error) {
      console.error('Navigation error:', error);
    }
  };

  return (
    <div className="home">
      <div className="hero-section">
        <div className="hero-content">
          <h1>Welcome to Kiambu County Chess Association</h1>
          <p>Promoting chess excellence and fostering strategic thinking in Kiambu County</p>
          <button
            type="button"
            className="cta-button"
            onClick={handleRegisterClick}
          >
            Register Now
          </button>
        </div>
      </div>
      
      <div className="features-section">
        <div className="container">
          <h2>Why Choose Kiambu Chess?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">♟️</div>
              <h3>Expert Training</h3>
              <p>Learn from experienced chess masters and improve your game</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h3>Tournaments</h3>
              <p>Participate in regular tournaments and competitive events</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>Community</h3>
              <p>Connect with fellow chess enthusiasts in a friendly environment</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Development</h3>
              <p>Develop strategic thinking and problem-solving skills</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <h3>500+</h3>
              <p>Active Members</p>
            </div>
            <div className="stat-item">
              <h3>50+</h3>
              <p>Tournaments</p>
            </div>
            <div className="stat-item">
              <h3>10+</h3>
              <p>Years Experience</p>
            </div>
            <div className="stat-item">
              <h3>100+</h3>
              <p>Champions</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home; 