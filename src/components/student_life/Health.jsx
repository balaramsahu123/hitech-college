import React, { useState } from 'react';
import { 
  FaHospital, FaUserMd, FaAmbulance, FaBrain, 
  FaFirstAid, FaHeartbeat, FaTimes, FaInfoCircle,
  FaClock, FaMapMarkerAlt, FaPhone, FaStethoscope,
  FaSyringe, FaPills, FaWheelchair
} from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import './Health.css';

const healthData = [
  {
    id: '01',
    title: '24/7 Medical Center',
    desc: 'Equipped with examination rooms, pharmacy, and emergency beds',
    icon: <FaHospital />,
    image: '/collegeimage/medical-center.jpg',
    fullDesc: 'Our state-of-the-art medical center operates 24/7 with fully equipped examination rooms, a well-stocked pharmacy, emergency beds, and modern medical equipment to handle any health emergency.',
    timings: '24/7 - 365 days',
    location: 'Central Campus, Ground Floor',
    contact: '+91-12345-67890',
    facilities: 'Examination rooms, Pharmacy, Emergency beds, ECG machine, Oxygen cylinder',
    doctors: '2 Full-time doctors, 4 Nurses'
  },
  {
    id: '02',
    title: 'Qualified Medical Staff',
    desc: 'Full-time doctor, 2 nurses, and visiting specialists',
    icon: <FaUserMd />,
    image: '/collegeimage/medical-staff.jpg',
    fullDesc: 'Our medical team includes experienced full-time doctors, qualified nurses, and visiting specialists including gynecologists, dermatologists, and orthopedists for comprehensive healthcare.',
    timings: 'Doctor: 9 AM - 5 PM, Emergency: 24/7',
    location: 'Medical Center',
    contact: '+91-12345-67891',
    facilities: 'Full-time doctor, Nursing staff, Specialists visit',
    doctors: '2 Full-time doctors, 6 Nurses, 3 Visiting specialists'
  },
  {
    id: '03',
    title: 'Ambulance Service',
    desc: 'Dedicated ambulance with tie-ups at nearby multi-specialty hospitals',
    icon: <FaAmbulance />,
    image: '/collegeimage/ambulance.jpg',
    fullDesc: '24/7 ambulance service available for emergency transport. Tie-ups with top multi-specialty hospitals within 5 km radius for advanced treatment and specialized care.',
    timings: '24/7 Emergency',
    location: 'Near Main Gate',
    contact: '+91-12345-67892',
    facilities: 'Advanced life support ambulance, Oxygen, Stretcher, First aid kit',
    doctors: 'Trained paramedics available'
  },
  {
    id: '04',
    title: 'Counseling Center',
    desc: 'Professional counselors for mental health, stress, and career guidance',
    icon: <FaBrain />,
    image: '/collegeimage/counseling.jpg',
    fullDesc: 'Professional counselors available for mental health support, stress management, anxiety, depression, and career guidance. Confidential sessions ensured for student well-being.',
    timings: '9 AM - 6 PM (Mon-Sat)',
    location: '2nd Floor, Academic Block',
    contact: '+91-12345-67893',
    facilities: 'Private counseling rooms, Stress management programs, Career guidance',
    doctors: '2 Professional counselors, 1 Psychologist'
  },
  {
    id: '05',
    title: 'First Aid',
    desc: 'First aid kits and trained responders in all buildings and hostels',
    icon: <FaFirstAid />,
    image: '/collegeimage/first-aid.jpg',
    fullDesc: 'Well-stocked first aid kits available in every building, hostel wing, and sports complex. Trained first aid responders available during college hours for immediate assistance.',
    timings: '24/7 Availability',
    location: 'All Buildings & Hostels',
    contact: '+91-12345-67894',
    facilities: 'First aid kits, Trained responders, Emergency protocols',
    doctors: '50+ Trained first aid responders'
  },
  {
    id: '06',
    title: 'Annual Health Check-ups',
    desc: 'Comprehensive health screening for all students and staff annually',
    icon: <FaHeartbeat />,
    image: '/collegeimage/health-checkup.jpg',
    fullDesc: 'Annual comprehensive health check-up camp organized for all students and staff including blood tests, eye checkup, dental checkup, and general physician consultation.',
    timings: 'Once a year (November)',
    location: 'Medical Center',
    contact: '+91-12345-67895',
    facilities: 'Blood tests, Eye checkup, Dental checkup, General consultation',
    doctors: 'Multi-specialty doctors team'
  }
];

