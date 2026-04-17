import React from "react";
import "../../css/Faculty.css";

const boardData = [
  {
    id: 1,
    initials: "DR",
    name: "Dr. Deepak Ranjan Dash",
    role: "Principal ",
    dept: "Board of Management",
    image: ""   // add image if available
  },
  {
    id: 2,
    initials: "AP",
    name: "Alokmaya Panigrahi",
    role: "Vice Principal ",
    dept: "Board of Management",
    image: "/assets/faculty/alokmaya.jpg"
  },
  {
    id: 3,
    initials: "SM",
    name: "S. Member Name",
    role: "Board Member",
    dept: "Academic Council",
    image: ""
  },
  {
    id: 4,
    initials: "RM",
    name: "R. Member Name",
    role: "Board Member",
    dept: "Administration",
    image: ""
  }
];

const BoardMembers = () => {
  return (
    <div className="faculty-page">

      {/* HERO */}
      <section className="faculty-hero">
        <h1>Board Members</h1>
        <p>Meet our Board of Management</p>
        <div className="underline"></div>
      </section>

      {/* GRID */}
      <div className="faculty-grid">
        {boardData.map((f) => (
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
          </div>
        ))}
      </div>

    </div>
  );
};

export default BoardMembers;