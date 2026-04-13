import React, { useState } from "react";
import "../css/Faculty.css";

const facultyData = [
  { id: 1, initials: "SD", name: "Subhasri Dash", role: "Lecturer", dept: "Electrical Engineering", skill: "-", image: "/image/subhasri.jpg" },
  { id: 2, initials: "SA", name: "Salintpu Achary", role: "Assistant Professor", dept: "Mechanical Engineering", skill: "-", image: "/images/salintpu.jpg" },
  { id: 3, initials: "KJ", name: "Krushn Jena", role: "Lecturer", dept: "Civil Engineering", skill: "-", image: "/images/krushn.jpg" },
  { id: 4, initials: "ST", name: "Siba Hari Thapa", role: "Lecturer", dept: "Electrical Engineering", skill: "-", image: "/images/siba.jpg" },
  { id: 5, initials: "BB", name: "Barsha Rani Bhanja", role: "Lecturer", dept: "Mathematics", skill: "-", image: "/images/barsha.jpg" },
  { id: 6, initials: "YM", name: "Y Madhuri", role: "Lecturer", dept: "English", skill: "-", image: "/images/madhuri.jpg" },

  { id: 7, initials: "BN", name: "Basanta Nahak", role: "Lecturer", dept: "Electrical & Electronics", skill: "-", image: "/staff-image/Basanta .jpeg" },
  { id: 8, initials: "SP", name: "Sasmita Panigrahi", role: "Lecturer", dept: "Electronics Engineering", skill: "-", image: "/images/sasmita.jpg" },
  { id: 9, initials: "SP", name: "Sai Panda", role: "Lecturer", dept: "Computer Science", skill: "-", image: "/images/sai.jpg" },
  { id: 10, initials: "AK", name: "Alokram Khadanga", role: "Lecturer", dept: "E&TC", skill: "-", image: "/images/alokram.jpg" },
  { id: 11, initials: "SS", name: "Sukant Sahu", role: "Lecturer", dept: "Electrical Engineering", skill: "-", image: "/images/sukant.jpg" },
  { id: 12, initials: "SS", name: "Sumitra Sahu", role: "Lecturer", dept: "Electronics Engineering", skill: "-", image: "/images/sumitra.jpg" },
  { id: 13, initials: "JT", name: "Jagannath Tripathy", role: "Lecturer", dept: "Physics", skill: "-", image: "/images/jagannath.jpg" },
  { id: 14, initials: "MM", name: "Monalisha Mahanta", role: "Lecturer", dept: "Civil Engineering", skill: "-", image: "/images/monalisha.jpg" },
  { id: 15, initials: "AK", name: "Ajay Kumar", role: "Lecturer", dept: "Computer Science", skill: "-", image: "/images/ajay.jpg" },
  { id: 16, initials: "NP", name: "Naresh Parihar", role: "Lecturer", dept: "Computer Science", skill: "-", image: "/images/naresh.jpg" },
  { id: 17, initials: "AP", name: "Alok Panda", role: "Lecturer", dept: "Electrical Engineering", skill: "-", image: "/images/alok.jpg" },
  { id: 18, initials: "SB", name: "Sharmistha Bohidar", role: "Lecturer", dept: "AE&IE", skill: "-", image: "/images/sharmistha.jpg" },
  { id: 19, initials: "BS", name: "Bishnu Sahu", role: "Lecturer", dept: "Electrical Engineering", skill: "-", image: "/images/bishnu.jpg" },
  { id: 20, initials: "AJ", name: "A Jayalaxmi", role: "Lecturer", dept: "Civil Engineering", skill: "-", image: "/images/jayalaxmi.jpg" },
  { id: 21, initials: "SB", name: "Soumya Bissoyi", role: "Lecturer", dept: "Chemistry", skill: "-", image: "/images/soumya.jpg" },
  { id: 22, initials: "AK", name: "A Kumar", role: "Lecturer", dept: "Civil Engineering", skill: "-", image: "/images/akumar.jpg" },
  { id: 23, initials: "SM", name: "Smita Monalisha", role: "Lecturer", dept: "Civil Engineering", skill: "-", image: "/images/smita.jpg" },
  { id: 24, initials: "SP", name: "Sujit Panda", role: "Lecturer", dept: "Mechanical Engineering", skill: "-", image: "/images/sujit.jpg" },
  { id: 25, initials: "MD", name: "Mohaprasad Dash", role: "Lecturer", dept: "E&TC", skill: "-", image: "/images/mohaprasad.jpg" },
  { id: 26, initials: "SG", name: "Sidharth Goutam", role: "Lecturer", dept: "E&TC", skill: "-", image: "/images/sidharth.jpg" },
  { id: 27, initials: "DT", name: "Dinesh Tanti", role: "Lecturer", dept: "E&TC", skill: "-", image: "/images/dinesh.jpg" },
  { id: 28, initials: "AP", name: "Alokmaya Panigrahi", role: "HOD", dept: "Mechanical Engineering", skill: "-", image: "/images/alokmaya.jpg" },
  { id: 29, initials: "NP", name: "Nalini Kanta Prusti", role: "Lecturer", dept: "Electrical Engineering", skill: "-", image: "/images/nalini.jpg" },
  { id: 30, initials: "SP", name: "Shyama Prasad Patra", role: "Lecturer", dept: "Mechanical Engineering", skill: "-", image: "/staff-image/Shyam.jpeg" },
  { id: 31, initials: "AD", name: "Anupama Dewan", role: "Lecturer", dept: "Computer Science", skill: "-", image: "/staff-image/Anupama.jpeg" },
  { id: 32, initials: "PS", name: "Pratikhya Satapathy", role: "Lecturer", dept: "Computer Science", skill: "-", image: "/images/pratikhya.jpg" },
  { id: 33, initials: "SS", name: "Shalini Sahu", role: "Lecturer", dept: "Civil Engineering", skill: "-", image: "/staff-image/Shalini .jpeg" },
  { id: 34, initials: "SM", name: "Sukanti Muduli", role: "Lecturer", dept: "Civil Engineering", skill: "-", image: "/images/sukanti.jpg" },
  { id: 35, initials: "AS", name: "Akhaya Sahoo", role: "Assistant Professor", dept: "Mechanical Engineering", skill: "-", image: "/images/akhaya.jpg" },
  { id: 36, initials: "RC", name: "Raju Chakrabarty", role: "Assistant Professor", dept: "Civil Engineering", skill: "-", image: "/images/raju.jpg" },
  { id: 37, initials: "SS", name: "Sachida Sahoo", role: "Assistant Professor", dept: "Engineering Physics", skill: "-", image: "/images/sachida.jpg" },
  { id: 38, initials: "SM", name: "Sourab Mondal", role: "Assistant Professor", dept: "Civil Engineering", skill: "-", image: "/images/sourab.jpg" },
  { id: 39, initials: "AP", name: "Ankit Panigrahi", role: "Assistant Professor", dept: "Electrical Engineering", skill: "-", image: "/images/ankit.jpg" },
  { id: 40, initials: "RD", name: "Rashmita Das", role: "Assistant Professor", dept: "Computer Science", skill: "-", image: "/images/rashmita.jpg" },
  { id: 41, initials: "SD", name: "Subhashree Das", role: "Assistant Professor", dept: "Electrical Engineering", skill: "-", image: "/staff-image/Subhashree .jpeg" },
  { id: 42, initials: "BC", name: "Bishnu Priya Choudhury", role: "Assistant Professor", dept: "Civil Engineering", skill: "-", image: "/images/bishnupriya.jpg" },
  { id: 43, initials: "NG", name: "Nirmal Gouda", role: "Assistant Professor", dept: "Electrical Engineering", skill: "-", image: "/images/nirmal.jpg" },
  { id: 44, initials: "KD", name: "Kahna Das", role: "Assistant Professor", dept: "Computer Science", skill: "-", image: "/images/kahna.jpg" },
  { id: 45, initials: "RP", name: "Rakesh Panda", role: "Assistant Professor", dept: "Mechanical Engineering", skill: "-", image: "/images/rakesh.jpg" },
  { id: 46, initials: "HT", name: "Harihara Tanti", role: "Assistant Professor", dept: "Electrical Engineering", skill: "-", image: "/images/harihara.jpg" },
  { id: 47, initials: "AP", name: "Anwesha Panigrahi", role: "Assistant Professor", dept: "Computer Science", skill: "-", image: "/images/anwesha.jpg" },
  { id: 48, initials: "DP", name: "Dinabandhu Panda", role: "Assistant Professor", dept: "Civil Engineering", skill: "-", image: "/images/dinabandhu.jpg" },
  { id: 49, initials: "RP", name: "Raj Pradhan", role: "Assistant Professor", dept: "Electrical Engineering", skill: "-", image: "/images/raj.jpg" },
  { id: 50, initials: "JR", name: "Jitendra Rout", role: "Assistant Professor", dept: "Mechanical Engineering", skill: "-", image: "/images/jitendra.jpg" },
  { id: 51, initials: "TK", name: "Tripati Kotokota", role: "Assistant Professor", dept: "Electrical Engineering", skill: "-", image: "/images/tripati.jpg" },
  { id: 52, initials: "SN", name: "Sashanga Nayak", role: "Assistant Professor", dept: "Computer Science", skill: "-", image: "/images/sashanga.jpg" },
  { id: 53, initials: "GS", name: "Gupteswar Sethy", role: "Assistant Professor", dept: "Electrical Engineering", skill: "-", image: "/images/gupteswar.jpg" },
  { id: 54, initials: "US", name: "Uma Sahu", role: "Lecturer", dept: "Electrical Engineering", skill: "-", image: "/images/uma.jpg" },
  { id: 55, initials: "TG", name: "Tofan Gouda", role: "Lecturer", dept: "Mechanical Engineering", skill: "-", image: "/staff-image/tofan.jpeg" }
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

      {/* ✅ NEW: PRINCIPAL + VICE PRINCIPAL */}
      <div className="top-faculty">
        <div className="faculty-card">
          <div className="avatar">PR</div>
          <h3>Dr. Principal Name</h3>
          <span className="role">Principal</span>
          <p className="dept">Administration</p>
          <p className="skill">Leadership</p>
        </div>

        <div className="faculty-card">
          <div className="avatar">VP</div>
          <h3>Dr. Vice Principal Name</h3>
          <span className="role">Vice Principal</span>
          <p className="dept">Administration</p>
          <p className="skill">Coordination</p>
        </div>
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