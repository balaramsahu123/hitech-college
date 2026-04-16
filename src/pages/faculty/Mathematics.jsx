import React from "react";
import "../../css/Faculty.css";

const facultyData = [
  { id: 5, initials: "BB", name: "Barsha Rani Bhanja", role: "Lecturer", dept: "Mathematics", skill: "PG (Math)", image: "/assets/faculty/barsha.jpg" }
];

const Mathematics = () => {
  return (
    <div className="faculty-page">
      <section className="faculty-hero">
        <h1>Mathematics</h1>
        <p>Meet our Mathematics Faculty</p>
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

export default Mathematics;