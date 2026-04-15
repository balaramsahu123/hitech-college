import React, { useState, useEffect } from 'react';
import './Footer.css';
import { 
  FaBookOpen, FaUniversity, FaBriefcase, FaAward, FaBell, 
  FaCalendarAlt, FaHome, FaBook, FaDumbbell, FaFlask, 
  FaHeart, FaQuoteLeft, FaGraduationCap, FaArrowRight, 
  FaFacebook, FaInstagram, FaMapMarkerAlt, FaClock, 
  FaBuilding, FaChalkboardTeacher, FaUsers, FaLaptopCode,
  FaGoogle, FaCamera, FaChevronRight, FaAd
} from "react-icons/fa";

const Footer = () => {
  const [activeSections, setActiveSections] = useState({});
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile screen
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Toggle section on mobile
  const toggleSection = (section) => {
    if (isMobile) {
      setActiveSections(prev => ({
        ...prev,
        [section]: !prev[section]
      }));
    }
  };

  return (
          <footer className="main-footer">
            <div className="footer-container">
              <div className="footer-col">
                <div className="footer-logo">
                  <img src="/logo.png" alt="Hi-Tech Institute Logo" />
                  <h3>Hi-Tech Institute of Information Technology</h3>
                </div>
                <p>Empowering future-ready professionals through innovation and ethical values.</p>
                <div className="social-links">
                  <a href="https://facebook.com/hitechjeypore" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
                  <a href="https://instagram.com/hitechjeypore" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
                </div>
              </div>
    
              <div className="footer-col">
                <h4><FaClock /> Working Hours</h4>
                <ul className="working-hours">
                  <li>Monday - Friday: 9:00 AM – 5:00 PM</li>
                  <li>Saturday: 9:00 AM – 2:00 PM</li>
                  <li>Sunday: Closed</li>
                  <li>Library: Mon-Sat 8:00 AM – 8:00 PM</li>
                </ul>
              </div>
    
              <div className="footer-col">
                <h4><FaMapMarkerAlt /> Address</h4>
                <address>
                  Hi-Tech Institute of Information Technology<br />
                  Near Bus Stand, Jeypore Road,<br />
                  Jeypore, Koraput - 764001, Odisha, India<br />
                  Phone: +91-12345-67890<br />
                  Email: info@hitechjeypore.edu.in
                </address>
              </div>
    
              <div className="footer-col">
                <h4><FaBuilding /> Visit Our Campus</h4>
                <div className="campus-360">
                  <img src="/collegeimage/360-campus.jpg" alt="360° Campus View" />
                  <p>360° Virtual Tour</p>
                  <a href="https://maps.google.com/?q=Hi-Tech+Institute+Jeypore" target="_blank" rel="noopener noreferrer" className="map-link">
                    <FaGoogle /> View on Google Maps
                  </a>
                </div>
              </div>
            </div>
            <div className="footer-bottom">
              <p>&copy; 2026 PixiZip Solution pvt limited || All rights reserved.</p>
            </div>
          </footer>
  );
};

export default Footer;