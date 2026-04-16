import React, { useState } from "react";
import "../css/Faculty.css";

const facultyData = [

  { id: 28, initials: "AP", name: "Alokmaya Panigrahi", role: "HOD", dept: "Mechanical Engineering", skill: "B TECH", image: "/assets/faculty/alokmaya.jpg" },

  { id: 2, initials: "SA", name: "Salintpu Achary", role: "Assistant Professor", dept: "Mechanical Engineering", skill: "B TECH", image: "/assets/faculty/salintpu.jpg" },

  { id: 1, initials: "SD", name: "Subhasri Dash", role: "Lecturer", dept: "Electrical Engineering", skill: "B TECH", image: "/assets/faculty/subhasri.jpg" },
  { id: 3, initials: "KJ", name: "Krushn Jena", role: "Lecturer", dept: "Civil Engineering", skill: "B TECH", image: "/assets/faculty/krushn.jpg" },
  { id: 4, initials: "ST", name: "Siba Hari Thapa", role: "Lecturer", dept: "Electrical Engineering", skill: "B TECH", image: "/assets/faculty/siba.jpg" },
  { id: 5, initials: "BB", name: "Barsha Rani Bhanja", role: "Lecturer", dept: "Mathematics", skill: "PG (Math)", image: "/assets/faculty/barsha.jpg" },
  { id: 6, initials: "YM", name: "Y Madhuri", role: "Lecturer", dept: "English", skill: "PG (English)", image: "/assets/faculty/madhuri.jpg" },
  { id: 7, initials: "BN", name: "Basanta Nahak", role: "Lecturer", dept: "Electrical & Electronics Engineering", skill: "M TECH", image: "/staff-image/Basanta .jpeg" },
  { id: 8, initials: "SP", name: "Sasmita Panigrahi", role: "Lecturer", dept: "Electronics Engineering", skill: "B TECH", image: "/assets/faculty/sasmita.jpg" },
  { id: 9, initials: "SP", name: "Sai Panda", role: "Lecturer", dept: "Computer Science Engineering", skill: "B TECH", image: "/assets/faculty/sai.jpg" },
  { id: 10, initials: "AK", name: "Alokram Khadanga", role: "Lecturer", dept: "E&TC", skill: "B TECH", image: "/assets/faculty/alokram.jpg" },
  { id: 11, initials: "SS", name: "Sukant Sahu", role: "Lecturer", dept: "Electrical Engineering", skill: "B TECH", image: "/assets/faculty/sukant.jpg" },
  { id: 12, initials: "SS", name: "Sumitra Sahu", role: "Lecturer", dept: "Electronics Engineering", skill: "B TECH", image: "/assets/faculty/sumitra.jpg" },
  { id: 13, initials: "JT", name: "Jagannath Tripathy", role: "Lecturer", dept: "Physics", skill: "PG (Physics)", image: "/assets/faculty/jagannath.jpg" },
  { id: 14, initials: "MM", name: "Monalisha Mahanta", role: "Lecturer", dept: "Civil Engineering", skill: "B TECH", image: "/assets/faculty/monalisha.jpg" },
  { id: 15, initials: "AK", name: "Ajay Kumar", role: "Lecturer", dept: "Computer Science Engineering", skill: "B TECH", image: "/assets/faculty/ajay.jpg" },
  { id: 16, initials: "NP", name: "Naresh Parihar", role: "Lecturer", dept: "Computer Science Engineering", skill: "B TECH", image: "/assets/faculty/naresh.jpg" },
  { id: 17, initials: "AP", name: "Alok Panda", role: "Lecturer", dept: "Electrical Engineering", skill: "B TECH", image: "/assets/faculty/alokpanda.jpg" },
  { id: 18, initials: "SB", name: "Sharmistha Bohidar", role: "Lecturer", dept: "AE&IE", skill: "B TECH", image: "/assets/faculty/sharmistha.jpg" },
  { id: 19, initials: "BS", name: "Bishnu Sahu", role: "Lecturer", dept: "Electrical Engineering", skill: "B TECH", image: "/assets/faculty/bishnu.jpg" },
  { id: 20, initials: "AJ", name: "A Jayalaxmi", role: "Lecturer", dept: "Civil Engineering", skill: "B TECH", image: "/assets/faculty/jayalaxmi.jpg" },
  { id: 21, initials: "SB", name: "Soumya Bissoyi", role: "Lecturer", dept: "Chemistry", skill: "PG (Chemistry)", image: "/assets/faculty/soumya.jpg" },
  { id: 22, initials: "AK", name: "A Kumar", role: "Lecturer", dept: "Civil Engineering", skill: "B TECH", image: "/assets/faculty/akumar.jpg" },
  { id: 23, initials: "SM", name: "Smita Monalisha", role: "Lecturer", dept: "Civil Engineering", skill: "B TECH", image: "/assets/faculty/smita.jpg" },
  { id: 24, initials: "SP", name: "Sujit Panda", role: "Lecturer", dept: "Mechanical Engineering", skill: "B TECH", image: "/assets/faculty/sujit.jpg" },
  { id: 25, initials: "MD", name: "Mohaprasad Dash", role: "Lecturer", dept: "E&TC", skill: "B TECH", image: "/assets/faculty/mohaprasad.jpg" },
  { id: 26, initials: "SG", name: "Sidharth Goutam", role: "Lecturer", dept: "E&TC", skill: "B TECH", image: "/assets/faculty/sidharth.jpg" },
  { id: 27, initials: "DT", name: "Dinesh Tanti", role: "Lecturer", dept: "E&TC", skill: "B TECH", image: "/assets/faculty/dinesh.jpg" },
  { id: 29, initials: "NP", name: "Nalini Kanta Prusti", role: "Lecturer", dept: "Electrical Engineering", skill: "B TECH", image: "/staff-image/Nalini.jpeg" },
  { id: 30, initials: "SP", name: "Shyama Prasad Patra", role: "Lecturer", dept: "Mechanical Engineering", skill: "B TECH", image: "/staff-image/Shyam.jpeg" },
  { id: 31, initials: "AD", name: "Anupama Dewan", role: "Lecturer", dept: "Computer Science Engineering", skill: "B TECH", image: "/staff-image/Anupama.jpeg" },
  { id: 32, initials: "PS", name: "Pratikhya Satapathy", role: "Lecturer", dept: "Computer Science Engineering", skill: "B TECH", image: "/assets/faculty/pratikhya.jpg" },
  { id: 33, initials: "SS", name: "Shalini Sahu", role: "Lecturer", dept: "Civil Engineering", skill: "B TECH", image: "/staff-image/Shalini .jpeg" },
  { id: 34, initials: "SM", name: "Sukanti Muduli", role: "Lecturer", dept: "Civil Engineering", skill: "B TECH", image: "/staff-image/sukanti.jpeg" }

];

