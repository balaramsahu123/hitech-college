import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAcademicOpen, setIsAcademicOpen] = useState(false);
  const [isAdmissionOpen, setIsAdmissionOpen] = useState(false);
  const [isClubCommitteeOpen, setIsClubCommitteeOpen] = useState(false);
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

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    // Close all dropdowns when closing main menu
    if (isMenuOpen) {
      setIsAcademicOpen(false);
      setIsAdmissionOpen(false);
      setIsClubCommitteeOpen(false);
    }
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsAcademicOpen(false);
    setIsAdmissionOpen(false);
    setIsClubCommitteeOpen(false);
  };

  // Handle academic dropdown toggle for both mobile and desktop
  const handleAcademicClick = (e) => {
    if (isMobile) {
      e.preventDefault();
      setIsAcademicOpen(!isAcademicOpen);
      if (isAcademicOpen) {
        setIsAdmissionOpen(false);
        setIsClubCommitteeOpen(false);
      }
    }
  };

  // Handle admission dropdown toggle for both mobile and desktop
  const handleAdmissionClick = (e) => {
    if (isMobile) {
      e.preventDefault();
      setIsAdmissionOpen(!isAdmissionOpen);
      if (isAdmissionOpen) {
        setIsClubCommitteeOpen(false);
      }
    }
  };

  // Handle Club & Committee dropdown toggle for both mobile and desktop
  const handleClubCommitteeClick = (e) => {
    if (isMobile) {
      e.preventDefault();
      setIsClubCommitteeOpen(!isClubCommitteeOpen);
      if (isClubCommitteeOpen) {
        setIsAcademicOpen(false);
        setIsAdmissionOpen(false);
      }
    }
  };

  // Handle mouse events for desktop only
  const handleAcademicMouseEnter = () => {
    if (!isMobile) {
      setIsAcademicOpen(true);
      setIsClubCommitteeOpen(false);
    }
  };

  const handleAcademicMouseLeave = () => {
    if (!isMobile) {
      setIsAcademicOpen(false);
      setIsAdmissionOpen(false);
    }
  };

  const handleAdmissionMouseEnter = () => {
    if (!isMobile) {
      setIsAdmissionOpen(true);
    }
  };

  const handleAdmissionMouseLeave = () => {
    if (!isMobile) {
      setIsAdmissionOpen(false);
    }
  };

  // Handle Club & Committee mouse events for desktop
  const handleClubCommitteeMouseEnter = () => {
    if (!isMobile) {
      setIsClubCommitteeOpen(true);
      setIsAcademicOpen(false);
    }
  };

  const handleClubCommitteeMouseLeave = () => {
    if (!isMobile) {
      setIsClubCommitteeOpen(false);
    }
  };

  return (
    <header className="header">
      {/* News Bar - Top */}
      <div className="news-bar">
        <div className="container">
          <span className="news-label">📢 News:</span>
          <div className="news-ticker">
            <marquee behavior="scroll" direction="left" scrollamount="7">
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
            <img src="/image/mainlogo.png" alt="" />
           <div>
             <h1>Hi-tech Institute Of Information Technology</h1>
            <p className="tagline">Excellence in Education</p>
           </div>
          </div>
          <div className="top-bar">
            <div className="contact-info">
              <span>📞 +91 1234 567 890</span>
              <span>✉️ info@hitechinstitute.edu</span>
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
                
                {/* Academic Dropdown */}
                <li 
                  className={`dropdown ${isAcademicOpen ? 'active' : ''}`}
                  onMouseEnter={handleAcademicMouseEnter}
                  onMouseLeave={handleAcademicMouseLeave}
                >
                  <a 
                    href="/academic" 
                    onClick={handleAcademicClick}
                  >
                    Academic <span className="dropdown-arrow">▼</span>
                  </a>
                  <ul className={`dropdown-menu ${isAcademicOpen ? 'show' : ''}`}>
                    <li><a href="/courses" onClick={closeMenu} style={{color:'black'}}>Courses Offered</a></li>
                    
                    {/* Admission Subdropdown */}
                    <li 
                      className={`subdropdown ${isAdmissionOpen ? 'active' : ''}`}
                      onMouseEnter={handleAdmissionMouseEnter}
                      onMouseLeave={handleAdmissionMouseLeave}
                    >
                      <a 
                        href="/admissions" 
                        onClick={handleAdmissionClick} style={{color:'black'}}
                      >
                        Admissions <span className="subdropdown-arrow">▶</span>
                      </a>
                      <ul className={`subdropdown-menu ${isAdmissionOpen ? 'show' : ''}`}>
                        <li><a href="/btech" onClick={closeMenu}>BTech</a></li>
                        <li><a href="/diploma" onClick={closeMenu}>Diploma</a></li>
                      </ul>
                    </li>
                    
                    <li><a href="/academic-calendar" onClick={closeMenu} style={{color:'black'}}>Academic Calendar</a></li>
                    <li><a href="/syllabus" onClick={closeMenu} style={{color:'black'}}>Syllabus</a></li>
                    <li><a href="/results" onClick={closeMenu} style={{color:'black'}}>Results</a></li>
                  </ul>
                </li>
                
                <li><a href="/approvals" onClick={closeMenu}>Approvals</a></li>
                
                {/* Club & Committee Dropdown */}
                <li 
                  className={`dropdown ${isClubCommitteeOpen ? 'active' : ''}`}
                  onMouseEnter={handleClubCommitteeMouseEnter}
                  onMouseLeave={handleClubCommitteeMouseLeave}
                >
                  <a 
                    href="/club-committee" 
                    onClick={handleClubCommitteeClick}
                  >
                    Club & Committee <span className="dropdown-arrow">▼</span>
                  </a>
                  <ul className={`dropdown-menu ${isClubCommitteeOpen ? 'show' : ''}`}>
                    <li><a href="/antiragging-committee" onClick={closeMenu} style={{color:'black'}}>Antiragging Committee</a></li>
                    <li><a href="/GrievenceCommittee" onClick={closeMenu} style={{color:'black'}}>Grievence Committee</a></li>
                    <li><a href="/InstituteIndustryInteractionCell" onClick={closeMenu} style={{color:'black'}}>Institute Industry Interaction Cell</a></li>
                    <li><a href="/entrepreneurship-cell" onClick={closeMenu} style={{color:'black'}}>Internal Compain Committee</a></li>
                    <li><a href="/nss" onClick={closeMenu} style={{color:'black'}}>IQAC</a></li>
                    <li><a href="/rotaract-club" onClick={closeMenu} style={{color:'black'}}>SCST Development Committee</a></li>
                    <li><a href="/literary-club" onClick={closeMenu} style={{color:'black'}}>ICC</a></li>
                    <li><a href="/literary-club" onClick={closeMenu} style={{color:'black'}}>Student Grievence Residencial Committee</a></li>
                    <li><a href="/literary-club" onClick={closeMenu} style={{color:'black'}}>Academic Committee</a></li>
                    <li><a href="/literary-club" onClick={closeMenu} style={{color:'black'}}>Woman Harashment Committee</a></li>
                  </ul>
                </li>
                
                <li><a href="/faculty" onClick={closeMenu}>Faculty & Staff</a></li>
                <li><a href="/student-life" onClick={closeMenu}>Student Life</a></li>
                <li><a href="/examination" onClick={closeMenu}>Examination</a></li>
                <li><a href="/mandatory-disclosure" onClick={closeMenu}>Mandatory Disclosure</a></li>
                <li><a href="/grievance" onClick={closeMenu}>Grievance</a></li>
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