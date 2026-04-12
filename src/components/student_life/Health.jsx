import React from 'react';
import { FaHospital, FaUserMd, FaAmbulance, FaBrain, FaFirstAid, FaHeartbeat } from 'react-icons/fa';
import { motion } from 'framer-motion';
import './Health.css';

const healthData = [
  {
    id: '01',
    title: '24/7 Medical Center',
    desc: 'Equipped with examination rooms, pharmacy, and emergency beds',
    icon: <FaHospital />
  },
  {
    id: '02',
    title: 'Qualified Medical Staff',
    desc: 'Full-time doctor, 2 nurses, and visiting specialists',
    icon: <FaUserMd />
  },
  {
    id: '03',
    title: 'Ambulance Service',
    desc: 'Dedicated ambulance with tie-ups at nearby multi-specialty hospitals',
    icon: <FaAmbulance />
  },
  {
    id: '04',
    title: 'Counseling Center',
    desc: 'Professional counselors for mental health, stress, and career guidance',
    icon: <FaBrain />
  },
  {
    id: '05',
    title: 'First Aid',
    desc: 'First aid kits and trained responders in all buildings and hostels',
    icon: <FaFirstAid />
  },
  {
    id: '06',
    title: 'Annual Health Check-ups',
    desc: 'Comprehensive health screening for all students and staff annually',
    icon: <FaHeartbeat />
  }
];

const Health = () => {
  return (
    <section className="health-section-new">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Health Facilities
      </motion.h2>

      <motion.p
        className="health-desc-new"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Student health is our priority. Our on-campus medical center provides comprehensive healthcare services throughout the year.
      </motion.p>

      <div className="health-grid-new">
        {healthData.map((item, index) => (
          <motion.div
            className="health-card-new"
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="health-badge">{item.id}</div>

            <div className="health-content">
              <div className="health-header">
                <span className="health-icon">{item.icon}</span>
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

export default Health;