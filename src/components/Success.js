import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Success.css';

const Success = () => {
  const navigate = useNavigate();
  
  // Static registration data
  const registrationData = {
    id: 'CH-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
    player_name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '0712345678',
    category: 'Open',
    registration_date: new Date().toISOString()
  };
  
  // Static event data
  const currentEvent = {
    id: 'event-2024-01',
    title: 'Kiambu Chess Championship 2024',
    date: '2024-12-15T10:00:00',
    location: 'Kiambu County Hall',
    description: 'Annual chess championship for players of all levels',
    registration_fee: 1000
  };

  return (
    <div className="success-container">
      <div className="success-card">
        <div className="success-icon">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.709 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.7649 14.1003 1.98232 16.07 2.85999" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M22 4L12 14.01L9 11.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        
        <h1>Registration Successful!</h1>
        <p className="success-message">
          Thank you for registering for <strong>{currentEvent.title}</strong>.
          A confirmation has been sent to <strong>{registrationData.email}</strong>.
        </p>

        <div className="registration-details">
          <h3>Registration Details</h3>
          <div className="detail-item">
            <span className="label">Registration ID:</span>
            <span className="value">{registrationData.id}</span>
          </div>
          <div className="detail-item">
            <span className="label">Participant:</span>
            <span className="value">{registrationData.player_name}</span>
          </div>
          <div className="detail-item">
            <span className="label">Category:</span>
            <span className="value">{registrationData.category}</span>
          </div>
          <div className="detail-item">
            <span className="label">Event Date:</span>
            <span className="value">
              {new Date(currentEvent.date).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </span>
          </div>
          <div className="detail-item">
            <span className="label">Time:</span>
            <span className="value">
              {new Date(currentEvent.date).toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
              })}
            </span>
          </div>
          <div className="detail-item">
            <span className="label">Venue:</span>
            <span className="value">{currentEvent.location}</span>
          </div>
        </div>

        <div className="next-steps">
          <h3>What's Next?</h3>
          <ul>
            <li>Check your email for a confirmation message</li>
            <li>Save this page or take a screenshot for your records</li>
            <li>Arrive 30 minutes before the event starts</li>
            <li>Bring a valid ID for check-in</li>
          </ul>
        </div>

        <div className="action-buttons">
          <button 
            className="btn-primary"
            onClick={() => window.print()}
          >
            Print Confirmation
          </button>
          <button 
            className="btn-secondary"
            onClick={() => navigate('/events')}
          >
            Back to Events
          </button>
        </div>

        <div className="contact-support">
          <p>Need help? <a href="mailto:support@kiambuchess.org">Contact our support team</a></p>
        </div>
      </div>
    </div>
  );
};

export default Success;
