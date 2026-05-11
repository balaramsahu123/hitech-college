import "./InstituteIndustryInteractionCell.css";

const InstituteIndustryInteractionCell = () => {
  const members = [
    {
      id: 1,
      name: "Alokamaya Panigrahi",
      designation: "Vice Principal in HI-Tech Institute of Information & Technology,Jeypore",
      position: "Chairman",
    },
    {
      id: 2,
      name: "Sasmita Mahapatro",
      designation: "CEO,Earth on mapping,Mapping consulting",
      position: "Industry Representative",
    },
    {
      id: 3,
      name: "Mr Rabi Kumar Sabat ",
      designation: "GM,Indian Rare Earths Limited(IREL)",
      position: "Industry Representative",
    },
    {
      id: 4,
      name: "Tofan Kumar Gouda",
      designation: "Lecture in Mechanical Engg. HI-Tech Institute of Information & Technology,Jeypore",
      position: "Convener",
    },
    {
      id: 5,
      name: "Anupama Dewan",
      designation: "Lecture in CSE. HI-Tech Institute of Information & Technology,Jeypore",
      position: "Member",
    },
    {
      id: 6,
      name: "Sambedana Pani",
      designation: "Lecture in ETC . HI-Tech Institute of information & Technology,Jeypore",
      position: "Member",
    },
    {
      id: 7,
      name: "Pratikhya Satapathy",
      designation: "Lecture in CSE. HI-Tech Institute of Information & Technology,Jeypore",
      position: "Member",
    },
  ];

  return (
    <div className="committee-table-container">
      <h2 className="table-title">Institute-Industry Interaction Cell</h2>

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

export default InstituteIndustryInteractionCell;  