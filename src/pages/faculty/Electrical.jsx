import React from "react";
import "../../css/Faculty.css";

const facultyData = [
  { id: 1, initials: "SD", name: "Subhasri Dash", role: "Lecturer", dept: "Electrical Engineering", skill: "B TECH", image: "/assets/faculty/subhasri.jpg" },
  { id: 4, initials: "ST", name: "Siba Hari Thapa", role: "Lecturer", dept: "Electrical Engineering", skill: "B TECH", image: "/assets/faculty/siba.jpg" },
  { id: 11, initials: "SS", name: "Sukant Sahu", role: "Lecturer", dept: "Electrical Engineering", skill: "B TECH", image: "/assets/faculty/sukant.jpg" },
  { id: 17, initials: "AP", name: "Alok Panda", role: "Lecturer", dept: "Electrical Engineering", skill: "B TECH", image: "/assets/faculty/alokpanda.jpg" },
  { id: 19, initials: "BS", name: "Bishnu Sahu", role: "Lecturer", dept: "Electrical Engineering", skill: "B TECH", image: "/assets/faculty/bishnu.jpg" },
  { id: 29, initials: "NP", name: "Nalini Kanta Prusti", role: "Lecturer", dept: "Electrical Engineering", skill: "B TECH", image: "/staff-image/Nalini.jpeg" }
];

const Electrical = () => {
  return (
    <div className="faculty-page">
      <section className="faculty-hero">
        <h1>Electrical Engineering</h1>
        <p>Meet our Electrical Faculty</p>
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

export default Electrical;