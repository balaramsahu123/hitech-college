import { useState } from "react";
import "./Syllabus.css";
import { FaDownload } from "react-icons/fa";

const syllabusData = [
  {
    title: "B.Tech Computer Science",
    pdf: "/Acadamic_pdf/Final Syllabus Edited.pdf",
  },
  {
    title: "B.Tech Civil Engineering",
    pdf: "/Acadamic_pdf/Final Syllabus Edited.pdf",
  },
  {
    title: "B.Tech Mechanical Engineering",
    pdf: "/Acadamic_pdf/Final Syllabus Edited.pdf",
  },
  {
    title: "Diploma Engineering",
    pdf: "/Acadamic_pdf/Final Syllabus Edited.pdf",
  },
];

const Syllabus = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="syllabus-section">
      <h2>Syllabus</h2>

      {syllabusData.map((dept, index) => (
        <div key={index} className="syllabus-card">

          {/* HEADER */}
          <div className="syllabus-header" onClick={() => toggle(index)}>
            <h4>{dept.title}</h4>

            <div className="header-actions">
              {/* DOWNLOAD ICON */}
              <a
                href={dept.pdf}
                download
                className="icon-download"
                onClick={(e) => e.stopPropagation()}
              >
                <FaDownload />
              </a>

              {/* ARROW */}
              <span className={`arrow ${openIndex === index ? "open" : ""}`}>
                ⌄
              </span>
            </div>
          </div>

          {/* OPTIONAL CONTENT */}
          {openIndex === index && (
            <div className="syllabus-content">
              <p>Click download icon to get full syllabus PDF.</p>
            </div>
          )}
        </div>
      ))}
    </section>
  );
};

export default Syllabus;