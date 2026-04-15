import React, { useState, useEffect } from 'react';
import { 
  FaTimes, FaExpand, FaHeart, FaShare, FaBed, 
  FaChevronLeft, FaChevronRight, FaMapMarkerAlt, 
  FaWifi, FaShieldAlt, FaUtensils, FaTv, FaBook, FaTree,
  FaUsers, FaSnowflake, FaDumbbell, FaParking
} from 'react-icons/fa';
import './HostelPage.css';

const HostelPage = () => {
  const [selectedHostel, setSelectedHostel] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedItems, setLikedItems] = useState({});

  const hostelData = [
    {
      id: 1,
      title: "Boys Hostel - Block A",
      media: "/Hii Tech pic/Hii Tech pic/6.webp",
      description: "Spacious and well-ventilated rooms with modern furniture and attached bathrooms. Each floor has a common room with TV and study area.",
      facilities: "Wi-Fi | AC/Non-AC Rooms | Common Room | 24/7 Security | Mess | Study Table | Cupboard",
      location: "North Campus",
      capacity: "400 Students",
      category: "Boys Hostel",
      price: "₹60,000 - ₹90,000/year"
    },
    {
      id: 2,
      title: "Girls Hostel - Block C",
      media: "/Hii Tech pic/Hii Tech pic/7.webp",
      description: "Safe and secure environment with biometric access, CCTV surveillance, and female wardens. Modern rooms with all necessary amenities.",
      facilities: "Wi-Fi | AC Rooms | Gym | CCTV | Study Room | Biometric Access | Female Wardens",
      location: "East Campus",
      capacity: "200 Students",
      category: "Girls Hostel",
      price: "₹65,000 - ₹95,000/year"
    },
    {
      id: 3,
      title: "International Hostel",
      media: "/Hii Tech pic/Hii Tech pic/25.jpg",
      description: "Premium accommodation for international students with private rooms, attached kitchen, and 24/7 support staff. Cultural exchange programs organized.",
      facilities: "AC Rooms | Private Kitchen | Laundry | 24/7 Support | Study Desk | Attached Bathroom",
      location: "South Campus",
      capacity: "50 Students",
      category: "Premium",
      price: "₹1,20,000 - ₹1,50,000/year"
    },
    {
      id: 4,
      title: "Common Room",
      media: "/Hii Tech pic/Hii Tech pic/14.jpg",
      description: "Spacious recreation area equipped with indoor games, comfortable seating, and entertainment facilities for students to relax and socialize.",
      facilities: "TV | Indoor Games | Seating Area | WiFi | Reading Corner | Board Games",
      location: "Each Hostel Block",
      capacity: "100+ Students",
      category: "Facility",
      price: "Free for Hostelers"
    },
    {
      id: 5,
      title: "Hostel Mess",
      media: "/Hii Tech pic/Hii Tech pic/26.jpg",
      description: "Hygienic dining facility serving nutritious vegetarian and non-vegetarian meals. Menu includes breakfast, lunch, evening snacks, and dinner.",
      facilities: "Veg/Non-Veg | 4 Meals Daily | Clean Kitchen | RO Water | Special Festive Meals",
      location: "Central Mess",
      capacity: "1000+ Students",
      category: "Facility",
      price: "₹30,000/year (approx)"
    },
    {
      id: 6,
      title: "Hostel Garden",
      media: "/Hii Tech pic/Hii Tech pic/29.jpg",
      description: "Beautifully landscaped garden area with seating arrangements for students to relax, read, and spend quality time in nature.",
      facilities: "Sitting Area | Garden | Walking Path | Benches | Greenery",
      location: "Central Area",
      capacity: "Open Area",
      category: "Recreation",
      price: "Free"
    },
    {
      id: 7,
      title: "Study Room",
      media: "/Hii Tech pic/Hii Tech pic/21.jpg",
      description: "Dedicated quiet study areas with ample lighting, comfortable seating, and high-speed internet for focused learning.",
      facilities: "24/7 Access | WiFi | AC | Study Tables | Reading Lamps | Reference Books",
      location: "Each Hostel Block",
      capacity: "50 Students",
      category: "Facility",
      price: "Free"
    },
    {
      id: 8,
      title: "Gymnasium",
      media: "/Hii Tech pic/Hii Tech pic/23.jpg",
      description: "Fully equipped modern gymnasium with cardio machines, free weights, and strength training equipment.",
      facilities: "Cardio | Weight Training | Personal Trainer | AC | Locker Room",
      location: "Sports Complex",
      capacity: "50 at a time",
      category: "Sports",
      price: "Included in Fees"
    }
  ];

  useEffect(() => {
    if (selectedHostel) {
      const index = hostelData.findIndex(item => item.id === selectedHostel.id);
      setCurrentIndex(index);
      document.body.style.overflow = 'hidden';
      document.body.classList.add('modal-open');
    } else {
      document.body.style.overflow = 'auto';
      document.body.classList.remove('modal-open');
    }
  }, [selectedHostel]);

  const openModal = (hostel) => {
    setSelectedHostel(hostel);
  };

  const closeModal = () => {
    setSelectedHostel(null);
  };

  const navigatePrev = () => {
    const prevIndex = currentIndex === 0 ? hostelData.length - 1 : currentIndex - 1;
    setSelectedHostel(hostelData[prevIndex]);
    setCurrentIndex(prevIndex);
  };

  const navigateNext = () => {
    const nextIndex = currentIndex === hostelData.length - 1 ? 0 : currentIndex + 1;
    setSelectedHostel(hostelData[nextIndex]);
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
      if (e.key === 'Escape' && selectedHostel) {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [selectedHostel]);

  return (
    <div className="hostelpage-container">
      {/* HEADER */}
      <div className="hostelpage-header">
        <h1>Hostel Accommodation</h1>
        <p>Comfortable and secure hostel facilities with modern amenities</p>
      </div>

      {/* GRID */}
      <div className="hostelpage-grid">
        {hostelData.map((hostel) => (
          <div
            key={hostel.id}
            className="hostelpage-card"
            // onClick={() => openModal(hostel)}
          >
            <div className="media-wrapper">
              <img src={hostel.media} alt={hostel.title} />
              <div className="card-category">{hostel.category}</div>
            </div>

            <div className="hostelpage-overlay">
              <FaExpand className="expand-icon" />
              <span>Click to View</span>
            </div>

            <div className="card-info">
              <h4>{hostel.title}</h4>
              <p>
                <FaMapMarkerAlt />
                {hostel.location}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {selectedHostel && (
        <div className="hostelpage-modal" onClick={closeModal}>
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
                <img src={selectedHostel.media} alt={selectedHostel.title} className="modal-media" />
                <div className="modal-image-caption">
                  <span className="modal-category">{selectedHostel.category}</span>
                </div>
              </div>
              
              <div className="modal-info-section">
                <h3>{selectedHostel.title}</h3>
                <p className="modal-description">{selectedHostel.description}</p>
                
                <div className="modal-details">
                  <div className="detail-item">
                    <FaMapMarkerAlt className="detail-icon" />
                    <div>
                      <strong>Location</strong>
                      <span>{selectedHostel.location}</span>
                    </div>
                  </div>
                  <div className="detail-item">
                    <FaUsers className="detail-icon" />
                    <div>
                      <strong>Capacity</strong>
                      <span>{selectedHostel.capacity}</span>
                    </div>
                  </div>
                  <div className="detail-item">
                    <FaBed className="detail-icon" />
                    <div>
                      <strong>Price</strong>
                      <span>{selectedHostel.price}</span>
                    </div>
                  </div>
                </div>
                
                <div className="modal-facilities">
                  <h4>Facilities Included:</h4>
                  <div className="facilities-grid">
                    {selectedHostel.facilities.split(' | ').map((facility, idx) => (
                      <span key={idx} className="facility-tag">{facility}</span>
                    ))}
                  </div>
                </div>
                
                <div className="modal-actions">
                  <button 
                    className={`action-btn like ${likedItems[selectedHostel.id] ? 'active' : ''}`}
                    onClick={(e) => handleLike(selectedHostel.id, e)}
                  >
                    <FaHeart /> {likedItems[selectedHostel.id] ? 'Liked' : 'Like'}
                  </button>
                  <button 
                    className="action-btn share"
                    onClick={(e) => handleShare(selectedHostel, e)}
                  >
                    <FaShare /> Share
                  </button>
                </div>
                
                <div className="modal-counter">
                  <span>{currentIndex + 1} / {hostelData.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HostelPage;