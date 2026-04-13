import React, { useState } from 'react';
import './Academic.css';

const Academic = () => {
  const [selectedItem, setSelectedItem] = useState(null);

  const academicData = [
    {
      id: 1,
      title: "Central Library",
      media: "/Hii Tech pic/Hii Tech pic/9.webp",
      description: "Well-stocked library with books and digital resources",
      details: "Open 24/7 | 500+ Seats"
    },
    {
      id: 2,
      title: "Smart Classroom",
      media: "/Hii Tech pic/Hii Tech pic/15.jpg",
      description: "Modern classrooms with smart boards",
      details: "AC | Projector | Smart Tech"
    },
    {
      id: 3,
      title: "Computer Lab",
      media: "/Hii Tech pic/Hii Tech pic/16.jpg",
      description: "Advanced computer labs with internet",
      details: "200+ Systems | High Speed Net"
    },
    {
      id: 4,
      title: "Science Lab",
      media: "/Hii Tech pic/Hii Tech pic/18.jpg",
      description: "Fully equipped labs",
      details: "Modern Equipment"
    },
    {
      id: 5,
      title: "Lecture Hall",
      media: "/Hii Tech pic/Hii Tech pic/19.jpg",
      description: "Spacious lecture halls",
      details: "200+ Seats | AC"
    },
    {
      id: 6,
      title: "Seminar Hall",
      media: "/Hii Tech pic/Hii Tech pic/20.jpg",
      description: "Seminar & conference halls",
      details: "AV Setup | 300 Capacity"
    },
    {
      id: 7,
      title: "Research Center",
      media: "/Hii Tech pic/Hii Tech pic/22.jpg",
      description: "Research facilities",
      details: "PhD | Innovation"
    },
    {
      id: 8,
      title: "Digital Classroom",
      media: "/Hii Tech pic/Hii Tech pic/28.jpg",
      description: "E-learning enabled rooms",
      details: "Online Learning"
    },
       {
      id: 9,
      title: "Digital Classroom",
      media: "/Hii Tech pic/Hii Tech pic/17.jpg",
      description: "E-learning enabled rooms",
      details: "Online Learning"
    }
  ];

  return (
    <div className="academic-page">

      {/* HEADER */}
      <div className="academic-header">
        <h1>Academic Facilities</h1>
        <p>World-class academic infrastructure</p>
      </div>

      {/* STATS */}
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

      {/* GRID */}
      <div className="academic-grid">
        {academicData.map((item) => (
          <div
            key={item.id}
            className="academic-card"
            onClick={() => setSelectedItem(item)}
          >
            {/* IMAGE */}
            <div className="media-wrapper">
              <img src={item.media} alt={item.title} />
            </div>

            {/* OVERLAY */}
            <div className="academic-overlay">
              <span>Click to View</span>
            </div>

            {/* TEXT */}
           
          </div>
        ))}
      </div>

      {/* MODAL */}
      {selectedItem && (
        <div
          className="academic-modal"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <span
              className="modal-close"
              onClick={() => setSelectedItem(null)}
            >
              &times;
            </span>

            <img
              src={selectedItem.media}
              alt={selectedItem.title}
              className="modal-media"
            />

           
          </div>
        </div>
      )}

    </div>
  );
};

export default Academic;