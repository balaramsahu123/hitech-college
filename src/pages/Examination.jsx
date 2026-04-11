import React from "react";
import "../css/Examination.css";
import { FaDownload, FaBell, FaFileAlt } from "react-icons/fa";

const Examination = () => {
  const results = [
    {
      title: "B.Tech Semester 6 Results — April 2026",
      date: "Apr 8, 2026",
    },
    {
      title: "MBA Semester 2 Results — March 2026",
      date: "Mar 25, 2026",
    },
    {
      title: "MCA Semester 4 Results — March 2026",
      date: "Mar 20, 2026",
    },
    {
      title: "B.Tech Semester 5 Results — January 2026",
      date: "Jan 15, 2026",
    },
  ];

  const notifications = [
    {
      title: "End Semester Exam Schedule — Even Semester 2026",
      date: "Apr 5, 2026",
    },
    {
      title: "Internal Assessment 2 — Timetable Released",
      date: "Mar 28, 2026",
    },
    {
      title: "Supplementary Exam Registration Open",
      date: "Mar 15, 2026",
    },
    {
      title: "Exam Hall Ticket Download Available",
      date: "Mar 10, 2026",
    },
  ];

  return (
    <div className="exam-page">

      {/* HERO */}
      <div className="exam-hero">
        <h1>Examination</h1>
        <p>Results, notifications, and exam-related information</p>
        <div className="underline"></div>
      </div>

      {/* CONTENT */}
      <div className="exam-container">

        {/* RESULTS */}
        <div className="exam-card">
          <div className="card-header">
            <FaFileAlt />
            <h2>Results</h2>
          </div>

          {results.map((item, index) => (
            <div key={index} className="exam-item">
              <div>
                <h4>{item.title}</h4>
                <p>{item.date}</p>
              </div>
              <FaDownload className="icon" />
            </div>
          ))}
        </div>

        {/* NOTIFICATIONS */}
        <div className="exam-card">
          <div className="card-header">
            <FaBell />
            <h2>Exam Notifications</h2>
          </div>

          {notifications.map((item, index) => (
            <div key={index} className="exam-item">
              <div>
                <h4>{item.title}</h4>
                <p>{item.date}</p>
              </div>
              <FaDownload className="icon" />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Examination;