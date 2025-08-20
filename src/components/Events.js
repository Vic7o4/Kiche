import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Events.css';

function Events() {
  const navigate = useNavigate();
  // Static event data
  const eventsData = [
    {
      id: 1,
      title: 'Kiambu Chess Championship',
      date: '2025-09-15',
      time: '10:00 AM',
      location: 'Kiambu Sports Complex',
      description: 'Annual chess championship open to all players in Kiambu County. Prizes for top three winners.',
      category: 'tournament',
      image: '/images/chess-tournament.jpg',
      isRegistrationOpen: true,
      registrationDeadline: '2025-09-10'
    },
    {
      id: 2,
      title: 'Chess Training Workshop',
      date: '2025-09-22',
      time: '2:00 PM',
      location: 'Kiambu Community Hall',
      description: 'Learn advanced chess strategies and tactics from our experienced coaches.',
      category: 'workshop',
      image: '/images/chess-workshop.jpg',
      isRegistrationOpen: true,
      registrationDeadline: '2025-09-20'
    },
    {
      id: 3,
      title: 'Junior Chess Tournament',
      date: '2025-10-05',
      time: '9:00 AM',
      location: 'Kiambu Youth Center',
      description: 'Special tournament for players under 16 years old. Great way for young players to gain experience.',
      category: 'tournament',
      image: '/images/junior-chess.jpg',
      isRegistrationOpen: false,
      registrationDeadline: '2025-09-30'
    }
  ];

  const handleRegisterClick = (event) => {
    if (event.isRegistrationOpen) {
      navigate('/register');
      return;
    }
    alert(`Registration for ${event.title} will be available soon. Please check back later.`);
  };

  return (
    <div className="events">
      <div className="events-header">
        <h1>Upcoming Events</h1>
        <p>Join us for exciting chess events in Kiambu County</p>
      </div>

      <div className="events-container">
        <div className="events-filters">
          <button className="filter-btn active">
            All Events
          </button>
          <button className="filter-btn">
            Tournaments
          </button>
          <button className="filter-btn">
            Workshops
          </button>
        </div>

        <div className="events-grid">
          {eventsData.map(event => (
            <div key={event.id} className="event-card">
              <div className="event-header">
                <span className="event-category">{event.category}</span>
                <img src={event.image} alt={event.title} className="event-image" />
              </div>
              <h3>{event.title}</h3>
              <div className="event-details">
                <p className="event-date">
                  <i className="far fa-calendar-alt"></i> {new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
                <p className="event-time">
                  <i className="far fa-clock"></i> {event.time}
                </p>
                <p className="event-location">
                  <i className="fas fa-map-marker-alt"></i> {event.location}
                </p>
                <p className="event-description">{event.description}</p>
                
                <div className="event-actions">
                  <button 
                    className={`register-btn ${!event.isRegistrationOpen ? 'disabled' : ''}`}
                    onClick={() => handleRegisterClick(event)}
                  >
                    {event.isRegistrationOpen ? 'Register Now' : 'Registration Closed'}
                  </button>
                  {event.registrationDeadline && (
                    <p className="registration-deadline">
                      Registration Deadline: {new Date(event.registrationDeadline).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Events;