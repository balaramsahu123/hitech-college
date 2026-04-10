import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [openSubDropdown, setOpenSubDropdown] = useState(null);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  // Close menu on window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768 && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen) {
      setOpenDropdown(null);
      setOpenSubDropdown(null);
    }
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
    setOpenSubDropdown(null);
  };

  // Handle dropdown toggle for mobile (click)
  const toggleDropdown = (dropdownName, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (window.innerWidth <= 768) {
      setOpenDropdown(openDropdown === dropdownName ? null : dropdownName);
      setOpenSubDropdown(null);
    }
  };

  // Handle subdropdown toggle for mobile (click)
  const toggleSubDropdown = (subDropdownName, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setOpenSubDropdown(openSubDropdown === subDropdownName ? null : subDropdownName);
  };

  // Handle dropdown for desktop (hover)
  const handleDropdownEnter = (dropdownName) => {
    if (window.innerWidth > 768) {
      setOpenDropdown(dropdownName);
    }
  };

  const handleDropdownLeave = () => {
    if (window.innerWidth > 768) {
      setOpenDropdown(null);
      setOpenSubDropdown(null);
    }
  };

  const handleSubDropdownEnter = (subName) => {
    if (window.innerWidth > 768) {
      setOpenSubDropdown(subName);
    }
  };

  const handleSubDropdownLeave = () => {
    if (window.innerWidth > 768) {
      setOpenSubDropdown(null);
    }
  };

  return (
    <header className="header">
      {/* News Bar - Top */}
      <div className="news-bar">
        <div className="container">
          <span className="news-label">📢 News:</span>
          <div className="news-ticker">
            <marquee behavior="scroll" direction="left" scrollamount="5">
              🎓 students secured top ranks in university examinations | 
              🏆 Annual Sports Meet — April 20-22, 2026 | 
              📚 Semester End Exam Schedule Released — Check Examination Page | 
              🔥 Admissions Open for 2026-27
            </marquee>
          </div>
        </div>
      </div>

      {/* Header Class - Logo and Contact Info in one row */}
      <div className="header-class">
        <div className="container header-class-container">
          <div className="logo-area">
            <a href="/" className="logo-link">
              <h1>ATC Institute of Technology</h1>
              <p className="tagline">Excellence in Education</p>
            </a>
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
            <button 
              className={`hamburger ${isMenuOpen ? 'active' : ''}`} 
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>

            {/* Navigation Menu */}
            <nav className={`navbar ${isMenuOpen ? 'active' : ''}`}>
              <div className="mobile-menu-header">
                <div className="mobile-logo">
                  <h3>ATC Institute</h3>
                  <p>Excellence in Education</p>
                </div>
                <button className="mobile-close-btn" onClick={closeMenu}>
                  ✕
                </button>
              </div>
              <ul className="nav-menu">
                <li><a href="/" onClick={closeMenu}>Home</a></li>
                <li><a href="/about" onClick={closeMenu}>About Us</a></li>
                
                {/* Academic Dropdown */}
                <li 
                  className={`dropdown ${openDropdown === 'academic' ? 'active' : ''}`}
                  onMouseEnter={() => handleDropdownEnter('academic')}
                  onMouseLeave={handleDropdownLeave}
                >
                  <a 
                    href="#" 
                    onClick={(e) => toggleDropdown('academic', e)}
                  >
                    Academic <span className="dropdown-arrow">▼</span>
                  </a>
                  <ul className="dropdown-menu">
                    <li><a href="/btech" onClick={closeMenu}>B.Tech Programs</a></li>
                    <li><a href="/mtech" onClick={closeMenu}>M.Tech Programs</a></li>
                    <li><a href="/mba" onClick={closeMenu}>MBA Programs</a></li>
                    <li><a href="/mca" onClick={closeMenu}>MCA Programs</a></li>
                    <li><a href="/diploma" onClick={closeMenu}>Diploma Programs</a></li>
                    <li><a href="/phd" onClick={closeMenu}>Ph.D Programs</a></li>
                    
                    {/* Nested Sub-Dropdown */}
                    <li 
                      className={`sub-dropdown ${openSubDropdown === 'online' ? 'active' : ''}`}
                      onMouseEnter={() => handleSubDropdownEnter('online')}
                      onMouseLeave={handleSubDropdownLeave}
                    >
                      <a 
                        href="#" 
                        onClick={(e) => toggleSubDropdown('online', e)}
                      >
                        Online Courses <span className="sub-dropdown-arrow">▶</span>
                      </a>
                      <ul className="sub-dropdown-menu">
                        <li><a href="/data-science" onClick={closeMenu}>Data Science</a></li>
                        <li><a href="/web-dev" onClick={closeMenu}>Web Development</a></li>
                        <li><a href="/ai-ml" onClick={closeMenu}>AI & Machine Learning</a></li>
                        <li><a href="/cloud-computing" onClick={closeMenu}>Cloud Computing</a></li>
                        <li><a href="/cybersecurity" onClick={closeMenu}>Cybersecurity</a></li>
                        <li><a href="/digital-marketing" onClick={closeMenu}>Digital Marketing</a></li>
                      </ul>
                    </li>
                  </ul>
                </li>
                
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
      <div className={`menu-overlay ${isMenuOpen ? 'active' : ''}`} onClick={closeMenu}></div>
    </header>
  );
};

export default Header;