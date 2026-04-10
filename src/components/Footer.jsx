import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* College Info Section */}
          <div className="footer-section">
            <h3 className="footer-title">
              ATC Institute
              <span>of Technology</span>
            </h3>
            <p className="footer-description">
              Committed to providing quality education and fostering innovation since 1990. 
              Building future leaders through academic excellence.
            </p>
          </div>

          {/* Quick Links Section */}
          <div className="footer-section">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="/about">About Us</a></li>
              <li><a href="/academic">Academic</a></li>
              <li><a href="/admissions">Admissions</a></li>
              <li><a href="/faculty">Faculty & Staff</a></li>
              <li><a href="/student-life">Student Life</a></li>
              <li><a href="/placement">Placement</a></li>
            </ul>
          </div>

          {/* Resources Section */}
          <div className="footer-section">
            <h4 className="footer-heading">Resources</h4>
            <ul className="footer-links">
              <li><a href="/examination">Examination</a></li>
              <li><a href="/news">News & Events</a></li>
              <li><a href="/faqs">FAQs</a></li>
              <li><a href="/disclosure">Mandatory Disclosure</a></li>
              <li><a href="/grievance">Online Grievance</a></li>
              <li><a href="/feedback">Feedback</a></li>
            </ul>
          </div>

          {/* Contact Section */}
          <div className="footer-section">
            <h4 className="footer-heading">Contact Us</h4>
            <ul className="footer-contact">
              <li>
                <span className="contact-icon">📍</span>
                <span>123 Education Avenue, Knowledge City, State - 400001</span>
              </li>
              <li>
                <span className="contact-icon">📱</span>
                <span>+91 1234 567 890</span>
              </li>
              <li>
                <span className="contact-icon">✉️</span>
                <a href="mailto:info@atcinstitute.edu">info@atcinstitute.edu</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="footer-bottom">
          <p>© 2026 ATC Institute of Technology. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;