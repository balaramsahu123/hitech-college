import { useState } from "react";
import "./AcademicTabs.css";

const tabs = [
  "Academic Calendar",
  "Notices",
  "Syllabus",
  "Our Departments",
   "Courses" ,
];

const AcademicTabs = ({ activeTab, setActiveTab }) => {
  return (
    <div className="tabs-container">
      {tabs.map((tab, index) => (
        <button
          key={index}
          className={`tab ${activeTab === index ? "active" : ""}`}
          onClick={() => setActiveTab(index)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default AcademicTabs;