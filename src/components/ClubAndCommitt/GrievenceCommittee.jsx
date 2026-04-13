import "./GrievenceCommittee.css";

const GrievenceCommittee = () => {
  const members = [
    {
      id: 1,
      name: "Alokamaya Panigrahi",
      designation: "Vice Principal in HI-Tech Institute of Information & Technology,Jeypore",
      position: "Chairman",
    },
    {
      id: 2,
      name: "Shyama Patra",
      designation: "Lecture in Mechanical Engg. HI-Tech Institute of Information & Technology,Jeypore",
      position: "Convener",
    },
    {
      id: 3,
      name: "Rasmita Das",
      designation: "Lecture in CSE Eng. HI-Tech Institute of Information & Technology,Jeypore",
      position: "Member",
    },
    {
      id: 4,
      name: "Nirmal Gouda",
      designation: "Asst Professör, HI-Tech Institute of Information & Technology,Jeypore",
      position: "Member",
    },
    {
      id: 5,
      name: "Dipun Mohapatra",
      designation: "3rd year student",
      position: "Member",
    },
    {
      id: 6,
      name: "Biswajiti Mallick",
      designation: "2nd year student",
      position: "Member",
    },
    {
      id: 7,
      name: "Rakesh Panda",
      designation: " Asst Professor HI-Tech Institute of Information & Technology,Jeypore",
      position: "Member",
    }
  ];

  return (
    <div className="committee-table-container">
      <h2 className="table-title">Grievance Committee</h2>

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

export default GrievenceCommittee;  