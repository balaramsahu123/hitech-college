import React from "react";
import "../../css/Faculty.css";

const facultyData = [
  {
    id: 18,
    initials: "SB",
    name: "Sharmistha Bohidar",
    role: "Lecturer",
    dept: "AE&IE",
    skill: "B TECH",
    image: "/assets/faculty/sharmistha.jpg"
  },

  // NEW FACULTY
  {
    id: 19,
    initials: "SC",
    name: "Sunil Chadria",
    role: "Lecturer",
    dept: "AE&IE",
    skill: "B TECH",
    image: "/staff-image/sunil.jpeg"
  }
];

const AEIE = () => {
  return (
    <div className="faculty-page">

      <section className="faculty-hero">
        <h1>AE & IE</h1>

        <p>Meet our AE&IE Faculty</p>

        <div className="underline"></div>
      </section>

      <div className="faculty-grid">
        {facultyData.map((f) => (
          <div className="faculty-card" key={f.id}>

            <div className="avatar">
              {f.image ? (
                <img
                  src={f.image}
                  alt={f.name}
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.parentNode.textContent = f.initials;
                  }}
                />
              ) : (
                f.initials
              )}
            </div>

            <h3>{f.name}</h3>

            <span className="role">{f.role}</span>

            <p className="dept">{f.dept}</p>

            <p className="skill">{f.skill}</p>

          </div>
        ))}
      </div>
    </div>
  );
};

export default AEIE;