import "./AcademicCalendar.css";

const calendarData = [
  {
    month: "June",
    pdf: "/files/june.pdf",
    events: [
      { title: "New Session Begins", date: "Jun 15" },
      { title: "Orientation Program", date: "Jun 15-20" },
      { title: "Classes Commence", date: "Jun 22" },
    ],
  },
  {
    month: "July",
    pdf: "/files/july.pdf",
    events: [
      { title: "First Internal Assessment", date: "Jul 20-25" },
      { title: "Industry Visit Week", date: "Jul 14-18" },
      { title: "Guest Lecture Series", date: "Jul 28-30" },
    ],
  },
];

const AcademicCalendar = () => {
  return (
    <section className="calendar-section">
      <h2 className="calendar-title">Academic Calendar 2026-27</h2>

      {/* Full Download */}
      <div className="calendar-download">
        <a
          href="/files/academic-calendar-2026.pdf"
          download
          className="download-btn"
        >
          Download Full Calendar
        </a>
      </div>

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