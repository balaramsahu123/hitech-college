import React from "react";
import "../../css/Faculty.css";

const facultyData = [
  { id: 21, initials: "SB", name: "Soumya Bissoyi", role: "Lecturer", dept: "Chemistry", skill: "PG (Chemistry)", image: "/assets/faculty/soumya.jpg" }
];

const Chemistry = () => {
  return (
    <div className="faculty-page">
      <section className="faculty-hero">
        <h1>Chemistry</h1>
        <p>Meet our Chemistry Faculty</p>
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

export default Chemistry;