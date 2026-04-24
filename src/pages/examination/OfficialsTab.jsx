import React from "react";
import { FaUserTie, FaEnvelope, FaPhone, FaIdCard } from "react-icons/fa";

const OfficialsTab = () => {
  const examOfficials = [
    {
      name: "ALOK MAYA PANIGRAHI",
      designation: "VICE -PRINCIPAL",
      position:"Chief Examination Superintendent",
      email: "exam@hiit.ac.in",
      phone: "+91-12345-67890",
      room: "Room No. 101, Examination Block"
    },
    {
      name: "NALINI KANTA PRUSTI",
      designation: "HOD,ELECTRICAL,ENGG",
      position:"Deputy Examination Superintendent",
      email: "deputy.exam@hiit.ac.in",
      phone: "+91-12345-67891",
      room: "Room No. 102, Examination Block"
    },
    {
      name: "BASANTA NAHAK",
      designation: "HOD,AE&I ENGG",
      position:"Assistant Examination Superintendent",
      email: "assistant.exam@hiit.ac.in",
      phone: "+91-12345-67892",
      room: "Room No. 103, Examination Block"
    },
    {
      name: "JAGANNATH TRIPATHY",
      designation: "LECT,PHYSICS",
      position:"Exam Coordinator - Theory",
      email: "theory.exam@hiit.ac.in",
      phone: "+91-12345-67893",
      room: "Room No. 104, Examination Block"
    },
    {
      name: "SHALINI SAHOO",
      designation: "HOD,CIVIL ENGG",
      position:"Exam Coordinator - Practical",
      email: "practical.exam@hiit.ac.in",
      phone: "+91-12345-67894",
      room: "Room No. 105, Examination Block"
    }
  ];

  return (
    <div className="exam-officials-section">
      <div className="exam-card officials-card">
        <div className="card-header">
          <FaUserTie />
          <h2>Exam Superintendent & All Incharge</h2>
        </div>
        <div className="officials-grid">
          {examOfficials.map((official, index) => (
            <div key={index} className="official-card">
              <div className="official-avatar">
                <FaUserTie />
              </div>
              <div className="official-details">
                <h4>{official.name}</h4>
                <p className="official-designation">{official.designation}</p>
                <div className="official-contact">
                  <span> {official.position}</span>
                  {/* <span><FaEnvelope /> {official.email}</span>
                  <span><FaPhone /> {official.phone}</span>
                  <span><FaIdCard /> {official.room}</span> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OfficialsTab;