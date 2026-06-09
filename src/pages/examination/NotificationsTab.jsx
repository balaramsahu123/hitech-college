import React from "react";
import { FaFileAlt, FaBell, FaDownload } from "react-icons/fa";

const NotificationsTab = () => {
  const results = [
    // {
    //   title: "B.Tech Semester 6 Results — April 2026",
    //   date: "Apr 8, 2026",
    //   status: "Available",
    //   link: "/results/btech-sem6.pdf"
    // },
    // {
    //   title: "MBA Semester 2 Results — March 2026",
    //   date: "Mar 25, 2026",
    //   status: "Available",
    //   link: "/results/mba-sem2.pdf"
    // },
    // {
    //   title: "MCA Semester 4 Results — March 2026",
    //   date: "Mar 20, 2026",
    //   status: "Available",
    //   link: "/results/mca-sem4.pdf"
    // },
    // {
    //   title: "B.Tech Semester 5 Results — January 2026",
    //   date: "Jan 15, 2026",
    //   status: "Available",
    //   link: "/results/btech-sem5.pdf"
    // },
    {
      title: "Diploma Semester 4 Results — December 2025",
      date: "Dec 20, 2025",
      status: "Available",
      link: "https://sctevtexams.in"
    }
  ];

  const notifications = [
    {
      title: "End Semester Exam Schedule — Even Semester 2026",
      date: "Apr 5, 2026",
      type: "Schedule",
      link: "/notifications/exam-schedule.pdf"
    },
    {
      title: "Internal Assessment 2 — Timetable Released",
      date: "Mar 28, 2026",
      type: "Timetable",
      link: "/notifications/ia2-timetable.pdf"
    },
    {
      title: "Supplementary Exam Registration Open",
      date: "Mar 15, 2026",
      type: "Registration",
      link: "/notifications/supplementary-reg.pdf"
    },
    {
      title: "Exam Hall Ticket Download Available",
      date: "Mar 10, 2026",
      type: "Hall Ticket",
      link: "/notifications/hall-ticket.pdf"
    },
    {
      title: "Practical Exam Schedule — Even Semester 2026",
      date: "Mar 5, 2026",
      type: "Schedule",
      link: "/notifications/practical-schedule.pdf"
    }
  ];

  const handleDownload = (link, title) => {
    const anchor = document.createElement('a');
    anchor.href = link;
    anchor.download = title.replace(/\s+/g, '_') + '.pdf';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <div className="exam-container">
      {/* RESULTS */}
      <div className="exam-card">
        <div className="card-header">
          <FaFileAlt />
          <h2>Results</h2>
        </div>
        <div className="exam-list">
          {results.map((item, index) => (
            <div key={index} className="exam-item">
              <div className="exam-info">
                <h4>{item.title}</h4>
                <div className="exam-meta">
                  <span className="exam-date">{item.date}</span>
                  <span className="exam-status">{item.status}</span>
                </div>
              </div>
              <button 
                className="download-btn"
                onClick={() => handleDownload(item.link, item.title)}
              >
                <FaDownload /> Download
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* NOTIFICATIONS */}
      <div className="exam-card">
        <div className="card-header">
          <FaBell />
          <h2>Exam Notifications</h2>
        </div>
        <div className="exam-list">
          {notifications.map((item, index) => (
            <div key={index} className="exam-item">
              <div className="exam-info">
                <h4>{item.title}</h4>
                <div className="exam-meta">
                  <span className="exam-date">{item.date}</span>
                  <span className={`exam-type ${item.type.toLowerCase()}`}>{item.type}</span>
                </div>
              </div>
              <button 
                className="download-btn"
                onClick={() => handleDownload(item.link, item.title)}
              >
                <FaDownload /> Download
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NotificationsTab;