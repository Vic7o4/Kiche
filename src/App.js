import React from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import './App.css';
import Home from './components/Home';
import Events from './components/Events';
import AboutUs from './components/AboutUs';
import Members from './components/Members';
import Contact from './components/Contact';
import Gallery from './components/Gallery';
import News from './components/News';
// Admin component removed - now a separate application
import Registration from './components/Registration';
import Payment from './components/Payment';

function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();

  // No need for context in static version
  
  // Helper function to check if a path is active
  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <div className="App">
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <img src="./favicon.ico" alt="Logo" />
            <div className="logo-text">
              <span className="logo-word">Kiambu</span>
              <span className="logo-word chess">Chess</span>
            </div>
          </div>
          <div className="nav-menu">
            <button 
              className={`nav-link ${isActive('/')}`}
              onClick={() => navigate('/')}
            >
              Home
            </button>
            <button 
              className={`nav-link ${isActive('/events')}`}
              onClick={() => navigate('/events')}
            >
              Events
            </button>
            <button 
              className={`nav-link ${isActive('/about')}`}
              onClick={() => navigate('/about')}
            >
              <span className="nav-text">
                <span className="nav-word">About</span>
                <span className="nav-word">Us</span>
              </span>
            </button>
            <button 
              className={`nav-link ${isActive('/members')}`}
              onClick={() => navigate('/members')}
            >
              Members
            </button>
            
            <button 
              className={`nav-link ${isActive('/gallery')}`}
              onClick={() => navigate('/gallery')}
            >
              Gallery
            </button>
            <button 
              className={`nav-link ${isActive('/news')}`}
              onClick={() => navigate('/news')}
            >
              News
            </button>
            <button 
              className={`nav-link ${isActive('/admin')}`}
              onClick={() => navigate('/admin')}
            >
              Admin
            </button>

            <button 
              className={`nav-link ${isActive('/contact')}`}
              onClick={() => navigate('/contact')}
            >
              Contact
            </button>
            
            <button 
              className="nav-link register-btn"
              onClick={() => navigate('/register')}
            >
              Register
            </button>
          </div>
          <div className="nav-toggle">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/members" element={<Members />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/news" element={<News />} />

          <Route path="/register" element={<Registration />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Kiambu County Chess Association</h3>
            <p>Promoting chess excellence and strategic thinking in Kiambu County since 2014.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><button onClick={() => navigate('/')} style={{background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: 0, textAlign: 'left'}}>Home</button></li>
              <li><button onClick={() => navigate('/events')} style={{background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: 0, textAlign: 'left'}}>Events</button></li>
              <li><button onClick={() => navigate('/about')} style={{background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: 0, textAlign: 'left'}}>About Us</button></li>
              <li><button onClick={() => navigate('/members')} style={{background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: 0, textAlign: 'left'}}>Members</button></li>
              <li><button onClick={() => navigate('/gallery')} style={{background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: 0, textAlign: 'left'}}>Gallery</button></li>
              <li><button onClick={() => navigate('/news')} style={{background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: 0, textAlign: 'left'}}>News</button></li>

            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact Info</h4>
            <p> Kiambu County Hall</p>
            <p> +254 700 123 456</p>
            <p> info@kiambuchess.org</p>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="https://web.facebook.com/kiambucountychessassociation" target="_blank" rel="noopener noreferrer" className="social-link">📘</a>
              <a href="https://www.instagram.com/kiambucountychessassociation/" className="social-link">📷</a>
              <a href="#" className="social-link">🐦</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Kiambu County Chess Association. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return <AppContent />;
}

export default App;
