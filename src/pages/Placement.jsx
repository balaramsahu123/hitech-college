import React from "react";
import "../css/Placement.css";

const placementData = {
    overview: {
        title: "Placement",
        description:
            "Our institution ensures strong career opportunities with top recruiters and dedicated training.",
    },

    team: [
        {
            name: "Y Madhuri",
            role: "Placement Officer",
            image: "https://randomuser.me/api/portraits/men/1.jpg",
        },
        {
            name: "Shyama Prasad Patra",
            role: "Coordinator",
            image: "https://randomuser.me/api/portraits/women/2.jpg",
        },
        {
            name: "Tofan Kumar Gouda",
            role: "Training Head",
            image: "https://randomuser.me/api/portraits/men/3.jpg",
        },
        {
            name: "Subhashree Dash",
            role: "HR Coordinator",
            image: "https://randomuser.me/api/portraits/women/4.jpg",
        },
        {
            name: "Shalini Sahoo",
            role: "Placement Assistant",
            image: "https://randomuser.me/api/portraits/men/5.jpg",
        },
        // {
        //     name: "Ms. Neha Singh",
        //     role: "Soft Skills Trainer",
        //     image: "https://randomuser.me/api/portraits/women/6.jpg",
        // },
    ],

    activities: [
        {
            title: "Aptitude Training",
            desc: "Regular sessions to improve logical reasoning and problem-solving skills.",
        },
        {
            title: "Mock Interviews",
            desc: "Practice interviews with industry experts to boost confidence.",
        },
        {
            title: "Resume Building",
            desc: "Guidance to create professional and impactful resumes.",
        },
        {
            title: "Soft Skills",
            desc: "Communication, personality development and teamwork training.",
        },
    ],

    process: [
        "Student Registration",
        "Training & Skill Development",
        "Company Drives",
        "Interviews & Tests",
        "Final Selection",
    ],

    companies: [
        { name: "TCS", logo: "/companieslogo/tcs.jpg" },
        { name: "Infosys", logo: "/companieslogo/infosys.jpg" },
        { name: "Wipro", logo: "/companieslogo/wipro.jpg" },
        { name: "Capgemini", logo: "/companieslogo/capgemini.jpg" },
        { name: "Accenture", logo: "/companieslogo/accenture.jpg" },
        { name: "HCL", logo: "/companieslogo/hcl.jpg" },
        { name: "IBM", logo: "/companieslogo/ibm.jpg" },
        { name: "Cognizant", logo: "/companieslogo/cognizant.jpg" },
        { name: "Tech Mahindra", logo: "/companieslogo/techmahindra.jpg" },
        { name: "Amazon", logo: "/companieslogo/amazon.jpg" },
        { name: "Google", logo: "/companieslogo/google.jpg" },
        { name: "Microsoft", logo: "/companieslogo/microsoft.jpg" },
        { name: "Deloitte", logo: "/companieslogo/deloitte.jpg" },
        { name: "Oracle", logo: "/companieslogo/oracle.jpg" },
        { name: "SAP", logo: "/companieslogo/sap.jpg" },
    ],
};

const Placement = () => {
    return (
        <div className="placement-page">

            {/* OVERVIEW */}
            <section className="placement-hero">
                <h1>{placementData.overview.title}</h1>
                <p>Building Careers with Top Companies</p>
            </section>

            {/* OVERVIEW */}
            <section className="placement-overview">
                <h1>Placement Overview</h1>
                <p>
                    Our placement cell is dedicated to guiding students towards successful careers.
                    We provide continuous training, industry exposure, and skill development programs.
                    Top recruiters visit our campus every year, offering excellent opportunities
                    across various domains. Our goal is to ensure every student is industry-ready.
                </p>
            </section>

            {/* TEAM */}
            {/* TEAM TABLE */}
            <section className="placement-team">
                <h2 className="placement-heading">Placement Section</h2>

                <div className="placement-table-container">
                    <table className="placement-table">
                        <thead>
                            <tr>
                                <th>SL NO</th>
                                <th>NAME</th>
                            </tr>
                        </thead>

                        <tbody>
                            {placementData.team.map((member, index) => (
                                <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td>{member.name.toUpperCase()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
            {/* ACTIVITIES */}
            <section className="placement-activities">
                <h2>Training & Activities</h2>

                <div className="activity-grid">
                    {placementData.activities.map((item, index) => (
                        <div key={index} className="activity-card">
                            <h3>{item.title}</h3>
                            <p>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="placement-process">
                <h2>How Our Placement Works</h2>

                <div className="process-steps">
                    {placementData.process.map((step, index) => (
                        <div key={index} className="step-card">
                            <span>{index + 1}</span>
                            <p>{step}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* RECRUITERS */}
            <section className="placement-companies">
                <h2>Our Top Recruiters</h2>

                <div className="logo-slider">
                    <div className="logo-track">

                        {placementData.companies.map((company, index) => (
                            <div key={index} className="logo-item">
                                <img src={company.logo} alt={company.name} />
                                <p>{company.name}</p>
                            </div>
                        ))}

                        {/* DUPLICATE for smooth loop */}
                        {placementData.companies.map((company, index) => (
                            <div key={"dup-" + index} className="logo-item">
                                <img src={company.logo} alt={company.name} />
                                <p>{company.name}</p>
                            </div>
                        ))}

                    </div>
                </div>
            </section>

        </div>
    );
};

export default Placement;