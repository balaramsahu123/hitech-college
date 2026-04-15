import React, { useEffect, useState, useRef } from 'react';
import { 
  FaCamera, FaArrowLeft, FaArrowRight, 
  FaUniversity, FaBook, FaFlask, FaMusic,
  FaUtensils, FaBed, FaTree, FaFutbol,
  FaChalkboardTeacher, FaMicrophone, FaLaptopCode,
  FaTimes, FaExpand, FaHeart, FaShare, FaInfoCircle
} from 'react-icons/fa';
import "./CampusLife.css";

function CampusLife() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const autoPlayRef = useRef(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Counter states
  const [counters, setCounters] = useState({
    acres: 0,
    books: 0,
    labs: 0,
    sports: 0
  });
  
  const [hasAnimated, setHasAnimated] = useState(false);
  const statsRef = useRef(null);

  // Scrolling images data
  const scrollingImages = [
    { src: "/collegeimage/garden.jpg", alt: "Campus Garden", icon: FaTree, title: "Green Campus", description: "Lush green environment for peaceful learning", category: "Nature", fullDesc: "Our 50+ acre campus features beautifully landscaped gardens, walking paths, and green spaces that provide a serene environment for learning and relaxation. The botanical garden houses over 100 species of plants and trees." },
    { src: "/collegeimage/campus-view.jpg", alt: "Campus View", icon: FaUniversity, title: "Main Building", description: "Modern architecture with state-of-art facilities", category: "Infrastructure", fullDesc: "The iconic main building features modern architecture, spacious lecture halls, faculty offices, and administrative facilities. Designed to inspire learning and collaboration." },
    { src: "/collegeimage/activity-sports.jpg", alt: "Sports Activity", icon: FaFutbol, title: "Sports Complex", description: "Indoor & outdoor sports facilities", category: "Sports", fullDesc: "Our world-class sports complex includes a cricket ground, football field, basketball courts, tennis courts, swimming pool, and fully equipped gymnasium." },
    { src: "/collegeimage/library.jpg", alt: "Library", icon: FaBook, title: "Central Library", description: "50,000+ books and digital resources", category: "Academics", fullDesc: "The central library houses over 50,000 books, journals, and digital resources. Features include reading rooms, digital archives, and 24/7 study areas." },
    { src: "/collegeimage/hostel.jpg", alt: "Hostel", icon: FaBed, title: "Students Hostel", description: "Comfortable accommodation for outstation students", category: "Facility", fullDesc: "Separate hostel facilities for boys and girls with modern amenities, nutritious meals, 24/7 security, and recreational areas for comfortable living." },
    { src: "/collegeimage/lab-students.jpg", alt: "Computer Lab", icon: FaLaptopCode, title: "Modern Labs", description: "Cutting-edge equipment and technology", category: "Academics", fullDesc: "State-of-the-art laboratories equipped with the latest technology for hands-on learning and research in computer science, electronics, and mechanical engineering." },
    { src: "/collegeimage/classroom.jpg", alt: "Classroom", icon: FaChalkboardTeacher, title: "Smart Classrooms", description: "Digital learning with smart boards", category: "Academics", fullDesc: "Smart classrooms equipped with interactive whiteboards, projectors, and high-speed internet to facilitate modern digital learning experiences." },
    { src: "/collegeimage/auditorium.jpg", alt: "Auditorium", icon: FaMicrophone, title: "Auditorium", description: "400+ capacity for events and seminars", category: "Facility", fullDesc: "The state-of-the-art auditorium can accommodate over 400 people and is equipped with advanced sound systems, lighting, and projection facilities." }
  ];

  // Number of cards to show at once
  const cardsToShow = 2;
  const maxIndex = Math.ceil(scrollingImages.length / cardsToShow) - 1;

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex === maxIndex ? 0 : prevIndex + 1
        );
      }, 4000);
    }
    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [isAutoPlaying, maxIndex]);

  // Pause auto-play on hover
  const handleMouseEnter = () => {
    setIsAutoPlaying(false);
  };

  const handleMouseLeave = () => {
    setIsAutoPlaying(true);
  };

  // Navigation handlers
  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? maxIndex : prevIndex - 1
    );
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === maxIndex ? 0 : prevIndex + 1
    );
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  // Open modal with selected image
  const openModal = (image) => {
    setSelectedImage(image);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  // Handle escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isModalOpen) {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isModalOpen]);

  // Counter animation function
  const animateNumber = (start, end, duration, setter, key) => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const currentValue = Math.floor(progress * (end - start) + start);
      setter(prev => ({ ...prev, [key]: currentValue }));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  };

  // Intersection Observer for stats section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            animateNumber(0, 50, 2000, setCounters, 'acres');
            animateNumber(0, 50, 2000, setCounters, 'books');
            animateNumber(0, 15, 1500, setCounters, 'labs');
            animateNumber(0, 10, 1500, setCounters, 'sports');
          }
        });
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, [hasAnimated]);

  return (
    <div className="campus-life-page">
      {/* Gallery Preview Section - Static Grid */}
      <section className="gallery-preview">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">
              <FaCamera className="tag-icon" /> CAMPUS MOMENTS
            </span>
            <h2 className="section-title">Campus Life in Frames</h2>
            <p className="section-subtitle">
              Explore the vibrant life and world-class facilities at Hi-Tech Institute
            </p>
          </div>
          
          <div className="photo-grid">
            <div className="photo-card" onClick={() => openModal({ ...scrollingImages[0], src: "/collegeimage/campus-drive.jpg", title: "Campus Drive", description: "Corporate recruitment events", fullDesc: "Annual campus drive where top companies visit to recruit our talented students. Over 150+ companies participate every year." })}>
              <div className="photo-image">
                <img src="/collegeimage/campus-drive.jpg" alt="Campus Drive" />
                <div className="photo-overlay middle-screen">
                  <div className="overlay-content">
                    <FaUniversity className="overlay-icon" />
                    <h4>Campus Drive</h4>
                    <p>Corporate recruitment events</p>
                    <button className="view-details-btn">View Details</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="photo-card" onClick={() => openModal({ ...scrollingImages[6], src: "/collegeimage/classroom.jpg", title: "Smart Classrooms", description: "Digital learning environment", fullDesc: "Our smart classrooms are equipped with interactive whiteboards, projectors, and high-speed internet to facilitate modern digital learning experiences." })}>
              <div className="photo-image">
                <img src="/collegeimage/classroom.jpg" alt="Smart Classroom" />
                <div className="photo-overlay middle-screen">
                  <div className="overlay-content">
                    <FaBook className="overlay-icon" />
                    <h4>Smart Classrooms</h4>
                    <p>Digital learning environment</p>
                    <button className="view-details-btn">View Details</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="photo-card" onClick={() => openModal({ ...scrollingImages[5], src: "/collegeimage/lab-students.jpg", title: "Modern Labs", description: "Cutting-edge equipment", fullDesc: "State-of-the-art laboratories equipped with the latest technology for hands-on learning and research in various fields." })}>
              <div className="photo-image">
                <img src="/collegeimage/lab-students.jpg" alt="Students in Lab" />
                <div className="photo-overlay middle-screen">
                  <div className="overlay-content">
                    <FaFlask className="overlay-icon" />
                    <h4>Modern Labs</h4>
                    <p>Cutting-edge equipment</p>
                    <button className="view-details-btn">View Details</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="photo-card" onClick={() => openModal({ ...scrollingImages[0], src: "/collegeimage/activities.jpg", title: "Cultural & Tech Fests", description: "Annual celebrations", fullDesc: "Annual cultural and technical festivals featuring competitions, workshops, celebrity performances, and student showcases." })}>
              <div className="photo-image">
                <img src="/collegeimage/activities.jpg" alt="Student Activities" />
                <div className="photo-overlay middle-screen">
                  <div className="overlay-content">
                    <FaMusic className="overlay-icon" />
                    <h4>Cultural & Tech Fests</h4>
                    <p>Annual celebrations</p>
                    <button className="view-details-btn">View Details</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2-Card Full Height/Width Carousel Section */}
      <section className="scrolling-carousel">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Virtual Tour</h2>
            <p className="section-subtitle">
              Experience our campus through this visual journey
            </p>
          </div>

          <div 
            className="carousel-container"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button className="carousel-btn prev-btn" onClick={goToPrevious}>
              <FaArrowLeft />
            </button>

            <div className="carousel-viewport">
              <div 
                className="carousel-track-2cards"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {Array.from({ length: Math.ceil(scrollingImages.length / cardsToShow) }).map((_, slideIndex) => (
                  <div className="carousel-slide-2cards" key={slideIndex}>
                    {scrollingImages.slice(slideIndex * cardsToShow, slideIndex * cardsToShow + cardsToShow).map((image, idx) => (
                      <div 
                        className="carousel-card" 
                        key={idx}
                        onClick={() => openModal(image)}
                      >
                        <div className="card-image-full">
                          <img src={image.src} alt={image.alt} />
                          <div className="card-overlay-middle">
                            <div className="overlay-middle-content">
                              <div className="overlay-icon-large">
                                <image.icon />
                              </div>
                              <h3>{image.title}</h3>
                              <p>{image.description}</p>
                              <button className="explore-btn">
                                <FaInfoCircle /> Explore More
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <button className="carousel-btn next-btn" onClick={goToNext}>
              <FaArrowRight />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="carousel-dots">
            {Array.from({ length: Math.ceil(scrollingImages.length / cardsToShow) }).map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => {
                  setCurrentIndex(index);
                  setIsAutoPlaying(false);
                  setTimeout(() => setIsAutoPlaying(true), 5000);
                }}
              />
            ))}
          </div>

          {/* Auto-play indicator */}
          <div className="auto-play-indicator">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ 
                  animation: isAutoPlaying ? 'progress 4s linear infinite' : 'none' 
                }}
              />
            </div>
            <p className="auto-play-text">
              {isAutoPlaying ? 'Auto-playing • Hover to pause' : 'Paused • Click arrows to navigate'}
            </p>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="campus-stats" ref={statsRef}>
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <FaUniversity className="stat-icon" />
              <h3>{counters.acres}+</h3>
              <p>Acres Campus</p>
            </div>
            <div className="stat-card">
              <FaBook className="stat-icon" />
              <h3>{counters.books}K+</h3>
              <p>Books in Library</p>
            </div>
            <div className="stat-card">
              <FaFlask className="stat-icon" />
              <h3>{counters.labs}+</h3>
              <p>Modern Labs</p>
            </div>
            <div className="stat-card">
              <FaFutbol className="stat-icon" />
              <h3>{counters.sports}+</h3>
              <p>Sports Facilities</p>
            </div>
          </div>
        </div>
      </section>

      {/* Modal for fullscreen view */}
      {isModalOpen && selectedImage && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              <FaTimes />
            </button>
            <div className="modal-content">
              <div className="modal-image-full">
                <img src={selectedImage.src} alt={selectedImage.alt} />
                <div className="modal-image-caption">
                  <span className="modal-category">{selectedImage.category || "Campus Life"}</span>
                </div>
              </div>
              <div className="modal-info-full">
                <div className="modal-icon">
                  {selectedImage.icon && <selectedImage.icon />}
                </div>
                <h2>{selectedImage.title}</h2>
                <p className="modal-description">{selectedImage.fullDesc || selectedImage.description}</p>
                <div className="modal-features">
                  <div className="feature">
                    <FaHeart className="feature-icon" />
                    <span>Join Community</span>
                  </div>
                  <div className="feature">
                    <FaShare className="feature-icon" />
                    <span>Share Experience</span>
                  </div>
                </div>
                <div className="modal-actions-full">
                  <button className="modal-btn-primary" onClick={closeModal}>
                    Close Gallery
                  </button>
                  <button className="modal-btn-secondary">
                    Schedule Visit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CampusLife;