const Health = () => {
  const [selectedHealth, setSelectedHealth] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  const openModal = (health) => {
    setSelectedHealth(health);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedHealth(null);
    document.body.style.overflow = 'auto';
    document.body.classList.remove('modal-open');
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
    <section className="health-section-full">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Health Facilities
      </motion.h2>

      <motion.p
        className="health-desc-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Student health is our priority. Our on-campus medical center provides comprehensive healthcare services throughout the year.
      </motion.p>

      <div className="health-grid-full">
        {healthData.map((item, index) => (
          <motion.div
            className="health-card-full"
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            onMouseEnter={() => setHoveredCard(item.id)}
            onMouseLeave={() => setHoveredCard(null)}
            onClick={() => openModal(item)}
          >
            <div className="health-image-full">
              <img src={item.image} alt={item.title} />
              
              {/* Full Screen Hover Details */}
              <div className={`health-full-overlay ${hoveredCard === item.id ? 'active' : ''}`}>
                <div className="health-full-content">
                  <div className="health-full-icon">
                    {item.icon}
                  </div>
                  <div className="health-full-details">
                    <span className="health-badge-full">{item.id}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                    <div className="health-full-stats">
                      <div className="stat">
                        <FaClock />
                        <span>{item.timings.split(' - ')[0]}</span>
                      </div>
                      <div className="stat">
                        <FaMapMarkerAlt />
                        <span>{item.location.split(',')[0]}</span>
                      </div>
                    </div>
                    <button className="explore-health-btn">
                      <FaInfoCircle /> View Details
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Bottom Info Bar */}
              <div className="health-bottom-info">
                <span className="health-title">{item.title}</span>
                <span className="health-location">{item.location.split(',')[0]}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal for Health Details */}
      <AnimatePresence>
        {isModalOpen && selectedHealth && (
          <motion.div 
            className="health-modal-overlay-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div 
              className="health-modal-container-full"
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="health-modal-close-full" onClick={closeModal}>
                <FaTimes />
              </button>
              
              <div className="health-modal-content-full">
                <div className="health-modal-image-full">
                  <img src={selectedHealth.image} alt={selectedHealth.title} />
                </div>
                
                <div className="health-modal-info-full">
                  <div className="health-modal-header-full">
                    <span className="health-modal-icon-full">{selectedHealth.icon}</span>
                    <h2>{selectedHealth.title}</h2>
                  </div>
                  
                  <p className="health-modal-description-full">{selectedHealth.fullDesc}</p>
                  
                  <div className="health-details-grid-full">
                    <div className="health-detail-item-full">
                      <FaClock className="detail-icon-full" />
                      <div>
                        <strong>Timings</strong>
                        <span>{selectedHealth.timings}</span>
                      </div>
                    </div>
                    <div className="health-detail-item-full">
                      <FaMapMarkerAlt className="detail-icon-full" />
                      <div>
                        <strong>Location</strong>
                        <span>{selectedHealth.location}</span>
                      </div>
                    </div>
                    <div className="health-detail-item-full">
                      <FaPhone className="detail-icon-full" />
                      <div>
                        <strong>Contact</strong>
                        <span>{selectedHealth.contact}</span>
                      </div>
                    </div>
                    <div className="health-detail-item-full">
                      <FaUserMd className="detail-icon-full" />
                      <div>
                        <strong>Medical Team</strong>
                        <span>{selectedHealth.doctors}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="health-facilities-full">
                    <h4>Facilities Included:</h4>
                    <p>{selectedHealth.facilities}</p>
                  </div>
                  
                  <div className="health-modal-actions-full">
                    <button className="health-modal-btn-full primary" onClick={closeModal}>
                      Close
                    </button>
                    <button className="health-modal-btn-full secondary">
                      Emergency Contact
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

export default Health;