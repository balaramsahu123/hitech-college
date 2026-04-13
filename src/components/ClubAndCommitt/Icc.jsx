import "./Icc.css";

const Icc = () => {
  const members = [
    {
      id: 1,
      name: "Alokamaya Panigrahi",
      designation: "Vice Principal in HI-Tech Institute of Information & Technology,Jeypore",
      position: "Chairman",
    },
    {
      id: 2,
      name: "Jagannath Tripathy",
      designation: "Lecture in Physics in HI-Tech Institute of Information & Technology,Jeypore",
      position: "Convener",
    },
    {
      id: 3,
      name: "Raj Pradhana",
      designation: "Asst Professor HI-Tech Institute of Information & Technology,Jeypore",
      position: "Member",
    },
    {
      id: 4,
      name: "Sourav Mondal",
      designation: "Asst Professor HI-Tech Institute of Information & Technology,Jeypore",
      position: "Member",
    },
    {
      id: 5,
      name: "Mahaprasad, Dash",
      designation: "Lecture in AE8t Engg. HI-Tech Institute of Information & Technology,Jeypore",
      position: "Member",
    },
    {
        id: 6,
        name: "Sanjay Kumar Mohanty",
        designation: "3rd Year Student",
        position: "Member"
    },
    {
        id: 7,
        name: "Prakash Kumar Das",
        designation: "2nd Year Student",
        position: "Member"
    },
  ];

  return (
    <div className="committee-table-container">
      <h2 className="table-title">Internal Complaint Committee</h2>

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
              {members.map((member, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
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

export default Icc;  