import "./Iqac.css";

const Iqac = () => {
  const members = [
    {
      id: 1,
      name: "Alokamaya Panigrahi",
      designation: "Vice Principal in HI-Tech Institute of Information & Technology,Jeypore",
      position: "Chairman",
    },
    {
      id: 2,
      name: "Shibahari Thapa",
      designation: "Lecture in Electrical Engg. HI-Tech Institute of Information & Technology,Jeypore",
      position: "Convener",
    },
    {
      id: 3,
      name: "Barsarani Bhanja",
      designation: "Lecture in Mathematics HI-Tech Institute of Information & Technology,Jeypore",
      position: "Member",
    },
    {
      id: 4,
      name: "Alok Khadanga",
      designation: "Lecture in Electronics & Telecommunication HI-Tech Institute of Information & Technology,Jeypore",
      position: "Member",
    },
    {
      id: 5,
      name: "Sumitra Sahu",
      designation: "Lecture in ETC. HỊ-Tech Institute of Information & Technology,Jeypore",
      position: "Member",
    },
    {
        id: 6,
        name: "Sai Panda",
        designation: "Lecture in CSE Engg. HI-Tech Institüte of Information & Technology,Jeypore",
        position: "Member"
    },
    {
        id: 7,
        name: "Ajay Kumar",
        designation: "Lecture in CSE Engg. HI-Tech Institute of Information & Technology,Jeypore",
        position: "Member"
    },
    {
        id: 8,
        name: "Naresh Parihar",
        designation: "Lecture in CSE Engg. HI-Tech Institute of Infomation & Technology,Jeypore",
        position: "Member"
    },
    {
        id: 9,
        name: "Alok Panda",
        designation: "Lecture in ETC. HI-Tech Institute of Information & Technology,Jeypore",
        position: "Member"
    },
    {
        id: 10,
        name: "Sharmistha Bohidar",
        designation: "Lecture in AE&I Engg. HI-Tech Institute of Information & Technology,Jeypore",
        position: "Member"
    },
    {
        id: 11,
        name: "Bishnu Sahu",
        designation: "Lecture in Electrical Engg. HI-Tech Institute of Information & Technology,Jeypore",    
        position: "Member"
    },
    {
        id: 12,
        name: "Uma Sahu",
        designation: " Lecture in Electrical Engg. HI-Tech Institute of Information & Technology,Jeypore",
        position: "Member"
    },
    {
        id: 13,
        name: "Alanaseti Jayalaxmi",
        designation: "Lecture in CIVIL Engg. HI-Tech Institute of Information & Technology,Jeypore",
        position: "Member"
    },
    {
        id: 14,
        name: "Dinesh Hati",
        designation: "Lecture in ETC. HI-Tech Institute of Information & Technology,Jeypore",
        position: "Member"  
    },
    {
        id: 15,
        name: "Sujit Panda",
        designation: "Lecture in Mechanical Engg. HI-Tech Institute of Information & Technology,Jeypore",
        position: "Member"
    },
    {
        id: 16,
        name: "Sidharth Goutam",
        designation: "Lecture in ETC Engg. HI-Tech Institute of Information & Technology,Jeypore",
        position: "Member"
    },
    {
        id: 17,
        name: "Sukanta Sahu",
        designation: "Lecture in Electrical Engg. HI-Tech Institute of Information & Technology,Jeypore",
        position: "Member"
    }
  ];

  return (
    <div className="committee-table-container">
      <h2 className="table-title">Internal Quality Assurance Cell</h2>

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

export default Iqac;  