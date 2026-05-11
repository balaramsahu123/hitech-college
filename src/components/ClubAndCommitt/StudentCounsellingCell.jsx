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
      name: "Sri Tofan Gouda",
      designation: "Faculty Member, HI-Tech Institute of Information & Technology,Jeypore",
      position: "Member",
    },
    {
      id: 3,
      name: "Mrs.Pratikhya Satapathy",
      designation: "Mrs.Pratikhya Satapathy	Student Counsellor/Faculty	Member Secretary, HI-Tech Institute of Information & Technology,Jeypore",
      position: "Member Secretary",
    }
  ];

  return (
    <div className="committee-table-container">
      <h2 className="table-title">STUDENT COUNSELLING COMMITTEE</h2>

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