import React, { useState } from 'react';
import './Campus.css';

const Campus = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const campusData = [
    {
      id: 1,
      title: "Campus View 1",
      media: "/Hii Tech pic/Hii Tech pic/3.webp",
      description: "Campus gallery image"
    },
    {
      id: 2,
      title: "Campus View 2",
      media: "/Hii Tech pic/Hii Tech pic/4.webp",
      description: "Campus gallery image"
    },
    {
      id: 3,
      title: "Campus View 3",
      media: "/Hii Tech pic/Hii Tech pic/8.webp",
      description: "Campus gallery image"
    },
    {
      id: 4,
      title: "Campus View 4",
      media: "/Hii Tech pic/Hii Tech pic/10.webp",
      description: "Campus gallery image"
    },
    {
      id: 5,
      title: "Campus View 5",
      media: "/Hii Tech pic/Hii Tech pic/23.jpg",
      description: "Campus gallery image"
    },
    {
      id: 6,
      title: "Campus View 6",
      media: "/Hii Tech pic/Hii Tech pic/27.jpg",
      description: "Campus gallery image"
    }
  ];

  return (
    <div className="campus-page">

      {/* HEADER */}
      <div className="campus-header">
        <h1>Campus Gallery</h1>
        <p>Explore our beautiful and vibrant campus</p>
      </div>

      {/* STATS */}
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

      {/* GRID */}
      <div className="campus-grid">
        {campusData.map((item) => (
          <div
            key={item.id}
            className="campus-card"
            onClick={() => setSelectedImage(item)}
          >
            {/* IMAGE */}
            <div className="media-wrapper">
              <img src={item.media} alt={item.title} />
            </div>

            {/* OVERLAY */}
            <div className="campus-overlay">
              <span>Click to View</span>
            </div>

            {/* TEXT */}
            
          </div>
        ))}
      </div>

      {/* MODAL */}
      {selectedImage && (
        <div
          className="campus-modal"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <span
              className="modal-close"
              onClick={() => setSelectedImage(null)}
            >
              &times;
            </span>

            <img
              src={selectedImage.media}
              alt={selectedImage.title}
              className="modal-media"
            />

          
          </div>
        </div>
      )}
    </div>
  );
};

export default Campus;