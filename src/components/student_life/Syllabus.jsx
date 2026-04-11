import { useState } from "react";
import "./Syllabus.css";

const syllabusData = [
  {
    title: "B.Tech Computer Science",
    semesters: [
      { name: "Sem 1", pdf: "/pdfs/cse/sem1.pdf" },
      { name: "Sem 2", pdf: "/pdfs/cse/sem2.pdf" },
      { name: "Sem 3", pdf: "/pdfs/cse/sem3.pdf" },
      { name: "Sem 4", pdf: "/pdfs/cse/sem4.pdf" },
      { name: "Sem 5", pdf: "/pdfs/cse/sem5.pdf" },
      { name: "Sem 6", pdf: "/pdfs/cse/sem6.pdf" },
      { name: "Sem 7", pdf: "/pdfs/cse/sem7.pdf" },
      { name: "Sem 8", pdf: "/pdfs/cse/sem8.pdf" },
    ],
  },
  {
    title: "B.Tech Civil Engineering",
    semesters: [
      { name: "Sem 1", pdf: "/pdfs/civil/sem1.pdf" },
      { name: "Sem 2", pdf: "/pdfs/civil/sem2.pdf" },
      { name: "Sem 3", pdf: "/pdfs/civil/sem3.pdf" },
      { name: "Sem 4", pdf: "/pdfs/civil/sem4.pdf" },
      { name: "Sem 5", pdf: "/pdfs/civil/sem5.pdf" },
      { name: "Sem 6", pdf: "/pdfs/civil/sem6.pdf" },
      { name: "Sem 7", pdf: "/pdfs/civil/sem7.pdf" },
      { name: "Sem 8", pdf: "/pdfs/civil/sem8.pdf" },
    ],
  },
  {
    title: "B.Tech Mechanical Engineering",
    semesters: [
      { name: "Sem 1", pdf: "/pdfs/mech/sem1.pdf" },
      { name: "Sem 2", pdf: "/pdfs/mech/sem2.pdf" },
      { name: "Sem 3", pdf: "/pdfs/mech/sem3.pdf" },
      { name: "Sem 4", pdf: "/pdfs/mech/sem4.pdf" },
      { name: "Sem 5", pdf: "/pdfs/mech/sem5.pdf" },
      { name: "Sem 6", pdf: "/pdfs/mech/sem6.pdf" },
      { name: "Sem 7", pdf: "/pdfs/mech/sem7.pdf" },
      { name: "Sem 8", pdf: "/pdfs/mech/sem8.pdf" },
    ],
  },
  {
    title: "Diploma Engineering",
    semesters: [
      { name: "Sem 1", pdf: "/pdfs/diploma/sem1.pdf" },
      { name: "Sem 2", pdf: "/pdfs/diploma/sem2.pdf" },
      { name: "Sem 3", pdf: "/pdfs/diploma/sem3.pdf" },
      { name: "Sem 4", pdf: "/pdfs/diploma/sem4.pdf" },
      { name: "Sem 5", pdf: "/pdfs/diploma/sem5.pdf" },
      { name: "Sem 6", pdf: "/pdfs/diploma/sem6.pdf" },
    ],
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
            <span className={`arrow ${openIndex === index ? "open" : ""}`}>
              ⌄
            </span>
          </div>

          {/* CONTENT */}
          {openIndex === index && (
            <div className="syllabus-content">

              <div className="semester-grid">
                {dept.semesters.map((sem, i) => (
                  <a
                    key={i}
                    href={sem.pdf}
                    download
                    className="semester-card"
                  >
                    📄 {sem.name}
                  </a>
                ))}
              </div>

            </div>
          )}
        </div>
      ))}
    </section>
  );
};

export default Syllabus;