import React, { useState } from "react";
import "../css/Examination.css";
import { 
  FaDownload, FaBell, FaFileAlt, FaUserTie, 
  FaBookOpen, FaCalendarAlt, FaClock, FaIdCard,
  FaCheckCircle, FaPrint, FaEnvelope, FaPhone
} from "react-icons/fa";

const Examination = () => {
  const [activeTab, setActiveTab] = useState("notifications");

  const results = [
    {
      title: "B.Tech Semester 6 Results — April 2026",
      date: "Apr 8, 2026",
      status: "Available",
      link: "/results/btech-sem6.pdf"
    },
    {
      title: "MBA Semester 2 Results — March 2026",
      date: "Mar 25, 2026",
      status: "Available",
      link: "/results/mba-sem2.pdf"
    },
    {
      title: "MCA Semester 4 Results — March 2026",
      date: "Mar 20, 2026",
      status: "Available",
      link: "/results/mca-sem4.pdf"
    },
    {
      title: "B.Tech Semester 5 Results — January 2026",
      date: "Jan 15, 2026",
      status: "Available",
      link: "/results/btech-sem5.pdf"
    },
    {
      title: "Diploma Semester 4 Results — December 2025",
      date: "Dec 20, 2025",
      status: "Available",
      link: "/results/diploma-sem4.pdf"
    }
  ];

  const notifications = [
    {
      title: "End Semester Exam Schedule — Even Semester 2026",
      date: "Apr 5, 2026",
      type: "Schedule",
      link: "/notifications/exam-schedule.pdf"
    },
    {
      title: "Internal Assessment 2 — Timetable Released",
      date: "Mar 28, 2026",
      type: "Timetable",
      link: "/notifications/ia2-timetable.pdf"
    },
    {
      title: "Supplementary Exam Registration Open",
      date: "Mar 15, 2026",
      type: "Registration",
      link: "/notifications/supplementary-reg.pdf"
    },
    {
      title: "Exam Hall Ticket Download Available",
      date: "Mar 10, 2026",
      type: "Hall Ticket",
      link: "/notifications/hall-ticket.pdf"
    },
    {
      title: "Practical Exam Schedule — Even Semester 2026",
      date: "Mar 5, 2026",
      type: "Schedule",
      link: "/notifications/practical-schedule.pdf"
    }
  ];

  const examOfficials = [
    {
      name: "Dr. S. K. Mishra",
      designation: "Chief Examination Superintendent",
      email: "exam@hiit.ac.in",
      phone: "+91-12345-67890",
      room: "Room No. 101, Examination Block"
    },
    {
      name: "Prof. A. K. Das",
      designation: "Deputy Examination Superintendent",
      email: "deputy.exam@hiit.ac.in",
      phone: "+91-12345-67891",
      room: "Room No. 102, Examination Block"
    },
    {
      name: "Mr. R. K. Patra",
      designation: "Assistant Examination Superintendent",
      email: "assistant.exam@hiit.ac.in",
      phone: "+91-12345-67892",
      room: "Room No. 103, Examination Block"
    },
    {
      name: "Mrs. S. Mohanty",
      designation: "Exam Coordinator - Theory",
      email: "theory.exam@hiit.ac.in",
      phone: "+91-12345-67893",
      room: "Room No. 104, Examination Block"
    },
    {
      name: "Mr. B. K. Sahoo",
      designation: "Exam Coordinator - Practical",
      email: "practical.exam@hiit.ac.in",
      phone: "+91-12345-67894",
      room: "Room No. 105, Examination Block"
    }
  ];

  const examHandbooks = [
    {
      title: "Examination Rules & Regulations 2025-26",
      year: "2025-26",
      size: "2.5 MB",
      link: "/handbooks/exam-rules.pdf"
    },
    {
      title: "Anti-Ragging Guidelines for Examinations",
      year: "2025-26",
      size: "1.2 MB",
      link: "/handbooks/anti-ragging.pdf"
    },
    {
      title: "Examination Malpractice Policy",
      year: "2025-26",
      size: "1.8 MB",
      link: "/handbooks/malpractices.pdf"
    },
    {
      title: "Student Exam Manual",
      year: "2025-26",
      size: "3.1 MB",
      link: "/handbooks/student-manual.pdf"
    },
    {
      title: "Answer Sheet Evaluation Guidelines",
      year: "2025-26",
      size: "1.5 MB",
      link: "/handbooks/evaluation-guidelines.pdf"
    }
  ];

  const handleDownload = (link, title) => {
    const anchor = document.createElement('a');
    anchor.href = link;
    anchor.download = title.replace(/\s+/g, '_') + '.pdf';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <div className="exam-page">

      {/* HERO */}
      <div className="exam-hero">
        <h1>Examination</h1>
        <p>Results, notifications, exam schedules, and official information</p>
        <div className="underline"></div>
      </div>

      {/* TABS */}
      <div className="exam-tabs">
        <button 
          className={`exam-tab ${activeTab === 'notifications' ? 'active' : ''}`}
          onClick={() => setActiveTab('notifications')}
        >
          <FaBell /> Notifications
        </button>
        <button 
          className={`exam-tab ${activeTab === 'officials' ? 'active' : ''}`}
          onClick={() => setActiveTab('officials')}
        >
          <FaUserTie /> Exam Officials
        </button>
        <button 
          className={`exam-tab ${activeTab === 'handbook' ? 'active' : ''}`}
          onClick={() => setActiveTab('handbook')}
        >
          <FaBookOpen /> Handbook
        </button>
      </div>

      {/* NOTIFICATIONS & RESULTS SECTION */}
      {activeTab === 'notifications' && (
        <div className="exam-container">
          {/* RESULTS */}
          <div className="exam-card">
            <div className="card-header">
              <FaFileAlt />
              <h2>Results</h2>
            </div>
            <div className="exam-list">
              {results.map((item, index) => (
                <div key={index} className="exam-item">
                  <div className="exam-info">
                    <h4>{item.title}</h4>
                    <div className="exam-meta">
                      <span className="exam-date">{item.date}</span>
                      <span className="exam-status">{item.status}</span>
                    </div>
                  </div>
                  <button 
                    className="download-btn"
                    onClick={() => handleDownload(item.link, item.title)}
                  >
                    <FaDownload /> Download
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* NOTIFICATIONS */}
          <div className="exam-card">
            <div className="card-header">
              <FaBell />
              <h2>Exam Notifications</h2>
            </div>
            <div className="exam-list">
              {notifications.map((item, index) => (
                <div key={index} className="exam-item">
                  <div className="exam-info">
                    <h4>{item.title}</h4>
                    <div className="exam-meta">
                      <span className="exam-date">{item.date}</span>
                      <span className={`exam-type ${item.type.toLowerCase()}`}>{item.type}</span>
                    </div>
                  </div>
                  <button 
                    className="download-btn"
                    onClick={() => handleDownload(item.link, item.title)}
                  >
                    <FaDownload /> Download
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* EXAM OFFICIALS SECTION */}
      {activeTab === 'officials' && (
        <div className="exam-officials-section">
          <div className="exam-card officials-card">
            <div className="card-header">
              <FaUserTie />
              <h2>Exam Superintendent & All Incharge</h2>
            </div>
            <div className="officials-grid">
              {examOfficials.map((official, index) => (
                <div key={index} className="official-card">
                  <div className="official-avatar">
                    <FaUserTie />
                  </div>
                  <div className="official-details">
                    <h4>{official.name}</h4>
                    <p className="official-designation">{official.designation}</p>
                    <div className="official-contact">
                      <span><FaEnvelope /> {official.email}</span>
                      <span><FaPhone /> {official.phone}</span>
                      <span><FaIdCard /> {official.room}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* EXAMINATION HANDBOOK SECTION */}
      {activeTab === 'handbook' && (
        <div className="exam-handbook-section">
          <div className="exam-card handbook-card">
            <div className="card-header">
              <FaBookOpen />
              <h2>Examination Handbook</h2>
            </div>
            <div className="handbook-list">
              {examHandbooks.map((handbook, index) => (
                <div key={index} className="handbook-item">
                  <div className="handbook-info">
                    <div className="handbook-icon">
                      <FaFileAlt />
                    </div>
                    <div className="handbook-details">
                      <h4>{handbook.title}</h4>
                      <p>Year: {handbook.year} | Size: {handbook.size}</p>
                    </div>
                  </div>
                  <button 
                    className="download-btn"
                    onClick={() => handleDownload(handbook.link, handbook.title)}
                  >
                    <FaDownload /> Download
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* IMPORTANT INFORMATION BAR */}
      <div className="exam-info-bar">
        <div className="info-item">
          <FaCalendarAlt />
          <div>
            <strong>Upcoming Exams</strong>
            <p>Even Semester Exams start from April 20, 2026</p>
          </div>
        </div>
        <div className="info-item">
          <FaClock />
          <div>
            <strong>Hall Ticket Download</strong>
            <p>Available from April 15, 2026</p>
          </div>
        </div>
        <div className="info-item">
          <FaCheckCircle />
          <div>
            <strong>Exam Form Submission</strong>
            <p>Last date: April 10, 2026</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Examination;