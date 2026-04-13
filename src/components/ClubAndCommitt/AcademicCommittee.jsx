import "./AntiraggingCommitt.css";

const AntiraggingCommitt = () => {
  const members = [
    {
      id: 1,
      name: "Alokamaya Panigrahi",
      designation: "Vice Principal in HI-Tech Institute of Information & Technology,Jeypore",
      position: "Chairman",
    },
    {
      id: 2,
      name: "Mr Basanta Nahak",
      designation: "Asst.Prof., HI-Tech Institute of Information & Technology,Jeypore",
      position: "Convener",
    },
    {
      id: 3,
      name: "Mr Shyama Prasasd  Patra",
      designation: "Asst Professor HI-Tech Institute of Information & Technology,Jeypore",
      position: "Member",
    },
    {
      id: 4,
      name: "Mr Nalini Kanta Prusti",
      designation: "Asst.Prof. , HI-Tech Institute of Information & Technology, Jeypore",
      position: "Member",
    },
    {
      id: 5,
      name: "Mrs Y madhuri",
      designation: "Asst.Prof, HI-Tech Institute of Information & Technology, Jeypore",
      position: "Member",
    },
    {
      id: 6,
      name: "Mrs Shalini Sahu",
      designation: "Asst.Prof. , HI-Tech Institute of Information & Technology, Jeypore",
      position: "Member",
    }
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

export default AntiraggingCommitt;  