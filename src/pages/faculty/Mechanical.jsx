import React from "react";
import "../../css/Faculty.css";

const facultyData = [
  { id: 28, initials: "AP", name: "Alokmaya Panigrahi", role: "HOD", dept: "Mechanical Engineering", skill: "B TECH", image: "/assets/faculty/alokmaya.jpg" },
  { id: 2, initials: "SA", name: "Salintpu Achary", role: "Assistant Professor", dept: "Mechanical Engineering", skill: "B TECH", image: "/assets/faculty/salintpu.jpg" },
  { id: 24, initials: "SP", name: "Sujit Panda", role: "Lecturer", dept: "Mechanical Engineering", skill: "B TECH", image: "/assets/faculty/sujit.jpg" },
  { id: 30, initials: "SP", name: "Shyama Prasad Patra", role: "Lecturer", dept: "Mechanical Engineering", skill: "B TECH", image: "/staff-image/Shyam.jpeg" }
];

const Mechanical = () => {
  return (
    <div className="faculty-page">
      <section className="faculty-hero">
        <h1>Mechanical Engineering</h1>
        <p>Meet our Mechanical Department Faculty</p>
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

export default Mechanical;