import React, { useState, useEffect } from 'react';
import { 
  FaTimes, FaExpand, FaHeart, FaShare, FaFlask, 
  FaChevronLeft, FaChevronRight, FaMicroscope, 
  FaLaptopCode, FaAtom, FaTools, FaChartLine,
  FaDesktop, FaMicrochip, FaVial, FaCogs , FaUsers
} from 'react-icons/fa';
import './LabPage.css';

const LabPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedItems, setLikedItems] = useState({});

  const LabData = [
    {
      id: 1,
      title: "Computer Lab",
      media: "/Hii Tech pic/comp lab/WhatsApp Image 2026-04-11 at 1.33.25 PM (1).jpeg",
      description: "Advanced computer systems with latest software and high-speed internet connectivity.",
      facilities: "100+ Systems | Latest Software | High-Speed Internet | Printer | Projector",
      location: "Technology Block, 2nd Floor",
      capacity: "60 Students",
      category: "Computer Science",
      icon: <FaLaptopCode />
    },
    {
      id: 2,
      title: "Physics Lab",
      media: "/Hii Tech pic/phy lab/WhatsApp Image 2026-04-11 at 1.38.21 PM (2).jpeg",
      description: "Modern physics laboratory equipped with advanced instruments for experiments in optics, electricity, and mechanics.",
      facilities: "Optics Equipment | Electrical Instruments | Mechanics Setup | Digital Meters",
      location: "Science Block, 1st Floor",
      capacity: "40 Students",
      category: "Science",
      icon: <FaAtom />
    },
    {
      id: 3,
      title: "Chemistry Lab",
      media: "/Hii Tech pic/chem lab/WhatsApp Image 2026-04-11 at 1.39.33 PM.jpeg",
      description: "Fully equipped chemical laboratory with fume hoods, analytical balances, and a wide range of chemicals for experiments.",
      facilities: "Fume Hoods | Analytical Balances | Chemical Storage | Safety Equipment",
      location: "Science Block, Ground Floor",
      capacity: "50 Students",
      category: "Science",
      icon: <FaFlask />
    },
    {
      id: 4,
      title: "Electronics Lab",
      media: "/Hii Tech pic/elect lab/WhatsApp Image 2026-04-11 at 1.08.46 PM.jpeg",
      description: "State-of-the-art electronics lab for circuit design, microcontroller programming, and embedded systems.",
      facilities: "Oscilloscopes | Function Generators | Microcontrollers | Soldering Stations",
      location: "Engineering Block, 2nd Floor",
      capacity: "45 Students",
      category: "Engineering",
      icon: <FaMicrochip />
    },
    {
      id: 5,
      title: "Mechanical Lab",
      media: "/Hii Tech pic/me lab/WhatsApp Image 2026-04-11 at 1.09.54 PM.jpeg",
      description: "Hands-on mechanical engineering lab with machines for material testing, thermal engineering, and manufacturing processes.",
      facilities: "Lathe Machines | Milling Machines | Drilling Machines | Material Testing",
      location: "Engineering Block, Ground Floor",
      capacity: "40 Students",
      category: "Engineering",
      icon: <FaCogs />
    },
    {
      id: 6,
      title: "Civil Lab",
      media: "/Hii Tech pic/civil lab/WhatsApp Image 2026-04-11 at 1.07.32 PM.jpeg",
      description: "Civil engineering lab for material testing, soil mechanics, and structural analysis.",
      facilities: "Compression Machine | Sieve Analysis | Concrete Mixer | Survey Equipment",
      location: "Engineering Block, Ground Floor",
      capacity: "35 Students",
      category: "Engineering",
      icon: <FaTools />
    },
    {
      id: 7,
      title: "ETC Lab",
      media: "/Hii Tech pic/etc lab/WhatsApp Image 2026-04-11 at 1.36.50 PM.jpeg",
      description: "Electronics and Telecommunication lab for communication systems, signal processing, and networking.",
      facilities: "Communication Kits | Signal Generators | Network Analyzers | Antenna Systems",
      location: "Technology Block, 3rd Floor",
      capacity: "40 Students",
      category: "Engineering",
      icon: <FaMicrochip />
    },
    {
      id: 8,
      title: "Survey Lab",
      media: "/Hii Tech pic/survay lab/survay pr.webp",
      description: "Surveying lab equipped with modern instruments for land surveying and mapping.",
      facilities: "Total Station | Theodolite | Dumpy Level | GPS Equipment",
      location: "Civil Block, Ground Floor",
      capacity: "30 Students",
      category: "Civil Engineering",
      icon: <FaChartLine />
    },
    {
      id: 9,
      title: "Communication Lab",
      media: "/Hii Tech pic/communication lab/WhatsApp Image 2026-04-11 at 1.34.56 PM (1).jpeg",
      description: "Advanced communication lab for studying analog and digital communication systems.",
      facilities: "Analog Kits | Digital Kits | Fiber Optics | Microwave Equipment",
      location: "Technology Block, 3rd Floor",
      capacity: "35 Students",
      category: "Engineering",
      icon: <FaDesktop />
    }
  ];

  useEffect(() => {
    if (selectedImage) {
      const index = LabData.findIndex(item => item.id === selectedImage.id);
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
    const prevIndex = currentIndex === 0 ? LabData.length - 1 : currentIndex - 1;
    setSelectedImage(LabData[prevIndex]);
    setCurrentIndex(prevIndex);
  };

  const navigateNext = () => {
    const nextIndex = currentIndex === LabData.length - 1 ? 0 : currentIndex + 1;
    setSelectedImage(LabData[nextIndex]);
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
    <div className="lab-page">
      {/* HEADER */}
      <div className="lab-header">
        <h1>Laboratory Facilities</h1>
        <p>Explore our modern and advanced laboratories equipped with state-of-the-art technology</p>
      </div>
      

      {/* GRID */}
      <div className="lab-grid">
        {LabData.map((item) => (
          <div
            key={item.id}
            className="lab-card"
            onClick={() => openModal(item)}
          >
            <div className="lab-media-wrapper">
              <img src={item.media} alt={item.title} />
              <div className="card-category">{item.category}</div>
            </div>

            <div className="lab-overlay">
              <FaExpand className="expand-icon" />
              <span>Click to View</span>
            </div>

            <div className="lab-card-content">
              <div className="lab-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description.substring(0, 60)}...</p>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {selectedImage && (
        <div className="lab-modal" onClick={closeModal}>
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
                <div className="modal-header-icon">
                  {selectedImage.icon}
                </div>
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
                    <FaUsers className="detail-icon" />
                    <div>
                      <strong>Capacity</strong>
                      <span>{selectedImage.capacity}</span>
                    </div>
                  </div>
                  <div className="detail-item">
                    <FaVial className="detail-icon" />
                    <div>
                      <strong>Equipment</strong>
                      <span>{selectedImage.facilities.split(' | ').length}+ Items</span>
                    </div>
                  </div>
                </div>
                
                <div className="modal-facilities">
                  <h4>Facilities & Equipment:</h4>
                  <div className="facilities-grid">
                    {selectedImage.facilities.split(' | ').map((facility, idx) => (
                      <span key={idx} className="facility-tag">{facility}</span>
                    ))}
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
                  <span>{currentIndex + 1} / {LabData.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LabPage;