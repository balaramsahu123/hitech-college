import React, { useState } from 'react';
import { 
  FaUniversity, 
  FaBookOpen, 
  FaMoneyBillWave, 
  FaFlask, 
  FaUsers, 
  FaHandshake, 
  FaEnvelope,
  FaGraduationCap,
  FaChartLine,
  FaCalendarAlt,
  FaPhoneAlt,
  FaGlobe,
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
  FaFilePdf,
  FaTimes,
  FaInfoCircle,
  FaClock,
  FaMapMarkerAlt,
  FaBell,
  FaRuler,
  FaHourglassHalf,
  FaCertificate,
  FaBuilding,
  FaMobileAlt
} from 'react-icons/fa';
import { IoMdSchool } from 'react-icons/io';
import { GiSmartphone } from 'react-icons/gi';
import '../css/Mandatory.css';

const Mandatory = () => {
  // State to track which section is expanded (by index)
  const [expandedIndex, setExpandedIndex] = useState(null);
  
  // State for PDF modal
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);

  // Toggle function: expands if clicked same section, else closes others and opens new one
  const toggleSection = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  // Open PDF modal
  const openPdfModal = () => {
    setIsPdfModalOpen(true);
    document.body.style.overflow = 'hidden'; 
  };

  // Close PDF modal
  const closePdfModal = () => {
    setIsPdfModalOpen(false);
    document.body.style.overflow = 'auto'; 
  };

  // Academic Programs Data
  const academicPrograms = [
    { branch: "Computer Science & Engineering", duration: "4 Years", intake: "120", level: "UG" },
    { branch: "Electronics & Communication Engg.", duration: "4 Years", intake: "90", level: "UG" },
    { branch: "Mechanical Engineering", duration: "4 Years", intake: "90", level: "UG" },
    { branch: "Civil Engineering", duration: "4 Years", intake: "60", level: "UG" },
    { branch: "Electrical Engineering", duration: "4 Years", intake: "60", level: "UG" },
    { branch: "Computer Application (BCA)", duration: "3 Years", intake: "60", level: "UG" },
    { branch: "Business Administration (BBA)", duration: "3 Years", intake: "60", level: "UG" },
    { branch: "M.Tech (AI & ML)", duration: "2 Years", intake: "30", level: "PG" },
    { branch: "M.Tech (VLSI Design)", duration: "2 Years", intake: "30", level: "PG" },
    { branch: "MBA (Technology Management)", duration: "2 Years", intake: "60", level: "PG" },
    { branch: "MCA", duration: "2 Years", intake: "60", level: "PG" },
    { branch: "Diploma in Engineering", duration: "3 Years", intake: "120", level: "Diploma" }
  ];

  // Information Corner Data
  const infoCorner = [
    { 
      title: "Exam Schedule", 
      description: "Even Semester Exams start from April 20, 2026",
      icon: <FaCalendarAlt />,
      link: "/examination"
    },
    { 
      title: "Hall Ticket", 
      description: "Download hall ticket from April 15, 2026",
      icon: <FaCertificate />,
      link: "/examination"
    },
    { 
      title: "Results", 
      description: "Previous semester results announced",
      icon: <FaGraduationCap />,
      link: "/examination"
    },
    { 
      title: "Holiday List", 
      description: "Academic calendar 2025-26 released",
      icon: <FaClock />,
      link: "/academics"
    },
    { 
      title: "Fee Structure", 
      description: "Fee details for 2025-26 available",
      icon: <FaMoneyBillWave />,
      link: "/admissions"
    },
    { 
      title: "Scholarships", 
      description: "Apply for merit & need-based scholarships",
      icon: <FaCertificate />,
      link: "/scholarships"
    }
  ];

  // Data for all sections
  const sections = [
    {
      title: "About HEI",
      icon: <FaUniversity className="section-icon" />,
      content: (
        <div className="inner-content">
          <p>Hi-tech Institute Of Information Technology was established in the year 2000 as a private self-financing institution. The institute is affiliated with SCTE&VT, Bhubaneswar, Odisha and BPUT, Rourkela. AICTE approved since inception. NAAC Grade 'A' accredited.</p>
          <div className="info-highlight">
            <p><strong>🏛️ Corporate Office:</strong> Infront of Vikram Dev Stadium, Parabeda Junction, Jeypore, Koraput - 764001</p>
            <p><strong>🏢 Administrative Office:</strong> Hi-Tech Nagar, Umeri, Jeypore, Koraput - 764001</p>
          </div>
        </div>
      )
    },
    {
      title: "Academic Programs with Branch, Duration & Intake",
      icon: <FaBookOpen className="section-icon" />,
      content: (
        <div className="inner-content">
          <div className="academic-table-wrapper">
            <table className="academic-table">
              <thead>
                <tr>
                  <th>Program Level</th>
                  <th>Branch/Specialization</th>
                  <th>Duration</th>
                  <th>Intake</th>
                </tr>
              </thead>
              <tbody>
                {academicPrograms.map((program, idx) => (
                  <tr key={idx}>
                    <td>{program.level}</td>
                    <td>{program.branch}</td>
                    <td>{program.duration}</td>
                    <td>{program.intake}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="academic-note">
            <p><strong>Note:</strong> All programs are approved by AICTE and affiliated with SCTE&VT / BPUT. Curriculum follows latest industry standards and includes mandatory internships.</p>
          </div>
        </div>
      )
    },
    {
      title: "Admission & Fees",
      icon: <FaMoneyBillWave className="section-icon" />,
      content: (
        <div className="inner-content">
          <p><strong>Admission Process 2025-26:</strong> Eligibility requires 10+2 with 50% marks (45% for reserved categories) for UG programs. Entrance exams accepted include JEE Main, State CET, and University Entrance Test. Application period runs from January 15th to June 30th, 2025, followed by counseling in July 2025.</p>
          <div className="fee-table-wrapper">
            <table className="fee-table">
              <thead>
                <tr>
                  <th>Program</th>
                  <th>Annual Fee (₹)</th>
                  <th>Scholarship Available</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>B.Tech</td><td>₹1,45,000</td><td>Up to 50% Merit Scholarship</td></tr>
                <tr><td>M.Tech</td><td>₹1,20,000</td><td>Up to 40% Merit Scholarship</td></tr>
                <tr><td>MBA</td><td>₹1,35,000</td><td>Up to 50% Merit Scholarship</td></tr>
                <tr><td>BCA/BBA</td><td>₹75,000</td><td>Up to 30% Merit Scholarship</td></tr>
                <tr><td>Diploma</td><td>₹65,000</td><td>Up to 25% Merit Scholarship</td></tr>
                <tr><td>PhD</td><td>₹1,00,000</td><td>Research Fellowship Available</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Scholarship Programs:</strong> Merit Scholarship (up to 50% fee waiver), SC/ST/OBC Scholarship as per government norms, Economically Weaker Section (EWS) concession up to 25%, Sports Quota Scholarship, and Defence Category Scholarship.</p>
        </div>
      )
    },
    {
      title: "Research & Consultancy",
      icon: <FaFlask className="section-icon" />,
      content: (
        <div className="inner-content">
          <p><strong>Research Centers:</strong> Center for Artificial Intelligence & Data Science, Advanced Materials Research Laboratory, Renewable Energy Research Center, IoT & Embedded Systems Lab.</p>
          <p><strong>Ongoing Research Projects (2025-26):</strong> AI-based Crop Disease Detection (DST funded - ₹45 Lakhs), Solar Powered EV Charging Infrastructure (MNRE funded - ₹60 Lakhs), Waste to Energy Conversion (Industry sponsored - ₹30 Lakhs).</p>
          <p><strong>Consultancy Services:</strong> Industry Training Programs, Software Development & IT Consultancy, Structural Audit & Testing Services, Energy Audit & Sustainability Consulting.</p>
          <p><strong>Research Output (2024-25):</strong> 85+ Scopus/Web of Science indexed papers, 120+ conference papers, 12 patents filed, 3 patents granted.</p>
        </div>
      )
    },
    {
      title: "Student Life",
      icon: <FaUsers className="section-icon" />,
      content: (
        <div className="inner-content">
          <p><strong>Clubs & Societies:</strong> Technical Club (Coding, Robotics, AI/ML), Cultural Club (Music, Dance, Drama), Sports Club (Cricket, Football, Basketball, Volleyball, Badminton), Entrepreneurship Cell, Literary & Debate Society.</p>
          <p><strong>Annual Events 2025-26:</strong> TECHNOVA (March 15-17) - National Level Technical Fest, KALA UTSAV (October 10-12) - Cultural Fest, SPORTS MEET (January 25-27) - Annual Athletic Meet, ALUMNI MEET (December 28) - Homecoming.</p>
          <p><strong>Student Support Services:</strong> Career Counseling & Placement Cell, Mental Health & Wellness Center, Anti-Ragging Committee, Grievance Redressal Cell, Women Empowerment Cell.</p>
        </div>
      )
    },
    {
      title: "Alumni",
      icon: <FaHandshake className="section-icon" />,
      content: (
        <div className="inner-content">
          <p><strong>Alumni Network:</strong> 12,500+ members worldwide with active chapters in Mumbai, Delhi, Bangalore, Pune, Hyderabad, Dubai, USA, and UK.</p>
          <p><strong>Notable Alumni:</strong> Dr. Anjali Sharma (CEO, TechSolve India - Batch 2005), Mr. Rajesh Mehta (Director, Microsoft India - Batch 2003), Ms. Priya Nair (Founder, EduBridge Foundation - Batch 2008), Mr. Vikram Singh (IAS Officer - Batch 2010).</p>
          <p><strong>Alumni Benefits:</strong> Lifetime library access, mentorship opportunities, executive education discounts, networking events, alumni ID card for campus access.</p>
          <p><strong>Annual Alumni Meet:</strong> December 28th every year.</p>
        </div>
      )
    },
    {
      title: "Information Corner",
      icon: <FaInfoCircle className="section-icon" />,
      content: (
        <div className="inner-content">
          <div className="info-corner-grid">
            {infoCorner.map((item, idx) => (
              <div key={idx} className="info-corner-card">
                <div className="info-corner-icon">{item.icon}</div>
                <div className="info-corner-text">
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                  <a href={item.link} className="info-corner-link">View Details →</a>
                </div>
              </div>
            ))}
          </div>
          <div className="info-corner-notice">
            <FaBell className="notice-icon" />
            <p><strong>Latest Update:</strong> Even Semester examinations will commence from April 20, 2026. Hall tickets available for download from April 15, 2026.</p>
          </div>
        </div>
      )
    },
    {
      title: "Contact Us",
      icon: <FaEnvelope className="section-icon" />,
      content: (
        <div className="inner-content">
          <div className="contact-grid">
            <div className="contact-info-block">
              <h4><FaBuilding /> Corporate Office</h4>
              <p>Infront of Vikram Dev Stadium<br />Parabeda Junction<br />Jeypore, Koraput - 764001</p>
              <p className="contact-phone"><FaPhoneAlt /> Ph: 06854-251731</p>
              <p className="contact-mobile"><FaMobileAlt /> Mob: 9861039572, 9438236857</p>
            </div>
            <div className="contact-info-block">
              <h4><FaUniversity /> Administrative Office</h4>
              <p>Hi-Tech Nagar<br />Umeri, Jeypore<br />Koraput - 764001</p>
              <p className="contact-phone"><FaPhoneAlt /> Ph: 06854-212080, 232112, 232125</p>
              <p className="contact-mobile"><FaMobileAlt /> Mob: 9238420445, 9861039572</p>
            </div>
          </div>
          <div className="contact-info-block full-width">
            <h4>✉️ Email & Web</h4>
            <p><strong>Email:</strong> info@hitechjeypore.edu.in | admissions@hitechjeypore.edu.in</p>
            <p><strong>Website:</strong> www.hitechjeypore.edu.in</p>
          </div>
          <div className="social-links">
            <h4>Connect With Us</h4>
            <div className="social-icons">
              <a href="#"><FaFacebook /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaLinkedin /></a>
              <a href="#"><FaInstagram /></a>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="page-wrapper">
      <div className="main-container">
        {/* Hero Section */}
        <div className="hero-section1">
          <div className="hero-overlay1">
            <div className="hero-content1">
              <h1 className="hero-heading1">Hi-tech Institute Of Information Technology</h1>
              <div className="hero-description1">
                <p className="hero-text1">
                  Established in 2000, Hi-tech Institute Of Information Technology is a premier NAAC accredited institution 
                  dedicated to excellence in engineering, management, and research. Approved by AICTE, affiliated with SCTE&VT & BPUT.
                </p>
              </div>
              
              {/* PDF Button - After Review */}
              <div className="pdf-button-container">
                <button 
                  className="pdf-view-btn"
                  onClick={openPdfModal}
                >
                  <FaFilePdf className="pdf-icon" />
                  View Mandatory Disclosure Document
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="page-header">
          <h1>📋 Mandatory Disclosures</h1>
          <p className="header-subtitle">Higher Education Institution Information - As per UGC & AICTE Guidelines</p>
          <div className="header-line"></div>
        </div>

        {/* Sections Accordion */}
        <div className="accordion-wrapper">
          {sections.map((section, idx) => (
            <div key={idx} className="accordion-item">
              {/* Section Header - Clickable */}
              <button
                onClick={() => toggleSection(idx)}
                className={`accordion-trigger ${expandedIndex === idx ? 'active-state' : ''}`}
                aria-expanded={expandedIndex === idx}
              >
                <span className="trigger-title">
                  {section.icon}
                  {section.title}
                </span>
                <span className={`trigger-arrow ${expandedIndex === idx ? 'arrow-up' : 'arrow-down'}`}>▼</span>
              </button>

              {/* Section Content - Expandable */}
              <div
                className={`accordion-body ${expandedIndex === idx ? 'body-expanded' : 'body-collapsed'}`}
              >
                <div className="body-inner">
                  {section.content}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* PDF Modal */}
        {isPdfModalOpen && (
          <div className="pdf-modal-overlay" onClick={closePdfModal}>
            <div className="pdf-modal-container" onClick={(e) => e.stopPropagation()}>
              <div className="pdf-modal-header">
                <h3>📄 Mandatory Disclosure Document</h3>
                <button className="pdf-modal-close" onClick={closePdfModal}>
                  <FaTimes />
                </button>
              </div>
              <div className="pdf-modal-body">
                <iframe
                  src="/image/mandatory.pdf"
                  title="Mandatory Disclosure Document"
                  className="pdf-iframe"
                  frameBorder="0"
                >
                  This browser does not support PDFs. Please download the PDF to view it.
                </iframe>
              </div>
              <div className="pdf-modal-footer">
                <a href="/image/mandatory.pdf" download className="pdf-download-btn">
                  📥 Download PDF
                </a>
                <button className="pdf-close-btn" onClick={closePdfModal}>
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Mandatory;