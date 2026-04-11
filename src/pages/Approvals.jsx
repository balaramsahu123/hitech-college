import React from "react";
import "../css/Approval.css";

const approvalsData = [
  {
    title: "AICTE",
    description: "All India Council for Technical Education",
    status: "Approved",
  },
  {
    title: "NAAC",
    description: "National Assessment and Accreditation Council — Grade 'A'",
    status: "Accredited",
  },
  {
    title: "University Affiliation",
    description: "Affiliated to State Technological University",
    status: "Affiliated",
  },
  {
    title: "UGC",
    description: "University Grants Commission — Section 2(f) & 12(B)",
    status: "Recognized",
  },
  {
    title: "NBA",
    description: "National Board of Accreditation — Select Programs",
    status: "Accredited",
  },
];

function Approvals() {
  return (
    <div className="approvals-section">
      {/* Header */}
      <div className="approvals-header">
        <h1>Approvals & Accreditations</h1>
        <p>Our quality credentials and regulatory approvals</p>
        <div className="underline"></div>
      </div>

      {/* Cards */}
      <div className="approvals-container">
        {approvalsData.map((item, index) => (
          <div className="approval-card" key={index}>
            <div className="icon">🏅</div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <span className="status">{item.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Approvals;