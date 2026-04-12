// HostelPage.jsx
import React, { useState } from 'react';
import './HostelPage.css';

const HostelPage = () => {
  const [selectedHostel, setSelectedHostel] = useState(null);

  const hostelData = [
    { id: 1, title: "Boys Hostel", icon: "👨‍🎓", description: "Comfortable accommodation for boys with all modern amenities", color: "#fa709a", facilities: "Wi-Fi | AC Rooms | Common Room | 24/7 Security | Mess" },
    { id: 2, title: "Girls Hostel", icon: "👩‍🎓", description: "Secure hostel for girls with 24/7 security and female wardens", color: "#fee140", facilities: "Wi-Fi | AC Rooms | Gym | CCTV | Study Room" },
    { id: 3, title: "International Hostel", icon: "🌍", description: "Premium accommodation for international students", color: "#43e97b", facilities: "AC Rooms | Private Kitchen | Laundry | 24/7 Support" },
    { id: 4, title: "Hostel Common Room", icon: "🎮", description: "Recreation area with indoor games and entertainment", color: "#f6d365", facilities: "TV | Indoor Games | Seating Area | WiFi" },
    { id: 5, title: "Hostel Mess", icon: "🍲", description: "Hygienic dining facilities with nutritious meals", color: "#fda085", facilities: "Veg/Non-Veg | 4 Meals Daily | Hygienic Kitchen" },
    { id: 6, title: "Hostel Garden", icon: "🌿", description: "Green spaces within hostel for relaxation", color: "#84fab0", facilities: "Sitting Area | Green Environment | Evening Walk" },
    { id: 7, title: "Study Room", icon: "📖", description: "Quiet study areas available 24/7 in hostel", color: "#8fd3f4", facilities: "24/7 Access | WiFi | AC | Individual Study" }
  ];

  return (
    <div className="hostelpage-container">
      <div className="hostelpage-header">
        <h1>Hostel Accommodation</h1>
        <p>Comfortable and secure hostel facilities with modern amenities</p>
      </div>

      <div className="hostelpage-stats">
        <div className="stat-card">
          <span className="stat-number">2000+</span>
          <span className="stat-label">Students Capacity</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">24/7</span>
          <span className="stat-label">Security</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">3</span>
          <span className="stat-label">Mess Options</span>
        </div>
      </div>

      <div className="hostelpage-grid">
        {hostelData.map((hostel) => (
          <div 
            key={hostel.id} 
            className="hostelpage-card"
            onClick={() => setSelectedHostel(hostel)}
            style={{ background: `linear-gradient(135deg, ${hostel.color}, ${hostel.color}dd)` }}
          >
            <div className="hostelpage-icon">{hostel.icon}</div>
            <h3>{hostel.title}</h3>
            <p>{hostel.description}</p>
            <div className="hostelpage-facilities">{hostel.facilities}</div>
            <div className="hostelpage-overlay">
              <span>View Details</span>
            </div>
          </div>
        ))}
      </div>

      {selectedHostel && (
        <div className="hostelpage-modal" onClick={() => setSelectedHostel(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="modal-close" onClick={() => setSelectedHostel(null)}>&times;</span>
            <div className="modal-icon">{selectedHostel.icon}</div>
            <h3>{selectedHostel.title}</h3>
            <p>{selectedHostel.description}</p>
            <div className="modal-facilities">{selectedHostel.facilities}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HostelPage;