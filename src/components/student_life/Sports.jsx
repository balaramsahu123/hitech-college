import React from 'react';
import { FaFootballBall, FaBasketballBall, FaSwimmer, FaRunning, FaTableTennis, FaDumbbell } from 'react-icons/fa';
import { motion } from 'framer-motion';
import './Sports.css';

const sportsData = [
  {
    id: '01',
    title: 'Cricket Ground',
    desc: 'Full-size cricket ground with practice nets, turf wicket, and pavilion',
    icon: <FaFootballBall />
  },
  {
    id: '02',
    title: 'Basketball Court',
    desc: '2 synthetic courts with floodlights for evening play',
    icon: <FaBasketballBall />
  },
  {
    id: '03',
    title: 'Indoor Badminton',
    desc: '4 professional badminton courts with wooden flooring',
    icon: <FaTableTennis />
  },
  {
    id: '04',
    title: 'Gymnasium',
    desc: 'Fully equipped gym with cardio, strength training, and personal trainers',
    icon: <FaDumbbell />
  },
  {
    id: '05',
    title: 'Swimming Pool',
    desc: 'Olympic-size swimming pool with qualified lifeguards',
    icon: <FaSwimmer />
  },
  {
    id: '06',
    title: 'Athletics Track',
    desc: '400m synthetic athletics track with field event facilities',
    icon: <FaRunning />
  }
];

const Sports = () => {
  return (
    <section className="sports-section-new">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Sports Facilities
      </motion.h2>

      <motion.p
        className="sports-desc-new"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        ATC Institute believes in holistic development. Our sports complex spans over 10 acres with world-class facilities for indoor and outdoor sports.
      </motion.p>

      <div className="sports-grid-new">
        {sportsData.map((item, index) => (
          <motion.div
            className="sports-card-new"
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="sports-badge">{item.id}</div>

            <div className="sports-content">
              <div className="sports-header">
                <span className="sports-icon">{item.icon}</span>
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

export default Sports;