const Faculty = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = facultyData.filter((item) => {
    return (
      (item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.dept.toLowerCase().includes(search.toLowerCase())) &&
      (filter === "All" || item.dept === filter)
    );
  });

  const departments = ["All", ...new Set(facultyData.map(f => f.dept))];

  return (
    <div className="faculty-page">

      <section className="faculty-hero">
        <h1>Faculty & Staff</h1>
        <p>Meet our distinguished faculty members and staff</p>
        <div className="underline"></div>
      </section>

      <div className="faculty-controls">
        <input
          type="text"
          placeholder="Search by name or department..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          {departments.map((d, i) => (
            <option key={i}>{d}</option>
          ))}
        </select>
      </div>

      {/* PRINCIPAL + VP */}
      <div className="top-faculty">
        <div className="faculty-card">
          <div className="avatar">PR</div>
          <h3>Dr. Principal Name</h3>
          <span className="role">Principal</span>
          <p className="dept">Qualification: PhD</p>
          <p className="skill">
            "Our institution is committed to excellence in education and holistic student development."
          </p>
        </div>

        <div className="faculty-card">
          <div className="avatar">AP</div>
          <h3>Alokmaya Panigrahi</h3>
          <span className="role">Vice Principal</span>
          <p className="dept">B.Tech, NIT Rourkela</p>
          <p className="skill">Mechanical Engineering</p>
          <p className="skill">
            "We focus on academic excellence, coordination, and student growth."
          </p>
        </div>
      </div>
{/* ADMIN */}
<div className="faculty-hero" style={{ padding: "40px 20px" }}>
  <h2>Administration</h2>
  <div className="underline"></div>
