import React, { useState } from 'react';
import { 
  FaWheelchair, FaRestroom, FaBraille, FaChair, 
  FaParking, FaLaptop, FaFileAlt, FaAccusoft,
  FaInfoCircle, FaClock, FaMapMarkerAlt, FaPhone,
  FaUniversalAccess, FaSignLanguage, FaAssistiveListeningSystems
} from 'react-icons/fa';
import { motion } from 'framer-motion';
import './Accessibility.css';

const accessData = [
  {
    id: '01',
    title: 'Wheelchair Ramps',
    desc: 'All buildings equipped with ramps at entrances and between floors',
    icon: <FaWheelchair />,
    image: '/collegeimage/wheelchair-ramp.jpg',
    fullDesc: 'Every building on campus features wheelchair-accessible ramps at all entrances and between floors, ensuring seamless mobility for students with physical disabilities.',
    location: 'All Buildings',
    availability: '24/7'
  },
  {
    id: '02',
    title: 'Accessible Washrooms',
    desc: 'Specially designed washrooms on every floor of all buildings',
    icon: <FaRestroom />,
    image: '/collegeimage/accessible-washroom.jpg',
    fullDesc: 'Specially designed washrooms with grab bars, wider doors, and lower sinks available on every floor of all academic and administrative buildings.',
    location: 'Every Floor',
    availability: '24/7'
  },
  {
    id: '03',
    title: 'Elevator Access',
    desc: 'Elevators in all multi-story buildings with Braille buttons',
    icon: <FaAccusoft />,
    image: '/collegeimage/elevator-access.jpg',
    fullDesc: 'Modern elevators installed in all multi-story buildings featuring Braille buttons, voice announcements, and ample space for wheelchair users.',
    location: 'Multi-story Buildings',
    availability: '24/7'
  },
  {
    id: '04',
    title: 'Braille Signage',
    desc: 'Braille and tactile signage across campus for visually impaired',
    icon: <FaBraille />,
    image: '/collegeimage/braille-signage.jpg',
    fullDesc: 'Braille and tactile signage installed throughout campus including room numbers, directional signs, and safety instructions for visually impaired students.',
    location: 'Entire Campus',
    availability: '24/7'
  },
  {
    id: '05',
    title: 'Special Seating',
    desc: 'Reserved seating in classrooms with adjustable desks',
    icon: <FaChair />,
    image: '/collegeimage/special-seating.jpg',
    fullDesc: 'Reserved seating areas in all classrooms with adjustable height desks and ample legroom for students with mobility challenges.',
    location: 'All Classrooms',
    availability: 'During Class Hours'
  },
  {
    id: '06',
    title: 'Dedicated Parking',
    desc: 'Reserved parking spaces near building entrances',
    icon: <FaParking />,
    image: '/collegeimage/accessible-parking.jpg',
    fullDesc: 'Reserved parking spaces closest to building entrances for differently-abled students and staff with valid disability permits.',
    location: 'Near All Entrances',
    availability: '24/7'
  },
  {
    id: '07',
    title: 'Assistive Technology Lab',
    desc: 'Screen readers, magnifiers, and assistive devices available',
    icon: <FaLaptop />,
    image: '/collegeimage/assistive-lab.jpg',
    fullDesc: 'Dedicated lab with screen readers, CCTV magnifiers, JAWS software, and other assistive technologies for visually and hearing-impaired students.',
    location: 'Library, Ground Floor',
    availability: '9 AM - 8 PM'
  },
  {
    id: '08',
    title: 'Scribe & Extra Time',
    desc: 'Exam accommodations as per UGC guidelines for PwD students',
    icon: <FaFileAlt />,
    image: '/collegeimage/exam-accommodation.jpg',
    fullDesc: 'Exam accommodations including scribe facility, extra time, and separate examination rooms as per UGC guidelines for students with disabilities.',
    location: 'Examination Cell',
    availability: 'During Exams'
  }
];

const Accessibility = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <section className="access-section-full">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Differently Abled Facilities
      </motion.h2>

      <motion.p
        className="access-desc-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        ATC Institute is committed to providing an inclusive and accessible environment for students with disabilities.
      </motion.p>

      <div className="access-grid-full">
        {accessData.map((item, index) => (
          <motion.div
            className="access-card-full"
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            onMouseEnter={() => setHoveredCard(item.id)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div className="access-image-full">
              <img src={item.image} alt={item.title} />
              
              {/* Full Screen Hover Details */}
              <div className={`access-full-overlay ${hoveredCard === item.id ? 'active' : ''}`}>
                <div className="access-full-content">
                  <div className="access-full-icon">
                    {item.icon}
                  </div>
                  <div className="access-full-details">
                    <span className="access-badge-full">{item.id}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                    <div className="access-full-stats">
                      <div className="stat">
                        <FaMapMarkerAlt />
                        <span>{item.location}</span>
                      </div>
                      <div className="stat">
                        <FaClock />
                        <span>{item.availability}</span>
                      </div>
                    </div>
                    <button className="explore-access-btn">
                      <FaInfoCircle /> View Details
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Bottom Info Bar */}
              <div className="access-bottom-info">
                <span className="access-title">{item.title}</span>
                <span className="access-location">{item.location}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Accessibility;