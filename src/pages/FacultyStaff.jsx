import React, { useState } from "react";
import "../css/FacultyStaff.css";

const facultyData = [
  { initials: "DK", name: "Dr. Rajesh Kumar", role: "Professor & HOD", dept: "Computer Science", skill: "AI & Machine Learning" },
  { initials: "DM", name: "Dr. Priya Menon", role: "Associate Professor", dept: "Computer Science", skill: "Data Science" },
  { initials: "DS", name: "Dr. Anil Sharma", role: "Professor & HOD", dept: "Electronics", skill: "VLSI Design" },
  { initials: "DP", name: "Dr. Sunita Patel", role: "Assistant Professor", dept: "Electronics", skill: "Signal Processing" },
  { initials: "DS", name: "Dr. Vikram Singh", role: "Professor & HOD", dept: "Mechanical", skill: "Thermodynamics" },
  { initials: "DJ", name: "Dr. Meera Joshi", role: "Professor & HOD", dept: "Civil", skill: "Structural Engineering" },
  { initials: "DG", name: "Dr. Ramesh Gupta", role: "Professor & Dean", dept: "Management", skill: "Strategic Management" },
  { initials: "PN", name: "Prof. Kavita Nair", role: "Assistant Professor", dept: "Computer Science", skill: "Cybersecurity" },
  { initials: "DR", name: "Dr. Suresh Reddy", role: "Associate Professor", dept: "Mechanical", skill: "Fluid Mechanics" },
];

const Faculty = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = facultyData.filter((item) => {
    return (
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.dept.toLowerCase().includes(search.toLowerCase())
    ) && (filter === "All" || item.dept === filter);
  });

  const departments = ["All", ...new Set(facultyData.map(f => f.dept))];

  return (
    <div className="faculty-page">

      {/* HERO */}
      <section className="faculty-hero">
        <h1>Faculty & Staff</h1>
        <p>Meet our distinguished faculty members and staff</p>
        <div className="underline"></div>
      </section>

      {/* SEARCH + FILTER */}
      <div className="faculty-controls">

        <input
          type="text"
          placeholder="Search by name or department..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setFilter(e.target.value)}>
          {departments.map((d, i) => (
            <option key={i}>{d}</option>
          ))}
        </select>

      </div>

      {/* CARDS */}
      <div className="faculty-grid">
        {filtered.map((f, i) => (
          <div className="faculty-card" key={i}>

            <div className="avatar">{f.initials}</div>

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

export default Faculty;