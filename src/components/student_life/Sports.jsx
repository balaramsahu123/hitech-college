import React, { useState } from 'react';
import { 
  FaFootballBall, FaBasketballBall, FaSwimmer, 
  FaRunning, FaTableTennis, FaDumbbell, 
  FaExpand, FaHeart, FaShare, FaTimes,
  FaInfoCircle, FaClock, FaUsers, FaAward,
  FaMapMarkerAlt, FaCalendarAlt
} from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import './Sports.css';

const sportsData = [
  {
    id: '01',
    title: 'Cricket Ground',
    desc: 'Full-size cricket ground with practice nets, turf wicket, and pavilion',
    icon: <FaFootballBall />,
    image: '/collegeimage/cricket-ground.jpg',
    fullDesc: 'Our state-of-the-art cricket ground spans over 3 acres with a professional turf wicket, practice nets, floodlights for night matches, and a modern pavilion with dressing rooms. Regular inter-college tournaments are hosted here.',
    timings: '6:00 AM - 8:00 PM',
    capacity: '2000+ spectators',
    facilities: 'Practice nets, Turf wicket, Pavilion, Floodlights',
    achievements: 'Hosted 5 state-level tournaments',
    location: 'North Campus',
    established: '2010'
  },
  {
    id: '02',
    title: 'Basketball Court',
    desc: '2 synthetic courts with floodlights for evening play',
    icon: <FaBasketballBall />,
    image: '/collegeimage/basketball-court.jpg',
    fullDesc: 'Two international standard synthetic basketball courts with professional flooring, floodlights for evening matches, and seating for spectators. Regular coaching sessions and tournaments are organized.',
    timings: '6:00 AM - 9:00 PM',
    capacity: '500+ spectators',
    facilities: 'Synthetic courts, Floodlights, Scoreboards',
    achievements: 'State champions 2024',
    location: 'East Campus',
    established: '2015'
  },
  {
    id: '03',
    title: 'Indoor Badminton',
    desc: '4 professional badminton courts with wooden flooring',
    icon: <FaTableTennis />,
    image: '/collegeimage/badminton-court.jpg',
    fullDesc: 'Air-conditioned indoor facility with 4 professional badminton courts featuring international standard wooden flooring, proper lighting, and spectator seating. Professional coaches available for training.',
    timings: '7:00 AM - 10:00 PM',
    capacity: '200+ spectators',
    facilities: 'Wooden flooring, AC, Professional nets',
    achievements: 'National level training center',
    location: 'Indoor Sports Complex',
    established: '2018'
  },
  {
    id: '04',
    title: 'Gymnasium',
    desc: 'Fully equipped gym with cardio, strength training, and personal trainers',
    icon: <FaDumbbell />,
    image: '/collegeimage/gymnasium.jpg',
    fullDesc: 'Modern gymnasium spanning 5000 sq ft with latest cardio equipment, free weights, strength training machines, and dedicated yoga area. Certified personal trainers available for guidance.',
    timings: '5:00 AM - 10:00 PM',
    capacity: '100+ at a time',
    facilities: 'Cardio zone, Strength zone, Yoga area',
    achievements: 'Best Campus Gym Award 2024',
    location: 'Wellness Center',
    established: '2020'
  },
  {
    id: '05',
    title: 'Swimming Pool',
    desc: 'Olympic-size swimming pool with qualified lifeguards',
    icon: <FaSwimmer />,
    image: '/collegeimage/swimming-pool.jpg',
    fullDesc: 'Olympic-size (50m) swimming pool with 8 lanes, modern filtration system, and temperature control. Qualified lifeguards and swimming coaches available for training and safety.',
    timings: '6:00 AM - 8:00 PM',
    capacity: '150+ swimmers',
    facilities: '50m pool, Lifeguards, Changing rooms',
    achievements: 'Hosted state swimming championships',
    location: 'West Campus',
    established: '2012'
  },
  {
    id: '06',
    title: 'Athletics Track',
    desc: '400m synthetic athletics track with field event facilities',
    icon: <FaRunning />,
    image: '/collegeimage/athletics-track.jpg',
    fullDesc: 'International standard 400m synthetic athletics track with 8 lanes. Facilities for long jump, high jump, shot put, javelin, and other field events. Regular athletic meets organized.',
    timings: '5:00 AM - 9:00 PM',
    capacity: '3000+ spectators',
    facilities: '400m track, Field events, Grandstand',
    achievements: 'Record holder for 100m (10.8s)',
    location: 'South Campus',
    established: '2011'
  }
];

