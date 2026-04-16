import React from "react";
import "../../css/Faculty.css";

const facultyData = [
  { id: 10, initials: "AK", name: "Alokram Khadanga", role: "Lecturer", dept: "E&TC", skill: "B TECH", image: "/assets/faculty/alokram.jpg" },
  { id: 25, initials: "MD", name: "Mohaprasad Dash", role: "Lecturer", dept: "E&TC", skill: "B TECH", image: "/assets/faculty/mohaprasad.jpg" },
  { id: 26, initials: "SG", name: "Sidharth Goutam", role: "Lecturer", dept: "E&TC", skill: "B TECH", image: "/assets/faculty/sidharth.jpg" },
  { id: 27, initials: "DT", name: "Dinesh Tanti", role: "Lecturer", dept: "E&TC", skill: "B TECH", image: "/assets/faculty/dinesh.jpg" }
];

const ETC = () => {
  return (
    <div className="faculty-page">
      <section className="faculty-hero">
        <h1>E&TC</h1>
        <p>Meet our ETC Faculty</p>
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

export default ETC;