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
      name: "Basanta Nahak",
      designation: "Lecture in AE&I Engg. HI-Tech Institute of Information & Technology,Jeypore",
      position: "Convener",
    },
    {
      id: 3,
      name: "Subhashree Dash",
      designation: "Asst Professor HI-Tech Institute of Information & Technology,Jeypore",
      position: "Member",
    },
    {
      id: 4,
      name: "Y.Madhuri",
      designation: "Lecture in English, HI-Tech Institute of Information & Technology, Jeypore",
      position: "Member",
    },
    {
      id: 5,
      name: "Sasmita Panigrahi",
      designation: "Lecture in ETC, HI-Tech Institute of Information & Technology, Jeypore",
      position: "Member",
    },
    {
      id: 6,
      name: "Krushna Chandra Jena",
      designation: "Lecture in CIVIL, HI-Tech Institute of Information & Technology, Jeypore",
      position: "Member",
    },
    {
      id: 7,
      name: "Monalisha Mohanta",
      designation: "Lecture in CIVIL, HI-Tech Institute of Information & Technology, Jeypore",
      position: "Member",
    },
    {
      id: 8,
      name: "Debasis Pradhan",
      designation: "3rd Year student CIVIL Engg. ",
      position: "Member",
    },
    {
      id: 9,
      name: "Bhabani Shankar Patro",
      designation: "2nd year student CIVIL Engg.",
      position: "Member",
    },
    {
      id: 10,
      name: "Nalinikanta Mohanty",
      designation: "Parent ",
      position: "Member",
    },
    {
      id: 11,
      name: "Nagarjun Patnaik ",
      designation: "Parent",
      position: "Member",
    },
    {
      id: 12,
      name: "Sabita Nayak",
      designation: "Sarapancha",
      position: "Member",
    },
    {
      id: 13,
      name: "R.R DalaiI",
      designation: "IIC , Police station Sadar,Jeypore",
      position: "Member",
    },
    {
      id: 14,
      name: "Sri Sabyasachi Jena, Tahasildar",
      designation: "Tahasildar ,Jeypore",
      position: "Member",
    },
    {
      id: 15,
      name: "Tarun Kumar Mahapatra",
      designation: "Press Reporter",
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