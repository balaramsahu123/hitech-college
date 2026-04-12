import React from 'react';
import { FaWifi, FaShieldAlt, FaUtensils, FaTv, FaUsers, FaUserShield, FaBed, FaClipboardList } from 'react-icons/fa';
import { motion } from 'framer-motion';
import './Hostel.css';

const features = [
  {
    id: '01',
    title: 'Boys Hostel — Block A & B',
    desc: '400 rooms (single/double/triple sharing), AC & Non-AC options',
    icon: <FaBed />
  },
  {
    id: '02',
    title: 'Girls Hostel — Block C',
    desc: '200 rooms with enhanced security, biometric access, and CCTV',
    icon: <FaUserShield />
  },
  {
    id: '03',
    title: '24/7 Security',
    desc: 'Round-the-clock security with CCTV surveillance and guard patrol',
    icon: <FaShieldAlt />
  },
  {
    id: '04',
    title: 'Wi-Fi Connectivity',
    desc: 'High-speed internet in all rooms and common areas',
    icon: <FaWifi />
  },
  {
    id: '05',
    title: 'Mess Facility',
    desc: 'Hygienic vegetarian and non-vegetarian meals, 4 times a day',
    icon: <FaUtensils />
  },
  {
    id: '06',
    title: 'Common Room',
    desc: 'TV lounge, indoor games, reading room, and study halls',
    icon: <FaTv />
  },
  {
    id: '07',
    title: 'Laundry Service',
    desc: 'In-house laundry with washing machines and ironing facility',
    icon: <FaUsers />
  },
  {
    id: '08',
    title: 'Visitor Management',
    desc: 'Digital visitor management with prior appointment system',
    icon: <FaClipboardList />
  }
];

const Hostel = () => {
  return (
    <section className="hostel-sec">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Hostel Details
      </motion.h2>

      <motion.p
        className="hostel-desc"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Our hostels provide a comfortable home away from home. Separate hostels for boys and girls with modern amenities and 24/7 security.
      </motion.p>

      <div className="hostel-grid-new">
        {features.map((item, index) => (
          <motion.div
            className="hostel-card-new"
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="hostel-left">
              <span className="hostel-badge">{item.id}</span>
            </div>

            <div className="hostel-content">
              <div className="hostel-header">
                <span className="hostel-icon">{item.icon}</span>
                <h3>{item.title}</h3>
              </div>
              <p>{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Hostel;