import React, { useState, useEffect } from "react";
import "../css/Examination.css";
import { FaBell, FaUserTie, FaBookOpen, FaCalendarAlt, FaClock, FaCheckCircle } from "react-icons/fa";
import NotificationsTab from "./examination/NotificationsTab";
import OfficialsTab from "./examination/OfficialsTab";
import HandbookTab from "./examination/HandbookTab";

const Examination = () => {
  // Get tab from URL hash or default to 'notifications'
  const getTabFromHash = () => {
    const hash = window.location.hash.slice(1); // Remove the # character
    return hash && ['notifications', 'officials', 'handbook'].includes(hash) ? hash : 'notifications';
  };

  const [activeTab, setActiveTab] = useState(getTabFromHash());

  // Update URL hash when tab changes
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    window.location.hash = tab;
  };

  // Listen for hash changes (browser back/forward buttons)
  useEffect(() => {
    const handleHashChange = () => {
      setActiveTab(getTabFromHash());
    };
    
    window.addEventListener('hashchange', handleHashChange);
    
    // Cleanup event listener on component unmount
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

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
          onClick={() => handleTabChange('notifications')}
        >
          <FaBell /> Notifications
        </button>
        <button 
          className={`exam-tab ${activeTab === 'officials' ? 'active' : ''}`}
          onClick={() => handleTabChange('officials')}
        >
          <FaUserTie /> Exam Officials
        </button>
        <button 
          className={`exam-tab ${activeTab === 'handbook' ? 'active' : ''}`}
          onClick={() => handleTabChange('handbook')}
        >
          <FaBookOpen /> Handbook
        </button>
      </div>

      {/* TAB CONTENT */}
      {activeTab === 'notifications' && <NotificationsTab />}
      {activeTab === 'officials' && <OfficialsTab />}
      {activeTab === 'handbook' && <HandbookTab />}

      {/* IMPORTANT INFORMATION BAR */}
      {/* <div className="exam-info-bar">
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
      </div> */}
    </div>
  );
};

export default Examination;