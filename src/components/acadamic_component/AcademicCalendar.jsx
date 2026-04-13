import "./AcademicCalendar.css";

const calendarData = [
  {
    month: "REVISED ACADEMIC CALENDAR OF DIPLOMA AND PDIS COURSE FOR THE SESSION 2025-26",
    pdf: "/Acadamic_pdf/ACADEMIC_CALENDAR.pdf",
    events: [
      { title: "Notice Date", date: "16/12/25" },
      { title: "Closing of attendance.", date: "18.05.2026" },
      { title: "Tentative Date of Publication of Results", date: "30.08.2026" },
    ],
  },
  {
    month: "REVISED ACADEMIC CALENDAR OF DIPLOMA AND PDIS COURSE FOR THE SESSION 2026-27",
    pdf: "/Acadamic_pdf/ACADEMIC_CALENDAR.pdf",
    events: [
      { title: "Notice Date", date: "16/12/25" },
      { title: "Closing of attendance.", date: "18.05.2026" },
      { title: "Tentative Date of Publication of Results", date: "30.08.2026" },
    ],
  },
];

const AcademicCalendar = () => {
  return (
    <section className="calendar-section">
      <h2 className="calendar-title">Academic Calendar</h2>

      {/* Full Download */}
      {/* <div className="calendar-download">
        <a
          href="/files/academic-calendar-2026.pdf"
          download
          className="download-btn"
        >
          Download Full Calendar
        </a>
      </div> */}

      {/* ✅ ONLY ONE LOOP */}
      <div className="calendar-grid">
        {calendarData.map((item, index) => (
          <div key={index} className="calendar-card">
            <h3>{item.month}</h3>

            <ul>
              {item.events.map((event, i) => (
                <li key={i}>
                  <span className="dot"></span>
                  <div>
                    <strong>{event.title}</strong>{" "}
                    <span className="date">({event.date})</span>
                  </div>
                </li>
              ))}
            </ul>

            {/* ✅ Per Month Download */}
            <a
              href={item.pdf}
              download
              className="calendar-download-btn"
            >
              ⬇ Download
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AcademicCalendar;