import React, { useState, useEffect } from 'react';
import { FaTimes, FaExpand, FaHeart, FaShare, FaCamera, FaChevronLeft, FaChevronRight, FaMapMarkerAlt, FaTree, FaBuilding } from 'react-icons/fa';
import './Campus.css';

const Campus = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedItems, setLikedItems] = useState({});

  const campusData = [
    {
      id: 1,
      title: "Main Building",
      media: "/Hii Tech pic/Hii Tech pic/3.webp",
      description: "Modern architecture of our main academic building with state-of-art facilities",
      location: "Central Campus",
      category: "Infrastructure",
      date: "2024"
    },
    {
      id: 2,
      title: "Campus Garden",
      media: "/Hii Tech pic/Hii Tech pic/4.webp",
      description: "Beautiful landscaped gardens for relaxation and outdoor activities",
      location: "North Campus",
      category: "Nature",
      date: "2024"
    },
    {
      id: 3,
      title: "Library Building",
      media: "/Hii Tech pic/Hii Tech pic/8.webp",
      description: "Central library with thousands of books and digital resources",
      location: "Academic Block",
      category: "Facility",
      date: "2023"
    },
    {
      id: 4,
      title: "Science Block",
      media: "/Hii Tech pic/Hii Tech pic/10.webp",
      description: "State-of-the-art science laboratories and research centers",
      location: "East Campus",
      category: "Academic",
      date: "2024"
    },
    {
      id: 5,
      title: "Sports Complex",
      media: "/Hii Tech pic/Hii Tech pic/23.jpg",
      description: "World-class sports facilities including gym and indoor courts",
      location: "West Campus",
      category: "Sports",
      date: "2023"
    },
    {
      id: 6,
      title: "Auditorium",
      media: "/Hii Tech pic/Hii Tech pic/27.jpg",
      description: "400+ capacity auditorium for events and seminars",
      location: "Cultural Center",
      category: "Facility",
      date: "2024"
    },
    {
      id: 7,
      title: "Campus Drive",
      media: "/Hii Tech pic/Hii Tech pic/18.jpg",
      description: "Beautiful tree-lined pathways across the campus",
      location: "Entire Campus",
      category: "Infrastructure",
      date: "2024"
    },
    {
      id: 8,
      title: "Student Activity Center",
      media: "/Hii Tech pic/Hii Tech pic/19.jpg",
      description: "Hub for student clubs and extracurricular activities",
      location: "Central Area",
      category: "Facility",
      date: "2023"
    },
    {
      id: 9,
      title: "Cafeteria",
      media: "/Hii Tech pic/Hii Tech pic/24.jpg",
      description: "Hygienic food court with多种 cuisine options",
      location: "Central Campus",
      category: "Facility",
      date: "2024"
    }
  ];

  useEffect(() => {
    if (selectedImage) {
      const index = campusData.findIndex(item => item.id === selectedImage.id);
      setCurrentIndex(index);
      document.body.style.overflow = 'hidden';
      document.body.classList.add('modal-open');
    } else {
      document.body.style.overflow = 'auto';
      document.body.classList.remove('modal-open');
    }
  }, [selectedImage]);

  const openModal = (item) => {
    setSelectedImage(item);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const navigatePrev = () => {
    const prevIndex = currentIndex === 0 ? campusData.length - 1 : currentIndex - 1;
    setSelectedImage(campusData[prevIndex]);
    setCurrentIndex(prevIndex);
  };

  const navigateNext = () => {
    const nextIndex = currentIndex === campusData.length - 1 ? 0 : currentIndex + 1;
    setSelectedImage(campusData[nextIndex]);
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
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  // Handle escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && selectedImage) {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [selectedImage]);

  return (
    <div className="campus-page">
      {/* HEADER */}
      <div className="campus-header">
        <h1>Campus Gallery</h1>
        <p>Explore our beautiful and vibrant campus through these memorable moments</p>
      </div>

  
      {/* GRID */}
      <div className="campus-grid">
        {campusData.map((item) => (
          <div
            key={item.id}
            className="campus-card"
            onClick={() => openModal(item)}
          >
            <div className="media-wrapper">
              <img src={item.media} alt={item.title} />
              <div className="card-category">{item.category}</div>
            </div>

            <div className="campus-overlay">
              <FaExpand className="expand-icon" />
              <span>Click to View</span>
            </div>

            <div className="card-info">
              <h4>{item.title}</h4>
              <p>
                <FaMapMarkerAlt />
                {item.location}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {selectedImage && (
        <div className="campus-modal" onClick={closeModal}>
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
                <img src={selectedImage.media} alt={selectedImage.title} className="modal-media" />
                <div className="modal-image-caption">
                  <span className="modal-category">{selectedImage.category}</span>
                </div>
              </div>
              
              <div className="modal-info-section">
                <h3>{selectedImage.title}</h3>
                <p className="modal-description">{selectedImage.description}</p>
                
                <div className="modal-details">
                  <div className="detail-item">
                    <FaMapMarkerAlt className="detail-icon" />
                    <div>
                      <strong>Location</strong>
                      <span>{selectedImage.location}</span>
                    </div>
                  </div>
                  <div className="detail-item">
                    <FaCamera className="detail-icon" />
                    <div>
                      <strong>Year</strong>
                      <span>{selectedImage.date}</span>
                    </div>
                  </div>
                </div>
                
                <div className="modal-actions">
                  <button 
                    className={`action-btn like ${likedItems[selectedImage.id] ? 'active' : ''}`}
                    onClick={(e) => handleLike(selectedImage.id, e)}
                  >
                    <FaHeart /> {likedItems[selectedImage.id] ? 'Liked' : 'Like'}
                  </button>
                  <button 
                    className="action-btn share"
                    onClick={(e) => handleShare(selectedImage, e)}
                  >
                    <FaShare /> Share
                  </button>
                </div>
                
                <div className="modal-counter">
                  <span>{currentIndex + 1} / {campusData.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Campus;