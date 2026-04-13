import "./ScStDevlopmentComm.css";

const ScStDevlopmentComm = () => {
  const members = [
    {
      id: 1,
      name: "Alokamaya Panigrahi",
      designation: "Vice Principal in HI-Tech Institute of Information & Technology,Jeypore",
      position: "Chairman",
    },
    {
      id: 2,
      name: "Nalini Prusti",
      designation: "Lecture in Electrical Engg. HI-Tech Institute of Information & Technology,Jeypore",
      position: "Convener",
    },
    {
      id: 3,
      name: "Sukanti Muduli",
      designation: "Lecture in CiVIL Engg. HI-Tech Institute of Information & Technology,Jeypore",
      position: "Member",
    },
    {
      id: 4,
      name: "Subhashree Dash",
      designation: "Asst Professor HI-Tech Institute of Information & Technology,Jeypore",
      position: "Member",
    },
    {
      id: 5,
      name: "Raju Chakrabati",
      designation: "Asst Professor HI-Tech Institute of Information & Technology,Jeypore",
      position: "Member",
    },
    {
        id: 6,
        name: "Akhya Sahoo",
        designation: "Asst Professor HI-Tech Institute of Information & Technology,Jeypore",
        position: "Member"
    },
    {
        id: 7,
        name: "Shalini Sahu",
        designation: "Lecture in CiVIL Engg. HI-Tech Institute of Information & Technology,Jeypore",
        position: "Member"
    }
  ];

  return (
    <div className="committee-table-container">
      <h2 className="table-title">Special Committee for Scheduled Castes and Scheduled Tribes Development</h2>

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

export default ScStDevlopmentComm;  