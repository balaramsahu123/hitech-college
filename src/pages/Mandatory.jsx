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
  FaTimes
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

  // Data for all sections
  const sections = [
    {
      title: "About HEI",
      icon: <FaUniversity className="section-icon" />,
      content: (
        <div className="inner-content">
          <p>Hi-tech Institute Of Information Technology was established on 15th August 1990 as a private self-financing institution. The institute is affiliated with State Technological University and holds NAAC Grade 'A' accreditation valid until 2028. AICTE approved since inception, the institute is located at 123 Education Avenue, Knowledge City, State - 400001, India. The official website is <a href="http://hitechjaypore.com" target="_blank" rel="noopener noreferrer" style={{color:'black', textDecoration:'none'}}> hitechjaypore.com </a></p>
        </div>
      )
    },
    {
      title: "Academic Programs",
      icon: <FaBookOpen className="section-icon" />,
      content: (
        <div className="inner-content">
          <p>Our institution offers a comprehensive range of undergraduate and postgraduate programs. B.Tech programs (4 Years) include Computer Science & Engineering, Electronics & Communication, Mechanical Engineering, Civil Engineering, and Electrical Engineering. M.Tech programs (2 Years) specialize in Artificial Intelligence & Machine Learning, VLSI Design, Structural Engineering, and Thermal Engineering. The MBA program (2 Years) offers specializations in Technology Management, Finance, Marketing, and Human Resources. We also offer PhD programs in Engineering & Applied Sciences and Management Studies, along with Diploma programs (3 Years) in Computer Applications, Electronics, and Mechanical Engineering. The academic calendar follows even semesters from January to May and odd semesters from July to November, with examinations conducted in May and December.</p>
        </div>
      )
    },
    {
      title: "Admission & Fees",
      icon: <FaMoneyBillWave className="section-icon" />,
      content: (
        <div className="inner-content">
          <p>Admission process for 2025-26 requires eligibility of 10+2 with 50% marks (45% for reserved categories) for B.Tech programs. Entrance exams accepted include JEE Main, State CET, and University Entrance Test. Application period runs from January 15th to June 30th, 2025, followed by counseling in July 2025 (online and offline modes available). Fee structure per annum for B.Tech is ₹1,45,000, M.Tech is ₹1,20,000, MBA is ₹1,35,000, Diploma is ₹75,000, and PhD is ₹1,00,000. Various scholarships are available including Merit Scholarship (up to 50% fee waiver for top 10% students), SC/ST/OBC Scholarship as per government norms, Economically Weaker Section (EWS) concession up to 25%, and Sports Quota Scholarship for national and state level players.</p>
        </div>
      )
    },
    {
      title: "Research & Consultancy",
      icon: <FaFlask className="section-icon" />,
      content: (
        <div className="inner-content">
          <p>Our research ecosystem includes specialized centers such as Center for Artificial Intelligence & Data Science, Advanced Materials Research Laboratory, Renewable Energy Research Center, IoT & Embedded Systems Lab, and Structural Engineering Testing Facility. Ongoing research projects include AI-based Crop Disease Detection (funded by DST - ₹45 Lakhs), Solar Powered EV Charging Infrastructure (funded by MNRE - ₹60 Lakhs), and Waste to Energy Conversion (industry sponsored - ₹30 Lakhs). We provide consultancy services including Industry Training Programs for Corporate Partners, Software Development & IT Consultancy, Structural Audit & Testing Services, and Energy Audit & Sustainability Consulting. In 2024-25, our research output includes 85+ Scopus/Web of Science indexed papers, 120+ conference papers, 12 patents filed, and 3 patents granted.</p>
        </div>
      )
    },
    {
      title: "Student Life",
      icon: <FaUsers className="section-icon" />,
      content: (
        <div className="inner-content">
          <p>Student life at Hi-tech Institute Of Information Technology is vibrant with numerous clubs and societies including Technical Club (Coding, Robotics, Electronics, AI/ML), Cultural Club (Music, Dance, Drama, Fine Arts), Sports Club (Cricket, Football, Basketball, Volleyball, Badminton), Entrepreneurship Cell (Startup incubation, Business plan competitions), and Literary & Debate Society (Debates, Quizzes, Creative writing). Annual events include TECHNOVA 2025 national level technical fest (March 15-17), KALA UTSAV cultural fest (October 10-12), SPORTS MEET 2025 annual athletic meet (January 25-27), and ALUMNI MEET homecoming (December 28). Student support services include Career Counseling & Placement Cell, Mental Health & Wellness Center, Anti-Ragging Committee, Grievance Redressal Cell, and Women Empowerment Cell.</p>
        </div>
      )
    },
    {
      title: "Alumni",
      icon: <FaHandshake className="section-icon" />,
      content: (
        <div className="inner-content">
          <p>Our alumni network comprises 12,500+ members worldwide with active alumni chapters in Mumbai, Delhi, Bangalore, Pune, Hyderabad, Dubai, USA, and UK. The annual alumni meet is held on December 28th every year. Notable alumni include Dr. Anjali Sharma (CEO, TechSolve India, Batch 2005), Mr. Rajesh Mehta (Director, Microsoft India, Batch 2003), Ms. Priya Nair (Founder, EduBridge Foundation, Batch 2008), Mr. Vikram Singh (IAS Officer, Gujarat Cadre, Batch 2010), and Dr. Sanjay Gupta (Professor, IIT Bombay, Batch 2002). Alumni benefits include lifetime access to digital library, mentorship opportunities for current students, discount on executive education programs, networking events and career support, and alumni ID card for campus access.</p>
        </div>
      )
    },
    {
      title: "Contact Us",
      icon: <FaEnvelope className="section-icon" />,
      content: (
        <div className="inner-content">
          <p>Hi-tech Institute Of Information Technology is located at 123 Education Avenue, Knowledge City, State - 400001, India. Contact numbers: Admission Helpline +91-22-1234 5678, Academic Office +91-22-1234 5679, Placement Cell +91-22-1234 5680, Student Affairs +91-22-1234 5681. Email IDs: General Queries info@hotechjaypore.edu, Admissions admissions@hotechjeypore.edu, Placements placements@hitechjeypore.edu, Grievances grievance@ahitechjeypore.edu. Office hours are Monday to Friday 9:00 AM to 5:00 PM, Saturday 9:00 AM to 2:00 PM, Sunday closed. Connect with us on social media: Facebook /Hi-tech Institute Of Information Technology, Twitter @hitechjeypore_inst, LinkedIn /company/hitechjeypore-institute, Instagram @hitechjeypore_institute.</p>
        </div>
      )
    }
  ];

  return (
    <div className="page-wrapper">
      <div className="main-container">
        {/* Hero Section - Simplified: only heading and content, no stats/badges/icon row */}
        <div className="hero-section1">
          <div className="hero-overlay1">
            <div className="hero-content1">
              <h1 className="hero-heading1">Hi-tech Institute Of Information Technology</h1>
              <div className="hero-description1">
                <p className="hero-text1">
                  Established in 1990, Hi-tech Institute Of Information Technology is a premier NAAC Grade 'A' accredited institution 
                  dedicated to excellence in engineering, management, and research.
                </p>
              </div>
              
              {/* PDF Button */}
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
          <p className="header-subtitle">Higher Education Institution Information</p>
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
              {/* <div className="pdf-modal-header">
                <h3>📄 Mandatory Disclosure Document</h3>
                <button className="pdf-modal-close" onClick={closePdfModal}>
                  <FaTimes />
                </button>
              </div> */}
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