import React, { useState } from 'react';
import '../css/Mandatory.css';

const Mandatory = () => {
  // State to track which section is expanded (by index)
  const [expandedIndex, setExpandedIndex] = useState(null);

  // Toggle function: expands if clicked same section, else closes others and opens new one
  const toggleSection = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  // Data for all sections
  const sections = [
    {
      title: "🏛️ About HEI",
      content: (
        <div className="inner-content">
          <p><strong>Name of the Institution:</strong> ATC Institute of Technology</p>
          <p><strong>Date of Establishment:</strong> 15th August, 1990</p>
          <p><strong>Type of Institution:</strong> Private, Self-Financing</p>
          <p><strong>Address:</strong> 123 Education Avenue, Knowledge City, State - 400001, India</p>
          <p><strong>University Affiliation:</strong> State Technological University</p>
          <p><strong>NAAC Accreditation:</strong> Grade 'A' (Valid till 2028)</p>
          <p><strong>AICTE Approval:</strong> Approved since inception</p>
          <p><strong>Website:</strong> <a href="http://www.atcinstitute.edu" target="_blank" rel="noopener noreferrer" className="external-link">www.atcinstitute.edu</a></p>
        </div>
      )
    },
    {
      title: "📜 Academic Programs",
      content: (
        <div className="inner-content">
          <p className="subheading"><strong>Our institution offers a wide range of undergraduate and postgraduate programs:</strong></p>
          <ul className="bullet-list">
            <li>B.Tech in Computer Science & Engineering</li>
            <li>B.Tech in Electronics & Communication</li>
            <li>M.Tech in Artificial Intelligence & Machine Learning</li>
            <li>MBA in Technology Management</li>
            <li>PhD Programs in Engineering & Applied Sciences</li>
          </ul>
        </div>
      )
    },
    {
      title: "🏆 Accreditations & Rankings",
      content: (
        <div className="inner-content">
          <p className="subheading"><strong>Our institution is recognized for academic excellence:</strong></p>
          <ul className="bullet-list">
            <li>NAAC Grade 'A' Accreditation (Valid till 2028)</li>
            <li>AICTE Approved since inception</li>
            <li>Ranked among Top 50 Private Engineering Institutes in India (2025)</li>
            <li>ISO 9001:2025 Certified for Quality Management</li>
            <li>Member of Association of Indian Universities (AIU)</li>
          </ul>
        </div>
      )
    },
    {
      title: "🏫 Campus Facilities",
      content: (
        <div className="inner-content">
          <p className="subheading"><strong>Our state-of-the-art campus provides:</strong></p>
          <ul className="bullet-list">
            <li>Wi-Fi enabled smart classrooms and labs</li>
            <li>Central library with over 50,000 books and e-resources</li>
            <li>Hostel accommodation for boys and girls</li>
            <li>Sports complex with indoor and outdoor facilities</li>
            <li>Health center with 24/7 medical support</li>
            <li>Incubation center for startups and innovation</li>
          </ul>
        </div>
      )
    },
    {
      title: "👨‍🏫 Faculty & Research",
      content: (
        <div className="inner-content">
          <p className="subheading"><strong>Our faculty and research highlights:</strong></p>
          <ul className="bullet-list">
            <li>85+ full-time faculty members with PhD qualifications</li>
            <li>Student-to-faculty ratio of 15:1 for personalized attention</li>
            <li>Research collaborations with international universities</li>
            <li>Funded research projects from DST, CSIR, and private sectors</li>
            <li>Regular publication in Scopus and Web of Science indexed journals</li>
          </ul>
        </div>
      )
    }
  ];

  return (
    <div className="page-wrapper">
      <div className="main-container">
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
                <span className="trigger-title">{section.title}</span>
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

        {/* Footer Note */}
        <div className="page-footer">
          <p>For more details, please visit the official website or contact the administrative office.</p>
          <p>© ATC Institute of Technology | All information as per regulatory guidelines</p>
        </div>
      </div>
    </div>
  );
};

export default Mandatory;