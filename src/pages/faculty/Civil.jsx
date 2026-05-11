import React from "react";
import "../../css/Faculty.css";

const facultyData = [
  {
    id: 3,
    initials: "KJ",
    name: "Krushn Jena",
    role: "Lecturer",
    dept: "Civil Engineering",
    skill: "B TECH",
    image: "/assets/faculty/krushn.jpg"
  },

  {
    id: 14,
    initials: "MM",
    name: "Monalisha Mahanta",
    role: "Lecturer",
    dept: "Civil Engineering",
    skill: "B TECH",
    image: "/assets/faculty/monalisha.jpg"
  },

  {
    id: 20,
    initials: "AJ",
    name: "A Jayalaxmi",
    role: "Lecturer",
    dept: "Civil Engineering",
    skill: "B TECH",
    image: "/assets/faculty/jayalaxmi.jpg"
  },

  {
    id: 22,
    initials: "AK",
    name: "A Kumar",
    role: "Lecturer",
    dept: "Civil Engineering",
    skill: "B TECH",
    image: "/assets/faculty/akumar.jpg"
  },

  {
    id: 23,
    initials: "SM",
    name: "Smita Monalisha",
    role: "Lecturer",
    dept: "Civil Engineering",
    skill: "B TECH",
    image: "/assets/faculty/smita.jpg"
  },

  {
    id: 33,
    initials: "SS",
    name: "Shalini Sahu",
    role: "Lecturer",
    dept: "Civil Engineering",
    skill: "B TECH",
    image: "/staff-image/Shalini .jpeg"
  },

  {
    id: 34,
    initials: "SM",
    name: "Sukanti Muduli",
    role: "Lecturer",
    dept: "Civil Engineering",
    skill: "B TECH",
    image: "/staff-image/sukanti.jpeg"
  },

  // NEW FACULTY
  {
    id: 35,
    initials: "TP",
    name: "Tanmayee Pattnaik",
    role: "Lecturer",
    dept: "Civil Engineering",
    skill: "B TECH",
    image: "/staff-image/tanmayee.jpeg"
  }
];

const Civil = () => {
  return (
    <div className="faculty-page">

      <section className="faculty-hero">
        <h1>Civil Engineering</h1>

        <p>Meet our Civil Department Faculty</p>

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

export default Civil;