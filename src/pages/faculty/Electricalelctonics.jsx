import React from "react";
import "../../css/Faculty.css";

const facultyData = [
  { id: 7, initials: "BN", name: "Basanta Nahak", role: "Lecturer", dept: "Electrical & Electronics Engineering", skill: "M TECH", image: "/staff-image/Basanta .jpeg" }
];

const Electricalelctonics = () => {
  return (
    <div className="faculty-page">
      <section className="faculty-hero">
        <h1>Electrical & Electronics Engineering</h1>
        <p>Meet our Electricalelctonics Faculty</p>
        <div className="underline"></div>
      </section>

      <div className="faculty-grid">
        {facultyData.map((f) => (
          <div className="faculty-card" key={f.id}>
            <div className="avatar">
              {f.image ? (
                <img src={f.image} alt={f.name}
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.parentNode.textContent = f.initials;
                  }}
                />
              ) : f.initials}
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

export default Electricalelctonics;