// Campus.jsx
import React, { useState } from 'react';
import './Campus.css';

const Campus = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const campusData = [
    { id: 1, title: "Main Campus View", icon: "📸", description: "Beautiful view of our main campus building with modern architecture", color: "#667eea", location: "Main Building" },
    { id: 2, title: "Campus Garden", icon: "🌳", description: "Peaceful garden areas for students to relax and study", color: "#43e97b", location: "North Campus" },
    { id: 3, title: "Campus Entrance", icon: "🚪", description: "Grand entrance of the institute with security check", color: "#4facfe", location: "Main Gate" },
    { id: 4, title: "Evening Campus", icon: "🌆", description: "Beautiful campus view during evening hours with lights", color: "#fa709a", location: "Central Plaza" },
    { id: 5, title: "Campus Fountain", icon: "⛲", description: "Beautiful fountain at the center of campus", color: "#00f2fe", location: "Central Plaza" },
    { id: 6, title: "Green Campus", icon: "🌿", description: "Eco-friendly campus with plenty of greenery", color: "#84fab0", location: "Entire Campus" }
  ];

  return (
    <div className="campus-page">
      <div className="campus-header">
        <h1>Campus Gallery</h1>
        <p>Explore our beautiful and vibrant campus</p>
      </div>

      <div className="campus-stats">
        <div className="stat-card">
          <span className="stat-number">50+</span>
          <span className="stat-label">Acres</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">10+</span>
          <span className="stat-label">Buildings</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">5000+</span>
          <span className="stat-label">Students</span>
        </div>
      </div>

      <div className="campus-grid">
        {campusData.map((item) => (
          <div 
            key={item.id} 
            className="campus-card"
            onClick={() => setSelectedImage(item)}
            style={{ background: `linear-gradient(135deg, ${item.color}, ${item.color}dd)` }}
          >
            <div className="campus-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <div className="campus-location">📍 {item.location}</div>
            <div className="campus-overlay">
              <span>Click to View Details</span>
            </div>
          </div>
        ))}
      </div>

      {selectedImage && (
        <div className="campus-modal" onClick={() => setSelectedImage(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="modal-close" onClick={() => setSelectedImage(null)}>&times;</span>
            <div className="modal-icon">{selectedImage.icon}</div>
            <h3>{selectedImage.title}</h3>
            <p>{selectedImage.description}</p>
            <div className="modal-location">📍 {selectedImage.location}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Campus;