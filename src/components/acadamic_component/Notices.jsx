import { useState } from "react";
import "./Notices.css";

const noticesData = [
  {
    tag: "Exam",
    title: "End Semester Examination Schedule Released",
    date: "Apr 8, 2026",
    description: "Detailed exam schedule for all semesters is now available.",
    file: "/files/exam-schedule.pdf",
  },
  {
    tag: "Admission",
    title: "Admission Open for Academic Year 2026-27",
    date: "Apr 5, 2026",
    description: "Apply online for UG & PG courses before last date.",
    file: "/files/admission-form.pdf",
  },
  {
    tag: "Event",
    title: "Workshop on AI & Machine Learning",
    date: "Apr 2, 2026",
    description: "Join hands-on workshop conducted by industry experts.",
    file: "/files/ai-workshop.pdf",
  },
];

const Notices = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleNotice = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="notice-section">
      <h2>Notices & Announcements</h2>

      {noticesData.map((item, index) => (
        <div key={index} className="notice-card">
          
          {/* Header */}
          <div className="notice-header" onClick={() => toggleNotice(index)}>
            <span className="tag">{item.tag}</span>

            <div className="notice-content">
              <h4>{item.title}</h4>
              <p>{item.date}</p>
            </div>

            <span className="arrow">
              {activeIndex === index ? "▲" : "▼"}
            </span>
          </div>

          {/* Expanded Content */}
          {activeIndex === index && (
            <div className="notice-body">
              <p>{item.description}</p>

              <a
                href={item.file}
                className="download-btn"
                download
              >
                Download Notice
              </a>
            </div>
          )}
        </div>
      ))}
    </section>
  );
};

export default Notices;