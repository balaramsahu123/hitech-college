import React, { useState } from "react";
import './HandBookTab.css';
import { FaBookOpen, FaFileAlt, FaDownload, FaEye, FaTimes, FaInfoCircle, FaRegFilePdf, FaGraduationCap, FaUserGraduate, FaClipboardList, FaCalendarCheck, FaChartLine, FaGavel, FaBuilding, FaBook, FaHandsHelping, FaFutbol, FaChevronDown, FaChevronUp } from "react-icons/fa";

const HandbookTab = () => {
  const [selectedPdf, setSelectedPdf] = useState(null);
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const [openSections, setOpenSections] = useState({});

  const toggleSection = (index) => {
    setOpenSections(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const academicGuidelines = [
    {
      title: "Academic Programs",
      icon: <FaUserGraduate />,
      content: "The Hi Tech Institute of Information & Technology offers a range of undergraduate, postgraduate, and diploma programs designed to provide students with strong academic knowledge and practical skills required for professional careers.\n\nUndergraduate Programs:\n• Bachelor in Engineering (Specializations: Mechanical Engineering, Electrical Engineering, Computer Science Engineering, Civil Engineering)\n\nDiploma Programs:\n• Diploma in Engineering (Specializations: Applied Electronics and Instrumentation Engineering, Mechanical Engineering, Electrical Engineering, Computer Science Engineering, Civil Engineering)\n\nThese programs are conducted in accordance with the guidelines and curriculum prescribed by the respective regulatory bodies and affiliating universities."
    },
    {
      title: "Admission Rules",
      icon: <FaClipboardList />,
      content: "Admission to the institution is based on the eligibility criteria prescribed by the affiliating university and regulatory authorities.\n\nStudents must submit all required documents during admission and complete the registration process within the specified time."
    },
    {
      title: "Academic Regulations",
      icon: <FaBookOpen />,
      content: "Students are required to:\n• Attend all classes regularly\n• Complete assignments and projects on time\n• Appear for internal and university examinations\n• Follow the academic calendar of the institution"
    },
    {
      title: "Attendance Policy",
      icon: <FaCalendarCheck />,
      content: "Regular attendance is mandatory for all students.\n\n• Minimum 75% attendance is required to appear in university examinations\n• Students with insufficient attendance may not be allowed to appear for the final examination as per university rules"
    },
    {
      title: "Examination and Evaluation",
      icon: <FaChartLine />,
      content: "Student performance is evaluated through:\n• Internal assessments\n• Assignments and presentations\n• Practical examinations\n• Semester-end university examinations\n\nStudents must follow all examination rules and avoid unfair practices."
    },
    {
      title: "Code of Conduct",
      icon: <FaGavel />,
      content: "Students must maintain discipline and follow institutional rules. They are expected to:\n• Respect faculty members, staff, and fellow students\n• Maintain academic integrity\n• Avoid any form of harassment or misconduct\n• Follow dress code and campus regulations"
    },
    {
      title: "Anti-Ragging Policy",
      icon: <FaGavel />,
      content: "The institution strictly prohibits ragging in any form.\n\nAny student found involved in ragging will face strict disciplinary action according to government and university regulations.\n\nStudents are encouraged to report ragging incidents immediately to the authorities."
    },
    {
      title: "Campus Facilities",
      icon: <FaBuilding />,
      content: "The institution provides the following facilities for students:\n• Well-equipped classrooms\n• Computer laboratories\n• Library and reading room\n• Internet and Wi-Fi facilities\n• Sports and recreational activities\n• Seminar and conference halls"
    },
    {
      title: "Library Rules",
      icon: <FaBook />,
      content: "Students must follow library regulations:\n• Maintain silence in the library\n• Return borrowed books within the due date\n• Handle books and materials carefully\n• Library cards must be produced when borrowing books"
    },
    {
      title: "Student Support Services",
      icon: <FaHandsHelping />,
      content: "The institution provides various support services such as:\n• Academic counseling\n• Career guidance\n• Placement assistance\n• Mentoring system\n• Grievance redressal mechanism"
    },
    {
      title: "Extracurricular Activities",
      icon: <FaFutbol />,
      content: "Students are encouraged to participate in:\n• Cultural programs\n• Sports activities\n• Technical events\n• Seminars and workshops\n• Community service activities"
    }
  ];

  const studentHandbook = {
    title: "Student Handbook 2026-27",
    description: "Complete guide to academic policies, institutional rules, and student responsibilities",
    link: "/handbook_pdf/studenthandbook.pdf",
    size: "4.2 MB",
    sections: [
      {
        title: "Preface",
        content: "The Student Handbook of the Hi Tech Institute of Information & Technology provides essential information about academic policies, institutional rules, student responsibilities, and available support services. The purpose of this handbook is to help students understand the academic system, maintain discipline, and make the best use of the facilities and opportunities provided by the institution."
      },
      {
        title: "About the Institution",
        content: "The Hi Tech Institute of Information & Technology is committed to providing quality education in the fields of management and computer applications. The institution focuses on academic excellence, professional development, and skill enhancement to prepare students for successful careers. The institute promotes an environment that encourages learning, innovation, and ethical values."
      },
      {
        title: "Vision",
        content: "To become a center of excellence in professional education by nurturing knowledge, innovation, and leadership among students."
      },
      {
        title: "Mission",
        content: "• To provide high-quality education in management and technology.\n• To develop skilled professionals capable of meeting global challenges.\n• To promote research, creativity, and innovation among students.\n• To foster ethical values and social responsibility."
      }
    ]
  };

  const handleDownload = (link, title) => {
    const anchor = document.createElement('a');
    anchor.href = link;
    anchor.download = title.replace(/\s+/g, '_') + '.pdf';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleViewPdf = (link, title) => {
    setSelectedPdf({ link, title });
    setIsViewerOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeViewer = () => {
    setIsViewerOpen(false);
    setSelectedPdf(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="handbook-tab-wrapper">
      {/* STUDENT HANDBOOK SECTION */}
      <div className="handbook-student-card">
        <div className="handbook-card-header">
          <FaGraduationCap className="handbook-header-icon" />
          <h2 className="handbook-header-title">Student Handbook 2026-27</h2>
        </div>
        
        <div className="handbook-student-content">
          <div className="handbook-info-section">
            <div className="handbook-icon-large">
              <FaRegFilePdf />
            </div>
            <div className="handbook-description">
              <h3 className="handbook-description-title">{studentHandbook.title}</h3>
              <p className="handbook-description-text">{studentHandbook.description}</p>
              <div className="handbook-meta-info">
                <span>📅 Year: 2026-27</span>
              </div>
            </div>
          </div>

          <div className="handbook-sections-container">
            <h4 className="handbook-sections-title"><FaInfoCircle /> Quick Overview</h4>
            {studentHandbook.sections.map((section, idx) => (
              <div key={idx} className="handbook-section-item">
                <h5 className="handbook-section-heading">{section.title}</h5>
                <p className="handbook-section-content">{section.content}</p>
              </div>
            ))}
          </div>

          <div className="handbook-action-buttons">
            <button 
              className="handbook-view-btn"
              onClick={() => handleViewPdf(studentHandbook.link, studentHandbook.title)}
            >
              <FaEye /> View Online
            </button>
            <button 
              className="handbook-download-btn"
              onClick={() => handleDownload(studentHandbook.link, studentHandbook.title)}
            >
              <FaDownload /> Download PDF
            </button>
          </div>
        </div>
      </div>

      {/* ACADEMIC GUIDELINES SECTION */}
      <div className="handbook-exam-card">
        <div className="handbook-card-header">
          <FaBookOpen className="handbook-header-icon" />
          <h2 className="handbook-header-title">Academic Guidelines & Policies</h2>
        </div>
        <div className="handbook-exam-list">
          {academicGuidelines.map((guideline, index) => (
            <div key={index} className="handbook-exam-item">
              <div 
                className="handbook-exam-header"
                onClick={() => toggleSection(index)}
              >
                <div className="handbook-exam-info">
                  <div className="handbook-exam-icon">
                    {guideline.icon}
                  </div>
                  <div className="handbook-exam-details">
                    <h4 className="handbook-exam-title">{guideline.title}</h4>
                  </div>
                </div>
                <div className="handbook-toggle-icon">
                  {openSections[index] ? <FaChevronUp /> : <FaChevronDown />}
                </div>
              </div>
              <div className={`handbook-exam-content-wrapper ${openSections[index] ? 'open' : ''}`}>
                <div className="handbook-exam-content">
                  {guideline.content.split('\n').map((line, i) => (
                    <p key={i} className={line.startsWith('•') ? 'bullet-point' : ''}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PDF VIEWER MODAL */}
      {isViewerOpen && selectedPdf && (
        <div className="handbook-pdf-modal-overlay" onClick={closeViewer}>
          <div className="handbook-pdf-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="handbook-pdf-modal-header">
              <h3 className="handbook-pdf-modal-title">{selectedPdf.title}</h3>
              <button className="handbook-pdf-modal-close" onClick={closeViewer}>
                <FaTimes />
              </button>
            </div>
            <div className="handbook-pdf-viewer-container">
              <iframe
                src={`${selectedPdf.link}#toolbar=1&navpanes=1&scrollbar=1&view=FitH`}
                title={selectedPdf.title}
                className="handbook-pdf-iframe"
                frameBorder="0"
                width="100%"
                height="100%"
              ></iframe>
            </div>
            <div className="handbook-pdf-modal-footer">
              <button className="handbook-pdf-download-btn" onClick={() => handleDownload(selectedPdf.link, selectedPdf.title)}>
                <FaDownload /> Download PDF
              </button>
              <button className="handbook-pdf-close-btn" onClick={closeViewer}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HandbookTab;