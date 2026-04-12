// Academic.jsx
import React, { useState } from 'react';
import './Academic.css';

const Academic = () => {
  const [selectedItem, setSelectedItem] = useState(null);

  const academicData = [
    { id: 1, title: "Central Library", icon: "📚", description: "Well-stocked library with over 50,000 books, journals, and digital resources", color: "#764ba2", details: "Open 24/7 | 500+ Seats | Digital Section" },
    { id: 2, title: "Smart Classroom", icon: "🏫", description: "Modern classrooms equipped with smart boards, projectors, and audio systems", color: "#f093fb", details: "AC Classrooms | 60 Seats | Smart Technology" },
    { id: 3, title: "Computer Lab", icon: "💻", description: "Advanced computer laboratories with high-speed internet and latest software", color: "#4facfe", details: "200+ Systems | 24/7 Internet | Software Lab" },
    { id: 4, title: "Science Lab", icon: "🔬", description: "Fully equipped science laboratories for practical learning", color: "#43e97b", details: "Modern Equipment | Safety Certified" },
    { id: 5, title: "Lecture Hall", icon: "🎓", description: "Spacious lecture halls with 200+ seating capacity", color: "#f5576c", details: "AC Halls | Projector | Sound System" },
    { id: 6, title: "Seminar Hall", icon: "🎤", description: "Conference and seminar facilities with audio-visual setup", color: "#a18cd1", details: "300 Capacity | Professional Setup" },
    { id: 7, title: "Research Center", icon: "🔍", description: "Dedicated research centers for advanced studies", color: "#38f9d7", details: "PhD Programs | Research Guides" },
    { id: 8, title: "Digital Classroom", icon: "📱", description: "E-learning enabled digital classrooms", color: "#f6d365", details: "Online Learning | Digital Resources" }
  ];

  return (
    <div className="academic-page">
      <div className="academic-header">
        <h1>Academic Facilities</h1>
        <p>World-class academic infrastructure for excellence in education</p>
      </div>

      <div className="academic-stats">
        <div className="stat-card">
          <span className="stat-number">50,000+</span>
          <span className="stat-label">Books</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">50+</span>
          <span className="stat-label">Classrooms</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">20+</span>
          <span className="stat-label">Labs</span>
        </div>
      </div>

      <div className="academic-grid">
        {academicData.map((item) => (
          <div 
            key={item.id} 
            className="academic-card"
            onClick={() => setSelectedItem(item)}
            style={{ background: `linear-gradient(135deg, ${item.color}, ${item.color}dd)` }}
          >
            <div className="academic-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <div className="academic-details">{item.details}</div>
            <div className="academic-overlay">
              <span>Click for Details</span>
            </div>
          </div>
        ))}
      </div>

      {selectedItem && (
        <div className="academic-modal" onClick={() => setSelectedItem(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="modal-close" onClick={() => setSelectedItem(null)}>&times;</span>
            <div className="modal-icon">{selectedItem.icon}</div>
            <h3>{selectedItem.title}</h3>
            <p>{selectedItem.description}</p>
            <div className="modal-details">{selectedItem.details}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Academic;