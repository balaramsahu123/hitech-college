import React, { useState } from 'react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      {/* News Bar - Top */}
      <div className="news-bar">
        <div className="container">
          <span className="news-label">📢 News:</span>
          <div className="news-ticker">
            <marquee behavior="scroll" direction="left" scrollamount="3">
              students secured top ranks in university examinations | 
              Annual Sports Meet — April 20-22, 2026 | 
              Semester End Exam Schedule Released — Check Examination Page | 
              Admissions Open for 2026-27
            </marquee>
          </div>
        </div>
      </div>

      {/* Header Class - Logo and Contact Info in one row */}
      <div className="header-class">
        <div className="container header-class-container">
          <div className="logo-area">
            <h1>ATC Institute of Technology</h1>
            <p className="tagline">Excellence in Education</p>
          </div>
          <div className="top-bar">
            <div className="contact-info">
              <span>📞 +91 1234 567 890</span>
              <span>✉️ info@atcinstitute.edu</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header with Navigation */}
      <div className="main-header">
        <div className="container">
          <div className="header-wrapper">
            {/* Hamburger Menu Button (Mobile) */}
            <div 
              className={`hamburger ${isMenuOpen ? 'active' : ''}`} 
              onClick={toggleMenu}
            >
              <span></span>
              <span></span>
              <span></span>
            </div>

            {/* Navigation Menu */}
            <nav className={`navbar ${isMenuOpen ? 'active' : ''}`}>
              <ul className="nav-menu">
                <li><a href="/" onClick={closeMenu}>Home</a></li>
                <li><a href="/about" onClick={closeMenu}>About Us</a></li>
                <li><a href="/academic" onClick={closeMenu}>Academic</a></li>
                <li><a href="/approvals" onClick={closeMenu}>Approvals</a></li>
                <li><a href="/clubs" onClick={closeMenu}>Club & Committee</a></li>
                <li><a href="/faculty" onClick={closeMenu}>Faculty & Staff</a></li>
                <li><a href="/student-life" onClick={closeMenu}>Student Life</a></li>
                <li><a href="/examination" onClick={closeMenu}>Examination</a></li>
                <li><a href="/disclosure" onClick={closeMenu}>Mandatory Disclosure</a></li>
                <li><a href="/news" onClick={closeMenu}>News</a></li>
                <li><a href="/grievance" onClick={closeMenu}>Grievance</a></li>
                <li><a href="/placement" onClick={closeMenu}>Placement</a></li>
                <li><a href="/faqs" onClick={closeMenu}>FAQs</a></li>
                <li><a href="/contact" onClick={closeMenu}>Contact Us</a></li>
              </ul>
            </nav>
          </div>
        </div>
      </div>

      {/* Overlay for mobile menu */}
      {isMenuOpen && <div className="menu-overlay" onClick={closeMenu}></div>}
    </header>
  );
};

export default Header;