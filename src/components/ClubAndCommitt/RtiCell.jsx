import "./RtiCell.css";

const RtiCell = () => {
  const members = [
    {
      id: 1,
      name: "Alokamaya Panigrahi",
      designation: "Vice Principal in HI-Tech Institute of Information & Technology,Jeypore",
      position: "Chairman",
    },
    {
      id: 2,
      name: "Tofan Kumar Gouda",
      designation: "Lecture in Mechanical Engg. HI-Tech Institute of Information & Technology,Jeypore",
      position: "Convener",
    },
    {
      id: 3,
      name: "Subhashree dash",
      designation: "Lecture in Electrical. HI-Tech Institute of Information & Technology,Jeypore",
      position: "Member",
    },
    {
      id: 4,
      name: "Basanta Nahak",
      designation: "Lecture in AE&I . HI-Tech Institute of Information & Technology,Jeypore",
      position: "Member",
    },
    {
        id: 5,
        name: "Pratikhya Satapathy",
        designation: "Lecture in CSE. HI-Tech Institute of Information & Technology,Jeypore",
        position: "Member",
    }
    
  ];

  return (
    <div className="committee-table-container">
      <h2 className="table-title">Rti Cell</h2>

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

export default RtiCell;  