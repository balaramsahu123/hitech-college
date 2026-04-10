import "./AcademicCalendar.css";

const calendarData = [
  {
    month: "June",
    events: [
      { title: "New Session Begins", date: "Jun 15" },
      { title: "Orientation Program", date: "Jun 15-20" },
      { title: "Classes Commence", date: "Jun 22" },
    ],
  },
  {
    month: "July",
    events: [
      { title: "First Internal Assessment", date: "Jul 20-25" },
      { title: "Industry Visit Week", date: "Jul 14-18" },
      { title: "Guest Lecture Series", date: "Jul 28-30" },
    ],
  },
  {
    month: "August",
    events: [
      { title: "Independence Day", date: "Aug 15" },
      { title: "Technical Symposium", date: "Aug 22-24" },
      { title: "Assignment Submissions", date: "Aug 31" },
    ],
  },
  {
    month: "September",
    events: [
      { title: "Mid-Semester Exams", date: "Sep 15-25" },
      { title: "Cultural Week", date: "Sep 1-5" },
      { title: "Parent-Teacher Meet", date: "Sep 30" },
    ],
  },
  {
    month: "October",
    events: [
      { title: "Second Internal Assessment", date: "Oct 20-25" },
      { title: "Sports Meet", date: "Oct 10-15" },
      { title: "Placement Training", date: "Oct 1-31" },
    ],
  },
  {
    month: "November-Dec",
    events: [
      { title: "End Semester Exams", date: "Nov 20 - Dec 10" },
      { title: "Lab Exams", date: "Nov 10-18" },
      { title: "Winter Break", date: "Dec 15-31" },
    ],
  },
];

const AcademicCalendar = () => {
  return (
    <section className="calendar-section">
      <h2 className="calendar-title">Academic Calendar 2026-27</h2>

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
          </div>
        ))}
      </div>
    </section>
  );
};

export default AcademicCalendar;