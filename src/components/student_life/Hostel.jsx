import React, { useState } from 'react';
import { 
  FaWifi, FaShieldAlt, FaUtensils, FaTv, FaUsers, 
  FaUserShield, FaBed, FaClipboardList, FaTimes,
  FaInfoCircle, FaClock, FaMapMarkerAlt, FaCalendarAlt,
  FaParking, FaWind, FaHotTub, FaDumbbell
} from 'react-icons/fa';
import { motion } from 'framer-motion';
import './Hostel.css';

const features = [
  {
    id: '01',
    title: 'Boys Hostel — Block A & B',
    desc: '400 rooms (single/double/triple sharing), AC & Non-AC options',
    icon: <FaBed />,
    image: '/collegeimage/boys-hostel.jpg',
    fullDesc: 'Spacious and well-ventilated rooms with modern furniture, attached bathrooms, and 24/7 water supply. Each floor has a common room with TV and study area.',
    timings: '24/7 Access',
    capacity: '400 Rooms',
    facilities: 'AC/Non-AC options, Attached bathroom, Study table, Cupboard',
    location: 'North Campus',
    price: '₹60,000 - ₹90,000 per year'
  },
  {
    id: '02',
    title: 'Girls Hostel — Block C',
    desc: '200 rooms with enhanced security, biometric access, and CCTV',
    icon: <FaUserShield />,
    image: '/collegeimage/girls-hostel.jpg',
    fullDesc: 'Safe and secure environment with biometric access, CCTV surveillance, and female wardens. Modern rooms with all necessary amenities for comfortable living.',
    timings: '24/7 Access',
    capacity: '200 Rooms',
    facilities: 'Biometric access, CCTV, Female wardens, Gym room',
    location: 'East Campus',
    price: '₹65,000 - ₹95,000 per year'
  },
  {
    id: '03',
    title: '24/7 Security',
    desc: 'Round-the-clock security with CCTV surveillance and guard patrol',
    icon: <FaShieldAlt />,
    image: '/collegeimage/security.jpg',
    fullDesc: 'Professional security team working 24/7 with CCTV cameras at all entry/exit points, common areas, and corridors. Visitor management system for complete safety.',
    timings: '24/7',
    capacity: '100+ Cameras',
    facilities: 'CCTV surveillance, Security guards, Visitor management',
    location: 'All Hostels',
    price: 'Included in hostel fees'
  },
  {
    id: '04',
    title: 'Wi-Fi Connectivity',
    desc: 'High-speed internet in all rooms and common areas',
    icon: <FaWifi />,
    image: '/collegeimage/wifi.jpg',
    fullDesc: 'High-speed fiber optic internet connection available 24/7 in all rooms, common areas, and study halls. Separate network for academic and entertainment purposes.',
    timings: '24/7',
    capacity: '100 Mbps',
    facilities: 'Fiber optic, WiFi hotspots, LAN ports',
    location: 'Entire Campus',
    price: 'Included in hostel fees'
  },
  {
    id: '05',
    title: 'Mess Facility',
    desc: 'Hygienic vegetarian and non-vegetarian meals, 4 times a day',
    icon: <FaUtensils />,
    image: '/collegeimage/mess.jpg',
    fullDesc: 'Spacious mess hall serving hygienic and nutritious meals. Menu includes breakfast, lunch, evening snacks, and dinner. Special meals on festivals and weekends.',
    timings: '7:00-9:00 AM, 12:30-2:30 PM, 4:30-5:30 PM, 7:30-9:30 PM',
    capacity: '500+ Students',
    facilities: 'Vegetarian/Non-veg options, Clean kitchen, RO water',
    location: 'Central Block',
    price: '₹30,000 per year (approx)'
  },
  {
    id: '06',
    title: 'Common Room',
    desc: 'TV lounge, indoor games, reading room, and study halls',
    icon: <FaTv />,
    image: '/collegeimage/common-room.jpg',
    fullDesc: 'Well-furnished common rooms with LED TV, indoor games like carrom, chess, table tennis, and a separate reading room with daily newspapers and magazines.',
    timings: '6:00 AM - 11:00 PM',
    capacity: '100+ Students',
    facilities: 'TV, Indoor games, Reading room, Study hall',
    location: 'Each Block',
    price: 'Free for hostelers'
  },
  {
    id: '07',
    title: 'Laundry Service',
    desc: 'In-house laundry with washing machines and ironing facility',
    icon: <FaUsers />,
    image: '/collegeimage/laundry.jpg',
    fullDesc: 'Automated laundry facility with washing machines, dryers, and ironing stations. Affordable rates and quick service for all hostel residents.',
    timings: '8:00 AM - 8:00 PM',
    capacity: '20 Machines',
    facilities: 'Washing machines, Dryers, Ironing',
    location: 'Ground Floor',
    price: 'Pay per use'
  },
  {
    id: '08',
    title: 'Visitor Management',
    desc: 'Digital visitor management with prior appointment system',
    icon: <FaClipboardList />,
    image: '/collegeimage/visitor.jpg',
    fullDesc: 'Digital system for managing visitor entries. Prior appointment required for visitors. Family members allowed on weekends with proper identification.',
    timings: '9:00 AM - 6:00 PM',
    capacity: '50 Visitors/day',
    facilities: 'Digital entry, Appointment system, ID verification',
    location: 'Main Gate',
    price: 'Free'
  }
];

const Hostel = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <section className="hostel-section-full">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Hostel Facilities
      </motion.h2>

      <motion.p
        className="hostel-desc-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Our hostels provide a comfortable home away from home. Separate hostels for boys and girls with modern amenities and 24/7 security.
      </motion.p>

      <div className="hostel-grid-full">
        {features.map((item, index) => (
          <motion.div
            className="hostel-card-full"
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            onMouseEnter={() => setHoveredCard(item.id)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div className="hostel-image-full">
              <img src={item.image} alt={item.title} />
              
              {/* Full Screen Hover Details */}
              <div className={`hostel-full-overlay ${hoveredCard === item.id ? 'active' : ''}`}>
                <div className="hostel-full-content">
                  <div className="hostel-full-icon">
                    {item.icon}
                  </div>
                  <div className="hostel-full-details">
                    <span className="hostel-badge-full">{item.id}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                    <div className="hostel-full-stats">
                      <div className="stat">
                        <FaClock />
                        <span>{item.timings.split(' - ')[0]}</span>
                      </div>
                      <div className="stat">
                        <FaMapMarkerAlt />
                        <span>{item.location}</span>
                      </div>
                    </div>
                    <button className="explore-hostel-btn">
                      <FaInfoCircle /> View Details
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Bottom Info Bar */}
              <div className="hostel-bottom-info">
                <span className="hostel-title">{item.title}</span>
                <span className="hostel-location">{item.location}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Hostel;