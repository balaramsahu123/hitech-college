import React from 'react';
import { FaWheelchair, FaRestroom, FaBraille, FaChair, FaParking, FaLaptop, FaFileAlt, FaAccusoft } from 'react-icons/fa';
import { motion } from 'framer-motion';
import './Accessibility.css';

const accessData = [
  {
    id: '01',
    title: 'Wheelchair Ramps',
    desc: 'All buildings equipped with ramps at entrances and between floors',
    icon: <FaWheelchair />
  },
  {
    id: '02',
    title: 'Accessible Washrooms',
    desc: 'Specially designed washrooms on every floor of all buildings',
    icon: <FaRestroom />
  },
  {
    id: '03',
    title: 'Elevator Access',
    desc: 'Elevators in all multi-story buildings with Braille buttons',
    icon: <FaAccusoft />
  },
  {
    id: '04',
    title: 'Braille Signage',
    desc: 'Braille and tactile signage across campus for visually impaired',
    icon: <FaBraille />
  },
  {
    id: '05',
    title: 'Special Seating',
    desc: 'Reserved seating in classrooms with adjustable desks',
    icon: <FaChair />
  },
  {
    id: '06',
    title: 'Dedicated Parking',
    desc: 'Reserved parking spaces near building entrances',
    icon: <FaParking />
  },
  {
    id: '07',
    title: 'Assistive Technology Lab',
    desc: 'Screen readers, magnifiers, and assistive devices available',
    icon: <FaLaptop />
  },
  {
    id: '08',
    title: 'Scribe & Extra Time',
    desc: 'Exam accommodations as per UGC guidelines for PwD students',
    icon: <FaFileAlt />
  }
];

const Accessibility = () => {
  return (
    <section className="access-section-new">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Differently Abled Facilities
      </motion.h2>

      <motion.p
        className="access-desc-new"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        ATC Institute is committed to providing an inclusive and accessible environment for students with disabilities.
      </motion.p>

      <div className="access-grid-new">
        {accessData.map((item, index) => (
          <motion.div
            className="access-card-new"
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="access-badge">{item.id}</div>

            <div className="access-content">
              <div className="access-header">
                <span className="access-icon">{item.icon}</span>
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

export default Accessibility;