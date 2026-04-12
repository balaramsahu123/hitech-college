// SportsPage.jsx
import React, { useState } from 'react';
import './SportsPage.css';

const SportsPage = () => {
  const [selectedSport, setSelectedSport] = useState(null);

  const sportsData = [
    { id: 1, title: "Cricket Ground", icon: "🏏", description: "Full-size cricket ground with practice nets, turf wicket, and pavilion", color: "#4facfe", facilities: "2 Practice Nets | Turf Wicket | Pavilion" },
    { id: 2, title: "Basketball Court", icon: "🏀", description: "2 synthetic courts with floodlights for evening play", color: "#00f2fe", facilities: "2 Courts | Floodlights | Professional Surface" },
    { id: 3, title: "Swimming Pool", icon: "🏊", description: "Olympic-size pool with professional coaches", color: "#43e97b", facilities: "8 Lanes | Learn to Swim | Competition Ready" },
    { id: 4, title: "Gymnasium", icon: "💪", description: "Modern fitness center with latest equipment", color: "#38f9d7", facilities: "Cardio | Weight Training | Personal Trainers" },
    { id: 5, title: "Football Field", icon: "⚽", description: "Large football ground for tournaments", color: "#f6d365", facilities: "Turf Ground | Floodlights | Changing Rooms" },
    { id: 6, title: "Badminton Court", icon: "🏸", description: "Indoor badminton courts with professional flooring", color: "#fda085", facilities: "4 Courts | Professional Nets | AC Hall" },
    { id: 7, title: "Table Tennis", icon: "🏓", description: "Indoor table tennis facilities", color: "#fa709a", facilities: "6 Tables | Professional Equipment" },
    { id: 8, title: "Volleyball Court", icon: "🏐", description: "Outdoor volleyball courts", color: "#f5576c", facilities: "Sand Courts | Night Lighting" }
  ];

  return (
    <div className="sportspage-container">
      <div className="sportspage-header">
        <h1>Sports Facilities</h1>
        <p>World-class sports infrastructure for holistic development</p>
      </div>

      <div className="sportspage-stats">
        <div className="stat-card">
          <span className="stat-number">10+</span>
          <span className="stat-label">Acres</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">8+</span>
          <span className="stat-label">Sports</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">24/7</span>
          <span className="stat-label">Access</span>
        </div>
      </div>

      <div className="sportspage-grid">
        {sportsData.map((sport) => (
          <div 
            key={sport.id} 
            className="sportspage-card"
            onClick={() => setSelectedSport(sport)}
            style={{ background: `linear-gradient(135deg, ${sport.color}, ${sport.color}dd)` }}
          >
            <div className="sportspage-icon">{sport.icon}</div>
            <h3>{sport.title}</h3>
            <p>{sport.description}</p>
            <div className="sportspage-facilities">{sport.facilities}</div>
            <div className="sportspage-overlay">
              <span>View Details</span>
            </div>
          </div>
        ))}
      </div>

      {selectedSport && (
        <div className="sportspage-modal" onClick={() => setSelectedSport(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="modal-close" onClick={() => setSelectedSport(null)}>&times;</span>
            <div className="modal-icon">{selectedSport.icon}</div>
            <h3>{selectedSport.title}</h3>
            <p>{selectedSport.description}</p>
            <div className="modal-facilities">{selectedSport.facilities}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SportsPage;