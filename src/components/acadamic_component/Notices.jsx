import "./Notices.css";

const noticesData = [
  {
    tag: "Exam",
    title: "End Semester Examination Schedule Released",
    date: "Apr 8, 2026",
  },
  {
    tag: "Admission",
    title: "Admission Open for Academic Year 2026-27",
    date: "Apr 5, 2026",
  },
  {
    tag: "Event",
    title: "Workshop on AI & Machine Learning",
    date: "Apr 2, 2026",
  },
];

const Notices = () => {
  return (
    <section className="notice-section">
      <h2>Notices & Announcements</h2>

      {noticesData.map((item, index) => (
        <div key={index} className="notice-card">
          <span className="tag">{item.tag}</span>

          <div className="notice-content">
            <h4>{item.title}</h4>
            <p>{item.date}</p>
          </div>

          <span className="arrow">⌄</span>
        </div>
      ))}
    </section>
  );
};

export default Notices;