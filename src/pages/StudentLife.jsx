// StudentLife.jsx
import React, { useState } from 'react';
import Sports from '../components/student_life/Sports';
import Hostel from '../components/student_life/Hostel';
import Health from '../components/student_life/Health';
import Accessibility from '../components/student_life/Accessibility';
import Gallery from '../components/student_life/Gallery';
import '../css/StudentLife.css';

const StudentLife = () => {
  const [activeSection, setActiveSection] = useState('sports');

  return (
    <div className="student-life-container">
      <header className="student-life-header">
        <h1>Student Life</h1>
        <p className="subtitle">A vibrant campus experience beyond academics</p>
      </header>

      {/* Section Indicators */}
      <div className="section-indicators">
        <span 
          className={`indicator ${activeSection === 'sports' ? 'active' : ''}`}
          onClick={() => setActiveSection('sports')}
        >
          Sports
        </span>
        <span 
          className={`indicator ${activeSection === 'hostel' ? 'active' : ''}`}
          onClick={() => setActiveSection('hostel')}
        >
          Hostel
        </span>
        <span 
          className={`indicator ${activeSection === 'health' ? 'active' : ''}`}
          onClick={() => setActiveSection('health')}
        >
          Health
        </span>
        <span 
          className={`indicator ${activeSection === 'accessibility' ? 'active' : ''}`}
          onClick={() => setActiveSection('accessibility')}
        >
          Accessibility
        </span>
        <span 
          className={`indicator ${activeSection === 'gallery' ? 'active' : ''}`}
          onClick={() => setActiveSection('gallery')}
        >
          Gallery
        </span>
      </div>

      {/* Render Active Section */}
      <div className="section-content">
        {activeSection === 'sports' && <Sports />}
        {activeSection === 'hostel' && <Hostel />}
        {activeSection === 'health' && <Health />}
        {activeSection === 'accessibility' && <Accessibility />}
        {activeSection === 'gallery' && <Gallery />}
      </div>
    </div>
  );
};

export default StudentLife;