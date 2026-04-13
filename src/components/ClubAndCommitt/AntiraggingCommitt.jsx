import "./AntiraggingCommitt.css";

const AntiraggingCommitt = () => {
  const members = [
    {
      id: 1,
      name: "Dr. Rajesh Kumar",
      designation: "Principal",
      position: "Chairperson",
    },
    {
      id: 2,
      name: "Prof. Anjali Sharma",
      designation: "HOD - CSE",
      position: "Coordinator",
    },
    {
      id: 3,
      name: "Mr. Amit Das",
      designation: "Assistant Professor",
      position: "Member",
    },
    {
      id: 4,
      name: "Ms. Neha Patel",
      designation: "Lecturer",
      position: "Member",
    },
  ];

  return (
    <div className="committee-table-container">
      <h2 className="table-title">Anti-Ragging Committee</h2>

      <div className="table-wrapper">
        <table className="committee-table">
          <thead>
            <tr>
              <th>Sl. No</th>
              <th>Name</th>
              <th>Designation</th>
              <th>Position</th>
            </tr>
          </thead>

          <tbody>
            {members.map((member) => (
              <tr key={member.id}>
                <td>{member.id}</td>
                <td>{member.name}</td>
                <td>{member.designation}</td>
                <td>{member.position}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AntiraggingCommitt;  