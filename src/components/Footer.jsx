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
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* College Info Section - Always visible */}
          <div className="footer-section">
            <h3 className="footer-title">
              Hi-tech Institute 
              <span> Of Information Technology</span>
            </h3>
            <p className="footer-description">
              Committed to providing quality education and fostering innovation since 1990. 
              Building future leaders through academic excellence.
            </p>
          </div>

          {/* Quick Links Section with Dropdown */}
          <div className={`footer-section ${activeSections.quickLinks ? 'active' : ''}`}>
            <h4 
              className="footer-heading" 
              onClick={() => toggleSection('quickLinks')}
            >
              Quick Links
              <span className="dropdown-icon">▼</span>
            </h4>
            <ul className="footer-links">
              <li><a href="/about">About Us</a></li>
              <li><a href="/academic">Academic</a></li>
              <li><a href="/admissions">Admissions</a></li>
              <li><a href="/faculty">Faculty & Staff</a></li>
              <li><a href="/student-life">Student Life</a></li>
              <li><a href="/placement">Placement</a></li>
            </ul>
          </div>

          {/* Resources Section with Dropdown */}
          <div className={`footer-section ${activeSections.resources ? 'active' : ''}`}>
            <h4 
              className="footer-heading" 
              onClick={() => toggleSection('resources')}
            >
              Resources
              <span className="dropdown-icon">▼</span>
            </h4>
            <ul className="footer-links">
              <li><a href="/examination">Examination</a></li>
              <li><a href="/news">News & Events</a></li>
              <li><a href="/faqs">FAQs</a></li>
              <li><a href="/disclosure">Mandatory Disclosure</a></li>
              <li><a href="/grievance">Online Grievance</a></li>
              <li><a href="/feedback">Feedback</a></li>
            </ul>
          </div>

          {/* Contact Section with Dropdown */}
          <div className={`footer-section ${activeSections.contact ? 'active' : ''}`}>
            <h4 
              className="footer-heading" 
              onClick={() => toggleSection('contact')}
            >
              Contact Us
              <span className="dropdown-icon">▼</span>
            </h4>
            <ul className="footer-contact">
              <li>
                <span className="contact-icon">📍</span>
                <span>Hitech Nagar , Umeri jeypore , Koraput , 764001</span>
              </li>
              <li>
                <span className="contact-icon">📱</span>
                <span>9861039572 , 9438236857</span>
              </li>
              <li>
                <span className="contact-icon">✉️</span>
                <a href="mailto:info@hitechinstitute.edu">info@hitechinstitute.edu</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="footer-bottom">
          <p>
            © 2026 Pixizip Solution Pvt. limited  || All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;