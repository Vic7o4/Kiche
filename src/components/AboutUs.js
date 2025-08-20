import React from 'react';
import './AboutUs.css';

function AboutUs() {
  return (
    <div className="about-us">
      <div className="about-hero">
        <div className="about-hero-content">
          <h1>About Kiambu County Chess Association</h1>
          <p>Promoting chess excellence and strategic thinking since 2014</p>
        </div>
      </div>

      <div className="about-content">
        <div className="container">
          <div className="mission-vision">
            <div className="mission">
              <h2>Our Mission</h2>
              <p>To promote and develop chess as a sport and educational tool in Kiambu County, fostering strategic thinking, sportsmanship, and community engagement among players of all ages and skill levels.</p>
            </div>
            <div className="vision">
              <h2>Our Vision</h2>
              <p>To become the leading chess association in Kenya, producing world-class players and creating a vibrant chess community that contributes to the intellectual development of our society.</p>
            </div>
          </div>

          <div className="history-section">
            <h2>Our History</h2>
            <div className="timeline">
              <div className="timeline-item">
                <div className="year">2014</div>
                <div className="content">
                  <h3>Foundation</h3>
                  <p>Kiambu County Chess Association was established with the goal of promoting chess in the county.</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="year">2016</div>
                <div className="content">
                  <h3>First Championship</h3>
                  <p>Hosted our first county-wide chess championship with over 100 participants.</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="year">2018</div>
                <div className="content">
                  <h3>Youth Program</h3>
                  <p>Launched the youth chess development program in schools across Kiambu County.</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="year">2020</div>
                <div className="content">
                  <h3>National Recognition</h3>
                  <p>Our players won the national inter-county chess championship for the first time.</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="year">2024</div>
                <div className="content">
                  <h3>Expansion</h3>
                  <p>Celebrating 10 years with over 500 active members and multiple training centers.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="values-section">
            <h2>Our Values</h2>
            <div className="values-grid">
              <div className="value-card">
                <div className="value-icon">🎯</div>
                <h3>Excellence</h3>
                <p>We strive for excellence in everything we do, from training to tournament organization.</p>
              </div>
              <div className="value-card">
                <div className="value-icon">🤝</div>
                <h3>Sportsmanship</h3>
                <p>We promote fair play, respect, and integrity in all our chess activities.</p>
              </div>
              <div className="value-card">
                <div className="value-icon">🌱</div>
                <h3>Development</h3>
                <p>We focus on continuous learning and skill development for all our members.</p>
              </div>
              <div className="value-card">
                <div className="value-icon">👥</div>
                <h3>Community</h3>
                <p>We build strong, inclusive communities through chess.</p>
              </div>
            </div>
          </div>

          <div className="leadership-section">
            <h2>Our Leadership</h2>
            <div className="leadership-grid">
              <div className="leader-card">
                <div className="leader-photo">👨‍💼</div>
                <h3>John Kamau</h3>
                <p className="position">President</p>
                <p>International Master with 20+ years of chess experience</p>
              </div>
              <div className="leader-card">
                <div className="leader-photo">👩‍💼</div>
                <h3>Sarah Njeri</h3>
                <p className="position">Vice President</p>
                <p>Chess coach and former national champion</p>
              </div>
              <div className="leader-card">
                <div className="leader-photo">👨‍💼</div>
                <h3>David Kimani</h3>
                <p className="position">Secretary General</p>
                <p>Tournament organizer and chess administrator</p>
              </div>
              <div className="leader-card">
                <div className="leader-photo">👩‍💼</div>
                <h3>Mary Wanjiku</h3>
                <p className="position">Treasurer</p>
                <p>Financial expert and chess enthusiast</p>
              </div>
            </div>
          </div>

          <div className="achievements-section">
            <h2>Our Achievements</h2>
            <div className="achievements-grid">
              <div className="achievement-item">
                <h3>🏆</h3>
                <h4>National Champions</h4>
                <p>Won the Kenya National Chess Championship 3 times</p>
              </div>
              <div className="achievement-item">
                <h3>🎓</h3>
                <h4>Youth Development</h4>
                <p>Trained over 1000 young players in schools</p>
              </div>
              <div className="achievement-item">
                <h3>🌍</h3>
                <h4>International Recognition</h4>
                <p>Represented Kenya in international tournaments</p>
              </div>
              <div className="achievement-item">
                <h3>🏅</h3>
                <h4>Excellence Awards</h4>
                <p>Received multiple awards for sports development</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUs; 