</div>

<div className="faculty-grid">
  <div className="faculty-card">
    <div className="avatar">
      <img
        src="/staff-image/Shyam.jpeg"
        alt="Shyama Prasad Patra"
        onError={(e) => {
          e.target.style.display = "none";
          e.target.parentNode.textContent = "AS";
        }}
      />
    </div>
    <h3>Shyama Prasad Patra</h3>
    <span className="role">Administrative Staff</span>
    <p className="dept">Office Management</p>
  </div>

  <div className="faculty-card">
    <div className="avatar">
      <img
        src="/staff-image/Nalini.jpeg"
        alt="Nalini kanta prusti"
        onError={(e) => {
          e.target.style.display = "none";
          e.target.parentNode.textContent = "AS";
        }}
      />
    </div>
    <h3>Nalini kanta prusti</h3>
    <span className="role">Administrative Staff</span>
    <p className="dept">Office Management</p>
  </div>

  <div className="faculty-card">
    <div className="avatar">
      <img
        src="/assets/faculty/aruna.jpg"
        alt="Aruna Mishra"
        onError={(e) => {
          e.target.style.display = "none";
          e.target.parentNode.textContent = "CO";
        }}
      />
    </div>
    <h3>Aruna Mishra</h3>
    <span className="role">Computer Operator</span>
    <p className="dept">IT Support</p>
  </div>

  <div className="faculty-card">
    <div className="avatar">
      <img
        src="/assets/faculty/suchismita.jpg"
        alt="Suchismita Dhanphul"
        onError={(e) => {
          e.target.style.display = "none";
          e.target.parentNode.textContent = "LI";
        }}
      />
    </div>
    <h3>Suchismita Dhanphul</h3>
    <span className="role">Library Incharge</span>
    <p className="dept">Library Services</p>
  </div>
</div>
{/* 📘 FACULTY HANDBOOK */}
<div className="faculty-hero" style={{ padding: "40px 20px" }}>
  <h2>Faculty Handbook</h2>
  <div className="underline"></div>
</div>

<div className="faculty-grid">
  <div className="faculty-card" style={{ maxWidth: "500px", margin: "auto" }}>
    <div className="avatar">📘</div>
    <h3>Faculty Handbook</h3>
    <span className="role">Guidelines & Policies</span>
    <p className="dept">
      Hi-Tech Institute of Information & Technology
    </p>
    <p className="skill">
      View complete handbook including roles, responsibilities, policies, and academic guidelines.
    </p>

    <a
      href="/handbook_pdf/FACULTY-HANDBOOK.pdf"
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "inline-block",
        marginTop: "5px",
        padding: "5px 10px",
        background: "#007bff",
        color: "#fff",
        borderRadius: "8px",
        textDecoration: "none"
      }}
    >
      📥 View / Download Handbook
    </a>
  </div>
</div>
      {/* ✅ FACULTY SECTION ADDED */}
      <div className="faculty-hero" style={{ padding: "40px 20px" }}>
        <h2>Faculty Members</h2>
        <div className="underline"></div>
      </div>

      <div className="faculty-grid">
        {filtered.map((f) => (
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

export default Faculty;