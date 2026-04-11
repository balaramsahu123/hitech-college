import React from "react";
import "../css/clubCommittee.css";

function ClubCommittee() {
  const committees = [
    {
      title: "Academic Committee",
      desc: "Oversees curriculum and academic standards",
    },
    {
      title: "IQAC",
      desc: "Internal Quality Assurance Cell for continuous improvement",
    },
    {
      title: "Internal Complaint Committee",
      desc: "Handles complaints and ensures safe environment",
    },
    {
      title: "NCC/NSS",
      desc: "National Cadet Corps and National Service Scheme",
    },
    {
      title: "SGRC & Ombudsperson",
      desc: "Student grievance redressal and ombudsperson",
    },
    {
      title: "Placement Cell",
      desc: "Facilitates career development and placements",
    },
    {
      title: "Equal Opportunity Cell",
      desc: "Promotes inclusivity and equal access",
    },
    {
      title: "Anti-Ragging Cell",
      desc: "Ensures zero tolerance for ragging on campus",
    },
    {
      title: "Discipline Committee",
      desc: "Monitors discipline and code of conduct",
    },
    {
      title: "SC/ST Cell",
      desc: "Welfare and support for SC/ST students",
    },
    {
      title: "Women Harassment Cell",
      desc: "Prevention of sexual harassment",
    },
    {
      title: "IIC",
      desc: "Institute Innovation Council",
    },
  ];

  return (
    <div className="club-container">
      {/* Header */}
      <div className="club-header">
        <h1>Clubs & Committees</h1>
        <p>
          Institutional committees that ensure academic quality, safety,
          and student welfare
        </p>
        <div className="line"></div>
      </div>

      {/* Cards */}
      <div className="club-cards">
        {committees.map((item, index) => (
          <div className="club-card" key={index}>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ClubCommittee;