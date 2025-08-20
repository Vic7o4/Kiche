import React, { useState } from 'react';
import './Members.css';

function Members() {
  // Static member data
  const memberData = [
    { 
      id: 1, 
      name: 'John Kamau', 
      position: 'President', 
      description: 'International Master with 20+ years of chess experience', 
      photo: '👨‍💼',
      category: 'executive',
      joinDate: '2015',
      achievements: ['National Champion 2020', 'FIDE Trainer']
    },
    { 
      id: 2, 
      name: 'Sarah Njeri', 
      position: 'Vice President', 
      description: 'Chess coach and former national champion', 
      photo: '👩‍💼',
      category: 'executive',
      joinDate: '2017',
      achievements: ['3-time National Champion', 'WFM Title']
    },
    { 
      id: 3, 
      name: 'David Kimani', 
      position: 'Secretary General', 
      description: 'Tournament organizer and chess administrator', 
      photo: '👨‍💼',
      category: 'executive',
      joinDate: '2016',
      achievements: ['FIDE Arbiter', 'Tournament Director']
    },
    { 
      id: 4, 
      name: 'Mary Wanjiku', 
      position: 'Treasurer', 
      description: 'Financial expert and chess enthusiast', 
      photo: '👩‍💼',
      category: 'executive',
      joinDate: '2018'
    },
    { 
      id: 5, 
      name: 'James Mwangi', 
      position: 'Head Coach', 
      description: 'FIDE Master with 15 years coaching experience', 
      photo: '👨‍🏫',
      category: 'coaching',
      joinDate: '2017',
      achievements: ['FIDE Master', 'National Coach']
    },
    { 
      id: 6, 
      name: 'Grace Wambui', 
      position: 'Youth Coordinator', 
      description: 'Specialist in youth chess development', 
      photo: '👩‍🏫',
      category: 'coaching',
      joinDate: '2019',
      achievements: ['Youth Chess Trainer']
    },
    { 
      id: 7, 
      name: 'Peter Kariuki', 
      position: 'Tournament Director', 
      description: 'International Arbiter with 50+ events', 
      photo: '👨‍⚖️',
      category: 'officials',
      joinDate: '2016',
      achievements: ['FIDE Arbiter', 'National Chief Arbiter']
    },
    { 
      id: 8, 
      name: 'Lucy Akinyi', 
      position: 'Public Relations', 
      description: 'Marketing specialist and chess promoter', 
      photo: '👩‍💼',
      category: 'marketing',
      joinDate: '2019'
    },
    { 
      id: 9, 
      name: 'Michael Ochieng', 
      position: 'Technical Director', 
      description: 'Chess software and digital platforms expert', 
      photo: '👨‍💻',
      category: 'technical',
      joinDate: '2018',
      achievements: ['Chess Platform Developer']
    }
  ];

  const categories = [
    { id: 'all', name: 'All Members' },
    { id: 'executive', name: 'Executive Team' },
    { id: 'coaching', name: 'Coaching Staff' },
    { id: 'officials', name: 'Tournament Officials' },
    { id: 'marketing', name: 'Marketing Team' },
    { id: 'technical', name: 'Technical Team' }
  ];

  const getCategoryLabel = (category) => {
    switch(category) {
      case 'executive': return 'Executive Team';
      case 'coaching': return 'Coaching Staff';
      case 'officials': return 'Tournament Officials';
      case 'marketing': return 'Marketing Team';
      case 'technical': return 'Technical Team';
      default: return 'Our Team';
    }
  };

  return (
    <div className="members">
      <div className="members-header">
        <h1>Our Members</h1>
        <p>Meet the dedicated team behind Kiambu County Chess Association</p>
      </div>

      <div className="members-stats">
        <div className="stat-card">
          <h3>4</h3>
          <p>Executive Team</p>
        </div>
        <div className="stat-card">
          <h3>2</h3>
          <p>Coaching Staff</p>
        </div>
        <div className="stat-card">
          <h3>1</h3>
          <p>Tournament Official</p>
        </div>
        <div className="stat-card">
          <h3>2</h3>
          <p>Support Team</p>
        </div>
        <div className="stat-card">
          <h3>20+</h3>
          <p>Champions</p>
        </div>
        <div className="stat-card">
          <h3>100+</h3>
          <p>Youth Players</p>
        </div>
      </div>

      <div className="members-container">
        <div className="members-filters">
          {categories.map(category => (
            <button
              key={category.id}
              className="filter-btn"
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="members-section">
          <h2>Our Team</h2>
          <div className="members-grid">
            {memberData.map(member => (
              <div key={member.id} className="member-card">
                <div className="member-photo">{member.photo}</div>
                <h3>{member.name}</h3>
                <p className="position">{member.position}</p>
                <p className="member-description">{member.description}</p>
                {member.joinDate && (
                  <p className="member-join-date">Member since: {member.joinDate}</p>
                )}
                {member.achievements && member.achievements.length > 0 && (
                  <div className="member-achievements">
                    <h4>Achievements</h4>
                    <ul>
                      {member.achievements.map((achievement, index) => (
                        <li key={index}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="join-section">
        <div className="join-content">
          <h2>Join Our Community</h2>
          <p>Become a member of the Kiambu County Chess Association and be part of our growing chess community.</p>
          <div className="membership-benefits">
            <h3>Membership Benefits:</h3>
            <ul>
              <li>Access to training sessions and workshops</li>
              <li>Participation in tournaments and events</li>
              <li>Chess equipment and resources</li>
              <li>Networking with fellow chess enthusiasts</li>
              <li>Opportunities for competitive play</li>
            </ul>
          </div>
          <button className="join-btn">Become a Member</button>
        </div>
      </div>
    </div>
  );
}

export default Members; 