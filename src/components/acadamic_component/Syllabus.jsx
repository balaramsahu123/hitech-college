import { useState } from "react";
import "./Syllabus.css";
import { FaDownload, FaBook, FaFilePdf, FaLink } from "react-icons/fa";

const syllabusData = [
  {
    title: "B.Tech Computer Science Engineering",
    pdf: "/Acadamic_pdf/Final Syllabus Edited.pdf",
    description: "The B.Tech Computer Science Engineering program focuses on programming, algorithms, data structures, operating systems, databases, computer networks, software engineering, and artificial intelligence. Students gain hands-on experience with modern programming languages and development tools.",
    subjects: ["Programming Fundamentals", "Data Structures & Algorithms", "Database Management Systems", "Operating Systems", "Computer Networks", "Software Engineering", "Web Development", "Artificial Intelligence"]
  },
  {
    title: "B.Tech Civil Engineering",
    pdf: "/Acadamic_pdf/Final Syllabus Edited.pdf",
    description: "B.Tech Civil Engineering covers construction technology, structural analysis, geotechnical engineering, transportation engineering, environmental engineering, and surveying. Students learn to design and construct buildings, bridges, roads, dams, and other infrastructure projects.",
    subjects: ["Engineering Mechanics", "Structural Analysis", "Geotechnical Engineering", "Transportation Engineering", "Environmental Engineering", "Construction Management", "Surveying", "Hydrology"]
  },
  {
    title: "B.Tech Electrical Engineering",
    pdf: "/Acadamic_pdf/Electrical_Syllabus.pdf",
    description: "The B.Tech Electrical Engineering program deals with power systems, electrical machines, control systems, renewable energy, power electronics, and circuit analysis. Students learn about generation, transmission, distribution, and utilization of electrical energy.",
    subjects: ["Circuit Theory", "Electrical Machines", "Power Systems", "Control Systems", "Power Electronics", "Renewable Energy Systems", "Digital Electronics", "Microcontrollers"]
  },
  {
    title: "B.Tech Mechanical Engineering",
    pdf: "/Acadamic_pdf/Final Syllabus Edited.pdf",
    description: "B.Tech Mechanical Engineering encompasses thermodynamics, fluid mechanics, manufacturing processes, machine design, heat transfer, robotics, and automobile engineering. Students learn to design, analyze, and manufacture mechanical systems and components.",
    subjects: ["Thermodynamics", "Fluid Mechanics", "Manufacturing Processes", "Machine Design", "Heat & Mass Transfer", "Robotics", "Automobile Engineering", "CAD/CAM"]
  },
  {
    title: "Diploma Engineering",
    pdf: "/Acadamic_pdf/Diploma_Syllabus.pdf",
    description: "The Diploma in Engineering program provides foundational knowledge in engineering principles, workshop practices, engineering drawing, basic mathematics, and applied sciences. This program prepares students for technical roles in various industries.",
    subjects: ["Engineering Mathematics", "Engineering Physics", "Engineering Drawing", "Workshop Technology", "Basic Electronics", "Computer Fundamentals", "Communication Skills", "Environmental Studies"]
  }
];

const Syllabus = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="syllabus-section">
      <div className="syllabus-header-main">
        <h2>📚 Program Syllabus</h2>
        <p>Download detailed syllabus PDFs for all engineering programs</p>
      </div>

      <div className="syllabus-container">
        {syllabusData.map((dept, index) => (
          <div key={index} className="syllabus-card">
            {/* HEADER */}
            <div className="syllabus-header" onClick={() => toggle(index)}>
              <div className="header-title">
                <FaBook className="book-icon" />
                <h4>{dept.title}</h4>
              </div>
              <div className="header-actions">
                {/* DOWNLOAD ICON */}
                {dept.pdf ? (
                  <a
                    href={dept.pdf}
                    download
                    className="icon-download"
                    onClick={(e) => e.stopPropagation()}
                    title="Download Syllabus PDF"
                  >
                    <FaDownload />
                    <span className="download-text">PDF</span>
                  </a>
                ) : (
                  <span className="icon-download disabled" title="PDF coming soon">
                    <FaDownload />
                    <span className="download-text">Soon</span>
                  </span>
                )}
                {/* ARROW */}
                <span className={`arrow ${openIndex === index ? "open" : ""}`}>
                  ⌄
                </span>
              </div>
            </div>

            {/* DROPDOWN CONTENT */}
            {openIndex === index && (
              <div className="syllabus-dropdown-content">
                <div className="syllabus-description">
                  <p>{dept.description}</p>
                </div>

                {/* <div className="syllabus-subjects">
                  <h5>📖 Core Subjects Covered:</h5>
                  <div className="subjects-grid">
                    {dept.subjects.map((subject, idx) => (
                      <span key={idx} className="subject-tag">
                        {subject}
                      </span>
                    ))}
                  </div>
                </div> */}

                <div className="syllabus-download-area">
                  <div className="download-info">
                    <FaFilePdf className="pdf-icon" />
                    <div className="download-text-content">
                      <strong>Complete Syllabus Document</strong>
                      <span>PDF Format • Updated for Academic Year 2024-26</span>
                    </div>
                  </div>
                  {dept.pdf ? (
                    <a href={dept.pdf} download className="download-button">
                      <FaDownload /> Download Full Syllabus
                    </a>
                  ) : (
                    <button className="download-button disabled" disabled>
                      <FaDownload /> Coming Soon
                    </button>
                  )}
                </div>

                <div className="syllabus-footer-note">
                  <FaLink className="link-icon" />
                  <span>For any clarification, contact the academic department</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="syllabus-footer">
        <p>📌 All syllabus documents are in PDF format. Last updated: May 2026</p>
      </div>
    </section>
  );
};

export default Syllabus;