// AllPage.jsx
import React, { useState } from 'react';
import './AllPage.css';

const AllPage = () => {
  const [selectedItem, setSelectedItem] = useState(null);

  const allData = [
    // Campus Items
    { id: 1, title: "Main Campus View", category: "Campus", icon: "📸", description: "Beautiful view of our main campus building", color: "#667eea" },
    { id: 2, title: "Campus Garden", category: "Campus", icon: "🌳", description: "Peaceful garden areas for students", color: "#43e97b" },
    { id: 3, title: "Campus Entrance", category: "Campus", icon: "🚪", description: "Grand entrance of the institute", color: "#4facfe" },
    
    // Academic Items
    { id: 4, title: "Central Library", category: "Academic", icon: "📚", description: "Well-stocked library with digital resources", color: "#764ba2" },
    { id: 5, title: "Smart Classroom", category: "Academic", icon: "🏫", description: "Modern classrooms with smart boards", color: "#f093fb" },
    { id: 6, title: "Computer Lab", category: "Academic", icon: "💻", description: "Advanced computer laboratories", color: "#4facfe" },
    
    // Sports Items
    { id: 7, title: "Cricket Ground", category: "Sports", icon: "🏏", description: "Full-size cricket ground with practice nets", color: "#4facfe" },
    { id: 8, title: "Basketball Court", category: "Sports", icon: "🏀", description: "Synthetic courts with floodlights", color: "#00f2fe" },
    { id: 9, title: "Swimming Pool", category: "Sports", icon: "🏊", description: "Olympic-size swimming pool", color: "#43e97b" },
    
    // Hostel Items
    { id: 10, title: "Boys Hostel", category: "Hostel", icon: "👨‍🎓", description: "Comfortable accommodation for boys", color: "#fa709a" },
    { id: 11, title: "Girls Hostel", category: "Hostel", icon: "👩‍🎓", description: "Secure hostel for girls", color: "#fee140" },
    { id: 12, title: "Common Room", category: "Hostel", icon: "🎮", description: "Recreation area for students", color: "#f6d365" }
  ];

  return (
    <div className="allpage-container">
      <div className="allpage-header">
        <h2>All Gallery Items</h2>
        <p>Showing all campus facilities and moments</p>
      </div>

      <div className="allpage-grid">
        {allData.map((item) => (
          <div 
            key={item.id} 
            className="allpage-card"
            onClick={() => setSelectedItem(item)}
            style={{ background: `linear-gradient(135deg, ${item.color}, ${item.color}dd)` }}
          >
            <div className="allpage-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <span className="allpage-category">{item.category}</span>
            <div className="allpage-overlay">
              <span>Click to View</span>
            </div>
          </div>
        ))}
      </div>

      {selectedItem && (
        <div className="allpage-modal" onClick={() => setSelectedItem(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="modal-close" onClick={() => setSelectedItem(null)}>&times;</span>
            <div className="modal-icon">{selectedItem.icon}</div>
            <h3>{selectedItem.title}</h3>
            <span className="modal-category">{selectedItem.category}</span>
            <p>{selectedItem.description}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllPage;