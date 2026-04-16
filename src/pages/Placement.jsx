import React from "react";
import "../css/Placement.css";

const placementData = {
  overview: {
    title: "Placement Overview",
    description:
      "Our institution ensures strong career opportunities with top recruiters and dedicated training.",
  },

  team: [
    {
      name: "Mr. John Doe",
      role: "Placement Officer",
      image: "/images/team1.jpg",
    },
    {
      name: "Ms. Priya Sharma",
      role: "Coordinator",
      image: "/images/team2.jpg",
    },
  ],

  activities: [
    "Aptitude Training",
    "Mock Interviews",
    "Resume Building",
    "Soft Skills Development",
  ],

  companies: [
    { name: "TCS", logo: "/images/tcs.png" },
    { name: "Infosys", logo: "/images/infosys.png" },
    { name: "Wipro", logo: "/images/wipro.png" },
    { name: "Capgemini", logo: "/images/capgemini.png" },
  ],
};

const Placement = () => {
  return (
    <div className="placement-page">

      {/* OVERVIEW */}
      <section className="placement-overview">
        <h1>{placementData.overview.title}</h1>
        <p>{placementData.overview.description}</p>
      </section>

      {/* TEAM */}
      <section className="placement-team">
        <h2>Placement Team</h2>
        <div className="team-grid">
          {placementData.team.map((member, index) => (
            <div key={index} className="team-card">
              <img src={member.image} alt={member.name} />
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ACTIVITIES */}
      <section className="placement-activities">
        <h2>Activities</h2>
        <ul>
          {placementData.activities.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </section>

      {/* RECRUITERS */}
      <section className="placement-companies">
        <h2>Best Recruiters</h2>
        <div className="company-grid">
          {placementData.companies.map((company, index) => (
            <div key={index} className="company-card">
              <img src={company.logo} alt={company.name} />
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Placement;