import React, { useState, useEffect } from 'react';
import { marqueeNewsItems, getMarqueeNewsString } from '../utils/Notice';

import './Header.css';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAcademicOpen, setIsAcademicOpen] = useState(false);
  const [isAdmissionOpen, setIsAdmissionOpen] = useState(false);
  const [isClubCommitteeOpen, setIsClubCommitteeOpen] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [isFacultyOpen, setIsFacultyOpen] = useState(false);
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


  const [hideHeader, setHideHeader] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setHideHeader(true);  // collapse
      } else {
        setHideHeader(false); // show again
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    // Close all dropdowns when closing main menu
    if (isMenuOpen) {
      setIsAcademicOpen(false);
      setIsAdmissionOpen(false);
      setIsClubCommitteeOpen(false);
      setIsFeedbackOpen(false);
      setIsFacultyOpen(false);
    }
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsAcademicOpen(false);
    setIsAdmissionOpen(false);
    setIsClubCommitteeOpen(false);
    setIsFeedbackOpen(false);
    setIsFacultyOpen(false);
  };

  // Handle academic dropdown toggle for both mobile and desktop
  const handleAcademicClick = (e) => {
    if (isMobile) {
      e.preventDefault();
      setIsAcademicOpen(!isAcademicOpen);
      if (isAcademicOpen) {
        setIsAdmissionOpen(false);
        setIsClubCommitteeOpen(false);
        setIsFeedbackOpen(false);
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
        setIsFeedbackOpen(false);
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
        setIsFeedbackOpen(false);
      }
    }
  };

  // Handle Feedback dropdown toggle for both mobile and desktop
  const handleFeedbackClick = (e) => {
    if (isMobile) {
      e.preventDefault();
      setIsFeedbackOpen(!isFeedbackOpen);
      if (isFeedbackOpen) {
        setIsAcademicOpen(false);
        setIsAdmissionOpen(false);
        setIsClubCommitteeOpen(false);
      }
    }
  };

  // Handle mouse events for desktop only
  const handleAcademicMouseEnter = () => {
    if (!isMobile) {
      setIsAcademicOpen(true);
      setIsClubCommitteeOpen(false);
      setIsFeedbackOpen(false);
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
      setIsFeedbackOpen(false);
      setIsAcademicOpen(false);

    }
  };
  // Handle Club & Committee mouse events for desktop
  const handleFeedbackMouseEnter = () => {
    if (!isMobile) {
      setIsFeedbackOpen(true);
      setIsClubCommitteeOpen(false);
      setIsAcademicOpen(false);

    }
  };



  const handleClubCommitteeMouseLeave = () => {
    if (!isMobile) {
      setIsClubCommitteeOpen(false);
    }
  };



  const handleFeedbackMouseLeave = () => {
    if (!isMobile) {
      setIsFeedbackOpen(false);
    }
  };
  const handleFacultyMouseEnter = () => {
    if (!isMobile) {
      setIsFacultyOpen(true);
      setIsAcademicOpen(false);
      setIsClubCommitteeOpen(false);
      setIsFeedbackOpen(false);
    }
  };

  const handleFacultyMouseLeave = () => {
    if (!isMobile) {
      setIsFacultyOpen(false);
    }
  };

  const handleFacultyClick = (e) => {
    if (isMobile) {
      e.preventDefault();
      setIsFacultyOpen(!isFacultyOpen);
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

              {getMarqueeNewsString()} {/* Use the imported function */}

            </marquee>
          </div>
        </div>
      </div>

      {/* Header Class - Logo and Contact Info in one row */}
      <div className={`header-class ${hideHeader ? "hide" : ""}`}>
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
              <span>📞 7008716408</span>
              <span>✉️ hiitjeypore@gmail.com</span>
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
                <li><Link to="/" onClick={closeMenu}>Home</Link></li>
                <li><Link to="/about" onClick={closeMenu}>About Us</Link></li>

                {/* Academic Dropdown */}
                <li
                  className={`dropdown ${isAcademicOpen ? 'active' : ''}`}
                  onMouseEnter={handleAcademicMouseEnter}
                  onMouseLeave={handleAcademicMouseLeave}
                >
                  <Link
                    to="/academic"
                    onClick={handleAcademicClick}
                  >
                    Academic <span className="dropdown-arrow"></span>
                  </Link>
                  {/* <ul className={`dropdown-menu ${isAcademicOpen ? 'show' : ''}`}>
                    <li><Link to="/courses" onClick={closeMenu} style={{color:'black'}}>Courses Offered</Link></li>
                    
                    <li 
                      className={`subdropdown ${isAdmissionOpen ? 'active' : ''}`}
                      onMouseEnter={handleAdmissionMouseEnter}
                      onMouseLeave={handleAdmissionMouseLeave}
                    >
                      <Link 
                        to="/admissions" 
                        onClick={handleAdmissionClick} style={{color:'black'}}
                      >
                        Admissions <span className="subdropdown-arrow">▶</span>
                      </Link>
                      <ul className={`subdropdown-menu ${isAdmissionOpen ? 'show' : ''}`}>
                        <li><Link to="/btech" onClick={closeMenu}>BTech</Link></li>
                        <li><Link to="/diploma" onClick={closeMenu}>Diploma</Link></li>
                      </ul>
                    </li>
                    
                    <li><Link to="/academic-calendar" onClick={closeMenu} style={{color:'black'}}>Academic Calendar</Link></li>
                    <li><Link to="/syllabus" onClick={closeMenu} style={{color:'black'}}>Syllabus</Link></li>
                    <li><Link to="/results" onClick={closeMenu} style={{color:'black'}}>Results</Link></li>
                  </ul>  */}
                </li>

                <li><Link to="/approvals" onClick={closeMenu}>Approvals</Link></li>

                {/* Club & Committee Dropdown */}
                <li
                  className={`dropdown ${isClubCommitteeOpen ? 'active' : ''}`}
                  onMouseEnter={handleClubCommitteeMouseEnter}
                  onMouseLeave={handleClubCommitteeMouseLeave}
                >
                  <Link
                    to="/club-committee"
                    onClick={handleClubCommitteeClick}
                  >
                    Club & Committee <span className="dropdown-arrow">▼</span>
                  </Link>
                  <ul className={`dropdown-menu ${isClubCommitteeOpen ? 'show' : ''}`}>

                    <li><Link to="/antiragging-committee" onClick={closeMenu} style={{ color: 'black' }}>Antiragging Committee</Link></li>
                    <li><Link to="/GrievenceCommittee" onClick={closeMenu} style={{ color: 'black' }}>Grievence Committee</Link></li>
                    <li><Link to="/InstituteIndustryInteractionCell" onClick={closeMenu} style={{ color: 'black' }}>Institute Industry Interaction Cell</Link></li>
                    <li><Link to="/Icc" onClick={closeMenu} style={{ color: 'black' }}>Internal Complaint Committee</Link></li>
                    <li><Link to="/Iqac" onClick={closeMenu} style={{ color: 'black' }}>IQAC</Link></li>
                    <li><Link to="/ScStDevlopmentComm" onClick={closeMenu} style={{ color: 'black' }}>SCST Development Committee</Link></li>
                    <li><Link to="/StudentsGrievanceRedressalCommittee" onClick={closeMenu} style={{ color: 'black' }}>Students Grievance Redressal Committee</Link></li>
                    <li><Link to="/AcademicCommittee" onClick={closeMenu} style={{ color: 'black' }}>Academic Committee</Link></li>
                    <li><Link to="/WomanHarassment" onClick={closeMenu} style={{ color: 'black' }}>Woman Harassment Committee</Link></li>
                    <li><Link to="/RtiCell" onClick={closeMenu} style={{ color: 'black' }}>RTI Cell</Link></li>
                    <li><Link to="/StudentCounsellingCell" onClick={closeMenu} style={{ color: 'black' }}>StudentCounsellingCell</Link></li>

                  </ul>
                </li>

                <li
                  className={`dropdown ${isFacultyOpen ? 'active' : ''}`}
                  onMouseEnter={handleFacultyMouseEnter}
                  onMouseLeave={handleFacultyMouseLeave}
                >
                  <Link to="/faculty" onClick={handleFacultyClick}>
                    Faculty & Staff <span className="dropdown-arrow">▼</span>
                  </Link>

                  <ul className={`dropdown-menu ${isFacultyOpen ? 'show' : ''}`}>

                    <li><Link to="/faculty/mechanical" onClick={closeMenu} style={{ color: 'black' }}>Mechanical Engineering</Link></li>
                    <li><Link to="/faculty/electrical" onClick={closeMenu} style={{ color: 'black' }}>Electrical Engineering</Link></li>
                    <li><Link to="/faculty/civil" onClick={closeMenu} style={{ color: 'black' }}>Civil Engineering</Link></li>
                    <li><Link to="/faculty/mathematics" onClick={closeMenu} style={{ color: 'black' }}>Mathematics</Link></li>
                    <li><Link to="/faculty/english" onClick={closeMenu} style={{ color: 'black' }}>English</Link></li>
                    <li><Link to="/faculty/electricalelctonics" onClick={closeMenu} style={{ color: 'black' }}>Electrical & Electronics Engineering</Link></li>
                    <li><Link to="/faculty/electronics" onClick={closeMenu} style={{ color: 'black' }}>Electronics Engineering</Link></li>
                    <li><Link to="/faculty/cse" onClick={closeMenu} style={{ color: 'black' }}>Computer Science Engineering</Link></li>
                    <li><Link to="/faculty/etc" onClick={closeMenu} style={{ color: 'black' }}>E&TC</Link></li>
                    <li><Link to="/faculty/physics" onClick={closeMenu} style={{ color: 'black' }}>Physics</Link></li>
                    <li><Link to="/faculty/ae&ie" onClick={closeMenu} style={{ color: 'black' }}>AE&IE</Link></li>
                    <li><Link to="/faculty/chemistry" onClick={closeMenu} style={{ color: 'black' }}>Chemistry</Link></li>
                    <li><Link to="/faculty/administration" onClick={closeMenu} style={{ color: 'black' }}>Administration</Link></li>
                    <li><Link to="/faculty/boardMembers" onClick={closeMenu} style={{ color: 'black' }}>BoardMembers</Link></li>

                  </ul>
                </li>
                <li><Link to="/student-life" onClick={closeMenu}>Student Life</Link></li>
                <li><Link to="/examination" onClick={closeMenu}>Examination</Link></li>
                <li><Link to="/placement" onClick={closeMenu}>Placement</Link></li>
                <li><Link to="/mandatory-disclosure" onClick={closeMenu}>Mandatory Disclosure</Link></li>
                <li
                  className={`dropdown ${isFeedbackOpen ? 'active' : ''}`}
                  onMouseEnter={handleFeedbackMouseEnter}
                  onMouseLeave={handleFeedbackMouseLeave}
                >
                  <Link
                    to="/"
                    onClick={handleFeedbackClick}
                  >
                    Feedback<span className="dropdown-arrow">▼</span>
                  </Link>
                  <ul className={`dropdown-menu ${isFeedbackOpen ? 'show' : ''}`}>
                    <li><Link to="/faculty-feedback" onClick={closeMenu} style={{ color: 'black' }}>Faculty Feedback</Link></li>
                    <li><Link to="/student-feedback" onClick={closeMenu} style={{ color: 'black' }}>Student Feedback</Link></li>

                  </ul>
                </li>
                <li><Link to="/grievance" onClick={closeMenu}>Grievance</Link></li>
                <li><Link to="/contact" onClick={closeMenu}>Contact Us</Link></li>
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