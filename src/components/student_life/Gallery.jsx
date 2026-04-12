// Gallery.jsx
import React, { useState } from 'react';
import './Gallery.css';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryCategories = [
    {
      category: "Campus Life",
      images: [
        { id: 1, title: "Main Campus View", icon: "📸", color: "#667eea" },
        { id: 2, title: "Library", icon: "📚", color: "#764ba2" },
        { id: 3, title: "Classroom", icon: "🏫", color: "#f093fb" },
        { id: 4, title: "Cafeteria", icon: "🍽️", color: "#f5576c" }
      ]
    },
    {
      category: "Sports & Recreation",
      images: [
        { id: 5, title: "Cricket Ground", icon: "🏏", color: "#4facfe" },
        { id: 6, title: "Basketball Court", icon: "🏀", color: "#00f2fe" },
        { id: 7, title: "Swimming Pool", icon: "🏊", color: "#43e97b" },
        { id: 8, title: "Gymnasium", icon: "💪", color: "#38f9d7" }
      ]
    },
    {
      category: "Hostel Life",
      images: [
        { id: 9, title: "Boys Hostel", icon: "👨‍🎓", color: "#fa709a" },
        { id: 10, title: "Girls Hostel", icon: "👩‍🎓", color: "#fee140" },
        { id: 11, title: "Common Room", icon: "🎮", color: "#f6d365" },
        { id: 12, title: "Mess", icon: "🍲", color: "#fda085" }
      ]
    },
    {
      category: "Events & Celebrations",
      images: [
        { id: 13, title: "Annual Fest", icon: "🎉", color: "#a18cd1" },
        { id: 14, title: "Sports Day", icon: "🏆", color: "#fbc2eb" },
        { id: 15, title: "Cultural Night", icon: "🎭", color: "#8fd3f4" },
        { id: 16, title: "Graduation Ceremony", icon: "🎓", color: "#84fab0" }
      ]
    }
  ];

  return (
    <section className="gallery-section">
      <h2>Campus Gallery</h2>
      <p className="gallery-description">
        Explore our vibrant campus life through these memorable moments and facilities.
      </p>

      {galleryCategories.map((category, idx) => (
        <div key={idx} className="gallery-category">
          <h3 className="category-title">{category.category}</h3>
          <div className="gallery-grid">
            {category.images.map((image) => (
              <div 
                key={image.id} 
                className="gallery-item"
                onClick={() => setSelectedImage(image)}
                style={{ background: `linear-gradient(135deg, ${image.color}, ${image.color}dd)` }}
              >
                <div className="gallery-icon">{image.icon}</div>
                <div className="gallery-title">{image.title}</div>
                <div className="gallery-overlay">
                  <span>Click to View</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Modal for enlarged view */}
      {selectedImage && (
        <div className="gallery-modal" onClick={() => setSelectedImage(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="modal-close" onClick={() => setSelectedImage(null)}>&times;</span>
            <div className="modal-icon">{selectedImage.icon}</div>
            <h3>{selectedImage.title}</h3>
            <p>Click outside to close</p>
          </div>
        </div>
      )}

      <div className="gallery-stats">
        <div className="stat">
          <span className="stat-number">1000+</span>
          <span className="stat-label">Photos</span>
        </div>
        <div className="stat">
          <span className="stat-number">50+</span>
          <span className="stat-label">Events Yearly</span>
        </div>
        <div className="stat">
          <span className="stat-number">10k+</span>
          <span className="stat-label">Happy Moments</span>
        </div>
      </div>
    </section>
  );
};

export default Gallery;