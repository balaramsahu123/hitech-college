import React from "react";
import "../../css/Faculty.css";

const boardData = [
  {
    id: 1,
    initials: "AR",
    name: "CA. N Ananda Rao",
    role: "Chairman",
    dept: "Board of Management",
    image: "/member-img/anand.jpeg.png"
  },
  {
    id: 2,
    initials: "DD",
    name: "Dr. Deepak Ranjan Dash",
    role: "Director",
    dept: "Board of Management",
    image: "/member-img/deepak.jpeg.png"
  },
  {
    id: 3,
    initials: "AD",
    name: "Smt. Amita Dash",
    role: "Board Member",
    dept: "Board of Management",
    image: "/member-img/Amita.jpeg.png"
  },
  {
    id: 4,
    initials: "AR",
    name: "Smt. Asha Rani",
    role: "Board Member",
    dept: "Board of Management",
    image: "/member-img/Asha.jpeg.png"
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