import React, { useState, useEffect } from "react";
import { FaTimes, FaExpand, FaHeart, FaShare, FaCamera, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./AllPage.css";

const AllPage = () => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedItems, setLikedItems] = useState({});

  const allData = [
    // Campus Images
    { id: 1, title: "Campus View - Main Building", media: "/Hii Tech pic/Hii Tech pic/3.webp", type: "image", description: "Modern architecture of our main academic building", category: "Campus", location: "Central Campus" },
    { id: 2, title: "Campus View - Garden Area", media: "/Hii Tech pic/Hii Tech pic/4.webp", type: "image", description: "Beautiful landscaped gardens for relaxation", category: "Campus", location: "North Campus" },
    { id: 3, title: "Campus View - Evening", media: "/Hii Tech pic/Hii Tech pic/5.jpg", type: "image", description: "Campus beautifully lit during evening hours", category: "Campus", location: "Entire Campus" },
    { id: 4, title: "Campus View - Aerial", media: "/Hii Tech pic/Hii Tech pic/6.webp", type: "image", description: "Aerial view of our sprawling campus", category: "Campus", location: "Full View" },
    { id: 5, title: "Academic Block", media: "/Hii Tech pic/Hii Tech pic/7.webp", type: "image", description: "State-of-the-art academic facilities", category: "Academic", location: "Academic Complex" },
    { id: 6, title: "Library Interior", media: "/Hii Tech pic/Hii Tech pic/8.webp", type: "image", description: "Well-stocked library with digital resources", category: "Academic", location: "Central Library" },
    { id: 7, title: "Computer Lab", media: "/Hii Tech pic/Hii Tech pic/9.webp", type: "image", description: "Modern computer labs with latest technology", category: "Lab", location: "Technology Block" },
    { id: 8, title: "Science Lab", media: "/Hii Tech pic/Hii Tech pic/10.webp", type: "image", description: "Fully equipped science laboratories", category: "Lab", location: "Science Block" },
    { id: 9, title: "Sports Ground", media: "/Hii Tech pic/Hii Tech pic/14.jpg", type: "image", description: "Large playground for outdoor sports", category: "Sports", location: "Sports Complex" },
    { id: 10, title: "Basketball Court", media: "/Hii Tech pic/Hii Tech pic/15.jpg", type: "image", description: "Professional basketball courts", category: "Sports", location: "Sports Area" },
    { id: 11, title: "Hostel Building", media: "/Hii Tech pic/Hii Tech pic/16.jpg", type: "image", description: "Comfortable hostel accommodation", category: "Hostel", location: "Residential Zone" },
    { id: 12, title: "Hostel Room", media: "/Hii Tech pic/Hii Tech pic/17.jpg", type: "image", description: "Well-furnished hostel rooms", category: "Hostel", location: "Boys Hostel" },
    { id: 13, title: "Campus Drive", media: "/Hii Tech pic/Hii Tech pic/18.jpg", type: "image", description: "Annual placement drive event", category: "Events", location: "Auditorium" },
    { id: 14, title: "Cultural Fest", media: "/Hii Tech pic/Hii Tech pic/19.jpg", type: "image", description: "Annual cultural celebration", category: "Events", location: "Campus Ground" },
    { id: 15, title: "Workshop Session", media: "/Hii Tech pic/Hii Tech pic/20.jpg", type: "image", description: "Industry expert workshops", category: "Academic", location: "Conference Hall" },
    { id: 16, title: "Sports Day", media: "/Hii Tech pic/Hii Tech pic/21.jpg", type: "image", description: "Annual sports competition", category: "Sports", location: "Sports Ground" },
    { id: 17, title: "Medical Center", media: "/Hii Tech pic/Hii Tech pic/22.jpg", type: "image", description: "24/7 healthcare facility", category: "Health", location: "Health Center" },
    { id: 18, title: "Gymnasium", media: "/Hii Tech pic/Hii Tech pic/23.jpg", type: "image", description: "Modern fitness center", category: "Sports", location: "Sports Complex" },
    { id: 19, title: "Cafeteria", media: "/Hii Tech pic/Hii Tech pic/24.jpg", type: "image", description: "Hygienic food court", category: "Facility", location: "Central Area" },
    { id: 20, title: "Seminar Hall", media: "/Hii Tech pic/Hii Tech pic/25.jpg", type: "image", description: "Modern seminar facility", category: "Academic", location: "Academic Block" },
    { id: 21, title: "Classroom", media: "/Hii Tech pic/Hii Tech pic/26.jpg", type: "image", description: "Smart classrooms with digital boards", category: "Academic", location: "Teaching Block" },
    { id: 22, title: "Auditorium", media: "/Hii Tech pic/Hii Tech pic/27.jpg", type: "image", description: "400+ capacity auditorium", category: "Facility", location: "Cultural Center" },
    { id: 23, title: "Swimming Pool", media: "/Hii Tech pic/Hii Tech pic/28.jpg", type: "image", description: "Olympic-size swimming pool", category: "Sports", location: "Aquatic Center" },
    { id: 24, title: "Wi-Fi Zone", media: "/Hii Tech pic/Hii Tech pic/29.jpg", type: "image", description: "High-speed internet everywhere", category: "Facility", location: "Entire Campus" },
  ];

  // Get current item index for navigation
  useEffect(() => {
    if (selectedItem) {
      const index = allData.findIndex(item => item.id === selectedItem.id);
      setCurrentIndex(index);
    }
  }, [selectedItem]);

  const openModal = (item) => {
    setSelectedItem(item);
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');
  };

  const closeModal = () => {
    setSelectedItem(null);
    document.body.style.overflow = 'auto';
    document.body.classList.remove('modal-open');
  };

  const navigatePrev = () => {
    const prevIndex = currentIndex === 0 ? allData.length - 1 : currentIndex - 1;
    setSelectedItem(allData[prevIndex]);
    setCurrentIndex(prevIndex);
  };

  const navigateNext = () => {
    const nextIndex = currentIndex === allData.length - 1 ? 0 : currentIndex + 1;
    setSelectedItem(allData[nextIndex]);
    setCurrentIndex(nextIndex);
  };

  const handleLike = (id, e) => {
    e.stopPropagation();
    setLikedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleShare = async (item, e) => {
    e.stopPropagation();
    if (navigator.share) {
      try {
        await navigator.share({
          title: item.title,
          text: item.description,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      alert('Share feature is not supported in this browser');
    }
  };

  // Handle escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && selectedItem) {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [selectedItem]);

  return (
    <div className="allpage-container">
      {/* HEADER */}
      <div className="allpage-header">
        <h2>Photo Gallery</h2>
        <p>Explore our beautiful campus moments and facilities</p>
      </div>

      {/* STATS BAR */}
      <div className="allpage-stats">
        <div className="stat-item">
          <FaCamera />
          <span>{allData.length}+ Photos</span>
        </div>
      </div>

      {/* GRID */}
      <div className="allpage-grid">
        {allData.map((item) => (
          <div
            key={item.id}
            className="allpage-card"
            onClick={() => openModal(item)}
          >
            <div className="media-wrapper">
              <img src={item.media} alt={item.title} />
              <div className="card-category">{item.category}</div>
            </div>
            <div className="allpage-overlay">
              <FaExpand className="expand-icon" />
              <span>Click to View</span>
            </div>
            <div className="card-info">
              <h4>{item.title}</h4>
              <p>{item.location}</p>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {selectedItem && (
        <div className="allpage-modal" onClick={closeModal}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={closeModal}>
              <FaTimes />
            </button>
            
            <button className="modal-nav prev" onClick={navigatePrev}>
              <FaChevronLeft />
            </button>
            
            <button className="modal-nav next" onClick={navigateNext}>
              <FaChevronRight />
            </button>

            <div className="modal-content-wrapper">
              <div className="modal-image-section">
                <img src={selectedItem.media} alt={selectedItem.title} className="modal-media" />
                <div className="modal-image-caption">
                  <span className="modal-category">{selectedItem.category}</span>
                </div>
              </div>
              
              <div className="modal-info-section">
                <h3>{selectedItem.title}</h3>
                <p className="modal-description">{selectedItem.description}</p>
                
                <div className="modal-details">
                  <div className="detail-item">
                    <strong>Location:</strong>
                    <span>{selectedItem.location}</span>
                  </div>
                  <div className="detail-item">
                    <strong>Type:</strong>
                    <span>{selectedItem.type === 'image' ? 'Photograph' : 'Video'}</span>
                  </div>
                </div>
                
                <div className="modal-actions">
                  <button 
                    className={`action-btn like ${likedItems[selectedItem.id] ? 'active' : ''}`}
                    onClick={(e) => handleLike(selectedItem.id, e)}
                  >
                    <FaHeart /> {likedItems[selectedItem.id] ? 'Liked' : 'Like'}
                  </button>
                  <button 
                    className="action-btn share"
                    onClick={(e) => handleShare(selectedItem, e)}
                  >
                    <FaShare /> Share
                  </button>
                </div>
                
                <div className="modal-counter">
                  <span>{currentIndex + 1} / {allData.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllPage;