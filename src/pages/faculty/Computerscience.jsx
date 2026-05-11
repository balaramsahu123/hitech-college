import React from "react";
import "../../css/Faculty.css";

const facultyData = [
  {
    id: 9,
    initials: "SP",
    name: "Sai Panda",
    role: "Lecturer",
    dept: "Computer Science Engineering",
    skill: "B TECH",
    image: "/assets/faculty/sai.jpg"
  },

  {
    id: 15,
    initials: "AK",
    name: "Ajay Kumar",
    role: "Lecturer",
    dept: "Computer Science Engineering",
    skill: "B TECH",
    image: "/assets/faculty/ajay.jpg"
  },

  {
    id: 16,
    initials: "NP",
    name: "Naresh Parihar",
    role: "Lecturer",
    dept: "Computer Science Engineering",
    skill: "B TECH",
    image: "/assets/faculty/naresh.jpg"
  },

  {
    id: 31,
    initials: "AD",
    name: "Anupama Dewan",
    role: "Lecturer",
    dept: "Computer Science Engineering",
    skill: "B TECH",
    image: "/staff-image/Anupama.jpeg"
  },

  {
    id: 32,
    initials: "PS",
    name: "Pratikhya Satapathy",
    role: "Lecturer",
    dept: "Computer Science Engineering",
    skill: "B TECH",
    image: "/assets/faculty/pratikhya.jpg"
  },

  // NEW FACULTY
  {
    id: 33,
    initials: "KS",
    name: "K Sravani",
    role: "Lecturer",
    dept: "Computer Science Engineering",
    skill: "B TECH",
    image: "/staff-image/sravani.jpeg"
  }
];

const Computerscience = () => {
  return (
    <div className="faculty-page">

      <section className="faculty-hero">
        <h1>Computer Science Engineering</h1>

        <p>Meet our CSE Faculty</p>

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

export default Computerscience;