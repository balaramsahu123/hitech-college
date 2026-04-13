import React, { useState } from 'react';
import './LabPage.css';

const LabPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const LabData = [
    {
      id: 1,
      title: "Computer Lab",
      media: "/Hii Tech pic/comp lab/WhatsApp Image 2026-04-11 at 1.33.25 PM (1).jpeg",
      description: "Advanced systems with latest software"
    },
    {
      id: 2,
      title: "Physics Lab",
      media: "/Hii Tech pic/phy lab/WhatsApp Image 2026-04-11 at 1.38.21 PM (2).jpeg",
      description: "Modern physics instruments"
    },
    {
      id: 3,
      title: "Chemistry Lab",
      media: "/Hii Tech pic/chem lab/WhatsApp Image 2026-04-11 at 1.39.33 PM.jpeg",
      description: "Fully equipped chemical lab"
    },
    {
      id: 4,
      title: "Electronics Lab",
      media: "/Hii Tech pic/elect lab/WhatsApp Image 2026-04-11 at 1.08.46 PM.jpeg",
      description: "Circuit and electronics practice"
    },
    {
      id: 5,
      title: "Mechanical Lab",
      media: "/Hii Tech pic/me lab/WhatsApp Image 2026-04-11 at 1.09.54 PM.jpeg",
      description: "Hands-on machine learning"
    },
    {
      id: 6,
      title: "Civil Lab",
      media: "/Hii Tech pic/civil lab/WhatsApp Image 2026-04-11 at 1.07.32 PM.jpeg",
      description: "Innovation and project development"
    },
    {
      id: 7,
      title: "ETC Lab",
      media: "/Hii Tech pic/etc lab/WhatsApp Image 2026-04-11 at 1.36.50 PM.jpeg",
      description: "Innovation and project development"
    },
    {
      id: 8,
      title: "Survey Lab",
      media: "/Hii Tech pic/survay lab/survay pr.webp",
      description: "Innovation and project development"
    },
    {
      id: 9,
      title: "Communication Lab",
      media: "/Hii Tech pic/communication lab/WhatsApp Image 2026-04-11 at 1.34.56 PM (1).jpeg",
      description: "Innovation and project development"
    }
  ];

  return (
    <div className="lab-page">

      {/* HEADER */}
      <div className="lab-header">
        <h1>Laboratory Facilities</h1>
        <p>Explore our modern and advanced laboratories</p>
      </div>

      {/* GRID */}
      <div className="lab-grid">
        {LabData.map((item) => (
          <div
            key={item.id}
            className="lab-card"
            onClick={() => setSelectedImage(item)}
          >
            {/* IMAGE */}
            <div className="lab-media-wrapper">
              <img src={item.media} alt={item.title} />
            </div>

            {/* OVERLAY */}
            <div className="lab-overlay">
              <span>Click to View</span>
            </div>

            {/* TEXT */}
            <div className="lab-card-content">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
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

            {/* ✅ FIXED */}
            <h3>{selectedImage.title}</h3>
            <p>{selectedImage.description}</p>
          </div>
        </div>
      )}

    </div>
  );
};

export default LabPage;