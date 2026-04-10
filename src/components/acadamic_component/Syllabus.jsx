import "./Syllabus.css";

const data = [
  "Computer Science & Engineering",
  "Electronics & Communication",
  "Mechanical Engineering",
  "Civil Engineering",
];

const Syllabus = () => {
  return (
    <section className="syllabus-section">
      <h2>Syllabus</h2>

      {data.map((item, index) => (
        <div key={index} className="syllabus-card">
          <div>
            <h4>{item}</h4>
            <p>8 Semesters</p>
          </div>
          <span>⌄</span>
        </div>
      ))}
    </section>
  );
};

export default Syllabus;