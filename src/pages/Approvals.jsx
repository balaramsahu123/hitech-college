import React from "react";
import "../css/Approval.css";

const approvalsData = [
  {
    title: "AICTE",
    description: "All India Council for Technical Education, •	Type of Institution: Private ",
    status: "Approved",
  },
  {
    title: "SCTE&VT",
    description: "State Council for Technical Education and Vocational Training, BHUBANESWAR,ODISHA, •	Type of Institution: Private  ",
    status: "Accredited",
  },
  {
    title: "BPUT",
    description: "Biju Patnaik University of Technology, Rourkela, Odisha, •	Type of Institution: Private ",
    status: "Affiliated",
  },
  {
    title: "Government of Odisha",
    description: "Recognized by Government of Odisha •	Type of Institution: Private ",
    status: "Affiliated",
  },
  {
    title: "UGC",
    description: "Affiliated programs approved by university •	Type of Institution: Private ",
    status: "Affiliated",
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