const Sports = () => {
  const [selectedSport, setSelectedSport] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  const openModal = (sport) => {
    setSelectedSport(sport);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedSport(null);
    document.body.style.overflow = 'auto';
  };

  // Handle escape key
  React.useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isModalOpen) {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isModalOpen]);

  return (
    <section className="sports-section-full">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Sports Facilities
      </motion.h2>

      <motion.p
        className="sports-desc-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        ATC Institute believes in holistic development. Our sports complex spans over 10 acres with world-class facilities for indoor and outdoor sports.
      </motion.p>

      <div className="sports-grid-full">
        {sportsData.map((item, index) => (
          <motion.div
            className="sports-card-full"
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            onMouseEnter={() => setHoveredCard(item.id)}
            onMouseLeave={() => setHoveredCard(null)}
            onClick={() => openModal(item)}
          >
            <div className="sports-image-full">
              <img src={item.image} alt={item.title} />
              
              {/* Full Screen Hover Details */}
              <div className={`sports-full-overlay ${hoveredCard === item.id ? 'active' : ''}`}>
                <div className="sports-full-content">
                  <div className="sports-full-icon">
                    {item.icon}
                  </div>
                  <div className="sports-full-details">
                    <span className="sports-badge-full">{item.id}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                    <div className="sports-full-stats">
                      <div className="stat">
                        <FaClock />
                        <span>{item.timings.split(' - ')[0]}</span>
                      </div>
                      <div className="stat">
                        <FaUsers />
                        <span>{item.capacity}</span>
                      </div>
                      <div className="stat">
                        <FaMapMarkerAlt />
                        <span>{item.location}</span>
                      </div>
                    </div>
                    <button className="explore-full-btn">
                      <FaInfoCircle /> Explore More
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Bottom Info Bar */}
              <div className="sports-bottom-info">
                <span className="sports-title">{item.title}</span>
                <span className="sports-location">{item.location}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal for Sports Details */}
      <AnimatePresence>
        {isModalOpen && selectedSport && (
          <motion.div 
            className="sports-modal-overlay-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div 
              className="sports-modal-container-full"
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="sports-modal-close-full" onClick={closeModal}>
                <FaTimes />
              </button>
              
              <div className="sports-modal-content-full">
                <div className="sports-modal-image-full">
                  <img src={selectedSport.image} alt={selectedSport.title} />
                  <div className="sports-modal-badge-full">{selectedSport.id}</div>
                </div>
                
                <div className="sports-modal-info-full">
                  <div className="sports-modal-header-full">
                    <span className="sports-modal-icon-full">{selectedSport.icon}</span>
                    <h2>{selectedSport.title}</h2>
                  </div>
                  
                  <p className="sports-modal-description-full">{selectedSport.fullDesc}</p>
                  
                  <div className="sports-details-grid-full">
                    <div className="sports-detail-item-full">
                      <FaClock className="detail-icon-full" />
                      <div>
                        <strong>Timings</strong>
                        <span>{selectedSport.timings}</span>
                      </div>
                    </div>
                    <div className="sports-detail-item-full">
                      <FaUsers className="detail-icon-full" />
                      <div>
                        <strong>Capacity</strong>
                        <span>{selectedSport.capacity}</span>
                      </div>
                    </div>
                    <div className="sports-detail-item-full">
                      <FaAward className="detail-icon-full" />
                      <div>
                        <strong>Achievements</strong>
                        <span>{selectedSport.achievements}</span>
                      </div>
                    </div>
                    <div className="sports-detail-item-full">
                      <FaMapMarkerAlt className="detail-icon-full" />
                      <div>
                        <strong>Location</strong>
                        <span>{selectedSport.location}</span>
                      </div>
                    </div>
                    <div className="sports-detail-item-full">
                      <FaCalendarAlt className="detail-icon-full" />
                      <div>
                        <strong>Established</strong>
                        <span>{selectedSport.established}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="sports-facilities-full">
                    <h4>Facilities Included:</h4>
                    <p>{selectedSport.facilities}</p>
                  </div>
                  
                  <div className="sports-modal-actions-full">
                    <button className="sports-modal-btn-full primary" onClick={closeModal}>
                      Close Gallery
                    </button>
                    <button className="sports-modal-btn-full secondary">
                      Schedule Campus Visit
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Sports;