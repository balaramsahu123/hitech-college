import { useState } from "react";
import "./AcademicTabs.css";

const tabs = [
  "Academic Calendar",
  "Notices",
  "Syllabus",
  "IDP & Reports",
];

const AcademicTabs = ({ onTabChange }) => {
  const [active, setActive] = useState(0);

  const handleClick = (index) => {
    setActive(index);
    onTabChange(index);
  };

  return (
    <div className="tabs-container">
      {tabs.map((tab, index) => (
        <button
          key={index}
          className={`tab ${active === index ? "active" : ""}`}
          onClick={() => handleClick(index)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default AcademicTabs;