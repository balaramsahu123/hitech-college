import React, { useState } from 'react';
import './HostelPage.css';

const HostelPage = () => {
  const [selectedHostel, setSelectedHostel] = useState(null);

  const hostelData = [
    {
      id: 1,
      title: "Boys Hostel",
      media: "/Hii Tech pic/Hii Tech pic/6.webp",
      description: "Comfortable accommodation for boys with all modern amenities",
      facilities: "Wi-Fi | AC Rooms | Common Room | 24/7 Security | Mess"
    },
    {
      id: 2,
      title: "Girls Hostel",
      media: "/Hii Tech pic/Hii Tech pic/7.webp",
      description: "Secure hostel for girls with 24/7 security",
      facilities: "Wi-Fi | AC Rooms | Gym | CCTV | Study Room"
    },
    {
      id: 3,
      title: "International Hostel",
      media: "/Hii Tech pic/Hii Tech pic/25.jpg",
      description: "Premium accommodation for international students",
      facilities: "AC Rooms | Private Kitchen | Laundry | 24/7 Support"
    },
    {
      id: 4,
      title: "Common Room",
      media: "/Hii Tech pic/Hii Tech pic/14.jpg",
      description: "Recreation area with indoor games",
      facilities: "TV | Indoor Games | Seating Area | WiFi"
    },
    {
      id: 5,
      title: "Hostel Mess",
      media: "/Hii Tech pic/Hii Tech pic/26.jpg",
      description: "Hygienic dining facilities",
      facilities: "Veg/Non-Veg | 4 Meals Daily"
    },
    {
      id: 6,
      title: "Hostel Garden",
      media: "/Hii Tech pic/Hii Tech pic/29.jpg",
      description: "Green spaces for relaxation",
      facilities: "Sitting Area | Garden"
    },
    {
      id: 7,
      title: "Study Room",
      media: "/Hii Tech pic/Hii Tech pic/21.jpg",
      description: "Quiet study areas",
      facilities: "24/7 Access | WiFi | AC"
    }
  ];

  return (
    <div className="hostelpage-container">

      {/* HEADER */}
      <div className="hostelpage-header">
        <h1>Hostel Accommodation</h1>
        <p>Comfortable and secure hostel facilities with modern amenities</p>
      </div>

      {/* STATS */}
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

      {/* GRID */}
      <div className="hostelpage-grid">
        {hostelData.map((hostel) => (
          <div
            key={hostel.id}
            className="hostelpage-card"
            onClick={() => setSelectedHostel(hostel)}
          >
            {/* IMAGE */}
            <div className="media-wrapper">
              <img src={hostel.media} alt={hostel.title} />
            </div>

            {/* OVERLAY */}
            <div className="hostelpage-overlay">
              <span>Click to View</span>
            </div>

            {/* TEXT */}
            
          </div>
        ))}
      </div>

      {/* MODAL */}
      {selectedHostel && (
        <div
          className="hostelpage-modal"
          onClick={() => setSelectedHostel(null)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <span
              className="modal-close"
              onClick={() => setSelectedHostel(null)}
            >
              &times;
            </span>

            <img
              src={selectedHostel.media}
              alt={selectedHostel.title}
              className="modal-media"
            />

            {/* <h3>{selectedHostel.title}</h3>
            <p>{selectedHostel.description}</p>
            <div className="modal-facilities">
              {selectedHostel.facilities}
            </div> */}
          </div>
        </div>
      )}

    </div>
  );
};

export default HostelPage;