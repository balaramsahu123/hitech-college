import React from "react";
import "../../css/Faculty.css";

const adminData = [
  {
    id: 1,
    initials: "SP",
    name: "Shyama Prasad Patra",
    role: "Administrative Staff",
    dept: "Office Management",
    image: "/staff-image/Shyam.jpeg"
  },
  {
    id: 2,
    initials: "NP",
    name: "Nalini Kanta Prusti",
    role: "Administrative Staff",
    dept: "Office Management",
    image: "/staff-image/Nalini.jpeg"
  },
  {
    id: 3,
    initials: "AM",
    name: "Aruna Mishra",
    role: "Computer Operator",
    dept: "IT Support",
    image: "/assets/faculty/aruna.jpg"
  },
  {
    id: 4,
    initials: "SD",
    name: "Suchismita Dhanphul",
    role: "Library Incharge",
    dept: "Library Services",
    image: "/assets/faculty/suchismita.jpg"
  }
];

const Administration = () => {
  return (
    <div className="faculty-page">

      {/* HERO */}
      <section className="faculty-hero">
        <h1>Administration</h1>
        <p>Meet our Administrative Staff</p>
        <div className="underline"></div>
      </section>

      {/* ADMIN GRID */}
      <div className="faculty-grid">
        {adminData.map((f) => (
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

export default Administration;