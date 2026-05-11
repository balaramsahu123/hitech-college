import React, { useState } from 'react';
import {
  FaGraduationCap,
  FaClock,
  FaCheckCircle,
  FaChartLine,
  FaUsers,
  FaLaptopCode,
  FaMicrochip,
  FaDatabase,
  FaBrain,
  FaShieldAlt,
  FaBullseye,
  FaBriefcase,
  FaBookOpen,
  FaUserGraduate,
  FaArrowRight,
  FaTrophy,
  FaCogs
} from 'react-icons/fa';

import './Courses.css';

const Courses = () => {
  const [activeBranch, setActiveBranch] = useState('cse');
  const [activeTab, setActiveTab] = useState('objective');

  // ACTIVE COURSES
  const branches = [
   
    {
      id: 'cse-ds',
      name: 'Civil Engineering',
      icon: <FaDatabase />
    },

    {
      id: 'ece',
      name: 'Electrical Engineering',
      icon: <FaMicrochip />
    },

    {
      id: 'me',
      name: 'Mechanical Engineering',
      icon: <FaCogs />
    },

    {
      id: 'cse-ai',
      name: 'Ae & I',
      icon: <FaBrain />
    },
     {
      id: 'cse',
      name: 'Computer Science  Engineering',
      icon: <FaLaptopCode />
    },

  
    // {
    //   id: 'diploma-cse',
    //   name: 'Diploma in CSE',
    //   icon: <FaLaptopCode />
    // }
  ];

  const courseData = {
    cse: {
      name: "Computer Science  Engineering",
      duration: "4 Years (8 Semesters)",
      eligibility:
        "10+2 with Physics, Mathematics & Chemistry/Computer Science with minimum 50% marks",

      objective:
        "To produce competent computer science professionals with strong theoretical foundations and practical skills in software development, algorithms, and system design.",

      keySubjects: [
        "Data Structures & Algorithms",
        "Database Management Systems",
        "Operating Systems",
        "Computer Networks",
        "Software Engineering",
        "Web Technologies",
        "Artificial Intelligence",
        "Machine Learning",
        "Cloud Computing"
      ],

      career: [
        "Software Developer",
        "Full Stack Developer",
        "System Analyst",
        "Database Administrator",
        "Network Engineer",
        "Cloud Architect",
        "AI/ML Engineer"
      ],

      strength: [
        "Modern Computer Labs",
        "Industry tie-ups",
        "Coding competitions",
        "Experienced faculty",
        "Placement assistance"
      ],

      topRecruiters: [
        "TCS",
        "Infosys",
        "Wipro",
        "Microsoft",
        "Amazon",
        "Google"
      ],

      averagePackage: "4.5 - 6.5 LPA",
      highestPackage: "24 LPA"
    },

    ece: {
      name: "Electrical Engineering",

      duration: "4 Years (8 Semesters)",

      eligibility:
        "10+2 with Physics, Mathematics & Chemistry with minimum 50% marks",

      objective:
        "To develop skilled electronics engineers capable of designing and maintaining communication systems.",

      keySubjects: [
        "Analog Electronics",
        "Digital Electronics",
        "Microprocessors",
        "Communication Systems",
        "VLSI Design",
        "Embedded Systems",
        "IoT"
      ],

      career: [
        "Electronics Engineer",
        "Embedded Engineer",
        "VLSI Designer",
        "Network Engineer",
        "Telecom Engineer"
      ],

      strength: [
        "Advanced Labs",
        "Industry collaboration",
        "Research projects",
        "Industrial visits"
      ],

      topRecruiters: [
        "Qualcomm",
        "Intel",
        "Samsung",
        "Bosch"
      ],

      averagePackage: "4 - 6 LPA",
      highestPackage: "18 LPA"
    },

    me: {
      name: "Mechanical Engineering",

      duration: "4 Years (8 Semesters)",

      eligibility:
        "10+2 with Physics, Mathematics & Chemistry with minimum 50% marks",

      objective:
        "To produce mechanical engineers with expertise in manufacturing, design, robotics, and thermal engineering.",

      keySubjects: [
        "Thermodynamics",
        "Fluid Mechanics",
        "Machine Design",
        "Manufacturing Processes",
        "CAD/CAM",
        "Robotics"
      ],

      career: [
        "Mechanical Engineer",
        "Design Engineer",
        "Production Engineer",
        "Quality Engineer",
        "Automobile Engineer"
      ],

      strength: [
        "Modern workshops",
        "CAD/CAM training",
        "Industry tie-ups",
        "Research facilities",
        "Placement support"
      ],

      topRecruiters: [
        "Tata Motors",
        "L&T",
        "Mahindra",
        "Bosch"
      ],

      averagePackage: "3.5 - 5.5 LPA",
      highestPackage: "15 LPA"
    },

    'cse-ai': {
      name: " Ae & I",

      duration: "4 Years (8 Semesters)",

      eligibility:
        "10+2 with Physics, Mathematics & Computer Science with minimum 50% marks",

      objective:
        "To create AI specialists capable of developing intelligent systems using machine learning and deep learning techniques.",

      keySubjects: [
        "Python Programming",
        "Machine Learning",
        "Deep Learning",
        "Computer Vision",
        "NLP",
        "Big Data Analytics"
      ],

      career: [
        "AI Engineer",
        "ML Engineer",
        "Data Scientist",
        "Research Scientist"
      ],

      strength: [
        "Dedicated AI Lab",
        "Industry projects",
        "Modern infrastructure",
        "Top company placements"
      ],

      topRecruiters: [
        "Google",
        "Microsoft",
        "Amazon",
        "IBM"
      ],

      averagePackage: "6 - 9 LPA",
      highestPackage: "35 LPA"
    },

    'cse-ds': {
      name: "Civil Engineering",

      duration: "4 Years (8 Semesters)",

      eligibility:
    "10+2 with Physics, Chemistry & Mathematics with minimum 50% marks",

      objective:
    "To prepare students with strong technical knowledge in planning, designing, constructing, and maintaining infrastructure projects such as buildings, roads, bridges, dams, and transportation systems.",

      keySubjects: [
        "Structural Engineering",
    "Surveying",
    "Geotechnical Engineering",
    "Transportation Engineering",
    "Environmental Engineering"
      ],

      career: [
        "Civil Engineer",
    "Site Engineer",
    "Structural Engineer",
    "Construction Manager",
    "Project Engineer"
      ],

      strength: [
       "Modern Survey Labs",
    "Industrial Site Visits",
    "Practical Field Training",
    "Experienced Faculty",
    "Project-Based Learning"
      ],

      topRecruiters: [
       "L&T",
    "Tata Projects",
    "Shapoorji Pallonji",
    "DLF",
    "Gammon India"
      ],

      averagePackage: "4 - 7 LPA",
  highestPackage: "18 LPA"
    },

    'cse-cyber': {
      name: "CSE (Cyber Security)",

      duration: "4 Years (8 Semesters)",

      eligibility:
        "10+2 with Physics, Mathematics & Computer Science with minimum 50% marks",

      objective:
        "To create cybersecurity professionals capable of protecting systems and networks.",

      keySubjects: [
        "Ethical Hacking",
        "Network Security",
        "Cryptography",
        "Cyber Laws"
      ],

      career: [
        "Cybersecurity Analyst",
        "Ethical Hacker",
        "Security Engineer"
      ],

      strength: [
        "Cybersecurity Lab",
        "Live security projects",
        "Industry certifications"
      ],

      topRecruiters: [
        "TCS",
        "Wipro",
        "Infosys",
        "IBM"
      ],

      averagePackage: "5 - 9 LPA",
      highestPackage: "25 LPA"
    },

    'diploma-cse': {
      name: "Diploma in CSE",

      duration: "3 Years (6 Semesters)",

      eligibility: "10th Pass with minimum 35%",

      objective:
        "To provide practical and industry-oriented computer science education.",

      keySubjects: [
        "Programming",
        "Computer Networks",
        "DBMS",
        "Web Development"
      ],

      career: [
        "Junior Developer",
        "Technical Support",
        "Web Designer"
      ],

      strength: [
        "Practical training",
        "Industry exposure",
        "Affordable education"
      ],

      topRecruiters: [
        "TCS",
        "Infosys",
        "Wipro"
      ],

      averagePackage: "2.5 - 4 LPA",
      highestPackage: "8 LPA"
    }
  };

  const currentCourse = courseData[activeBranch];

  const tabs = [
    { id: 'objective', label: 'Objective', icon: <FaBullseye /> },
    { id: 'eligibility', label: 'Eligibility', icon: <FaUserGraduate /> },
    { id: 'keySubjects', label: 'Key Subjects', icon: <FaBookOpen /> },
    { id: 'career', label: 'Career', icon: <FaBriefcase /> },
    { id: 'duration', label: 'Duration', icon: <FaClock /> },
    { id: 'strength', label: 'Strength', icon: <FaUsers /> }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'objective':
        return (
          <div className="tab-content-card">
            <h3>Course Objective</h3>
            <p>{currentCourse.objective}</p>
          </div>
        );

      case 'eligibility':
        return (
          <div className="tab-content-card">
            <h3>Eligibility</h3>
            <p>{currentCourse.eligibility}</p>
          </div>
        );

      case 'keySubjects':
        return (
          <div className="tab-content-card">
            <h3>Key Subjects</h3>

            <div className="subjects-grid">
              {currentCourse.keySubjects.map((subject, idx) => (
                <span key={idx} className="subject-tag">
                  {subject}
                </span>
              ))}
            </div>
          </div>
        );

      case 'career':
        return (
          <div className="tab-content-card">
            <h3>Career Opportunities</h3>

            <div className="career-grid">
              {currentCourse.career.map((career, idx) => (
                <div key={idx} className="career-item">
                  <FaCheckCircle />
                  <span>{career}</span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'duration':
        return (
          <div className="tab-content-card">
            <h3>Course Duration</h3>
            <p>{currentCourse.duration}</p>
          </div>
        );

      case 'strength':
        return (
          <div className="tab-content-card">
            <h3>Program Strengths</h3>

            <div className="strength-grid">
              {currentCourse.strength.map((item, idx) => (
                <div key={idx} className="strength-item">
                  <FaCheckCircle />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="courses-page">

      {/* HERO */}
      <div className="courses-hero">
        <h1>Our Courses</h1>

        <p>
          Explore our academic programs designed for future leaders
        </p>

        <div className="underline"></div>
      </div>

      {/* BRANCHES */}
      <div className="branch-navigation">

        <div className="branch-header">
          <h2>
            <FaGraduationCap />
            All Branches
          </h2>

          <p>Choose your program</p>
        </div>

        <div className="branch-grid">
          {branches.map((branch) => (
            <button
              key={branch.id}
              className={`branch-btn ${
                activeBranch === branch.id ? 'active' : ''
              }`}
              onClick={() => setActiveBranch(branch.id)}
            >
              <span className="branch-icon">
                {branch.icon}
              </span>

              <span className="branch-name">
                {branch.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* DETAILS */}
      <div className="course-details-section">

        <div className="course-header">
          <h2>{currentCourse.name}</h2>

          <div className="course-meta">

            <div className="meta-item">
              <FaClock />
              <span>{currentCourse.duration}</span>
            </div>

            <div className="meta-item">
              <FaTrophy />
              <span>
                Avg Package: {currentCourse.averagePackage}
              </span>
            </div>

            <div className="meta-item">
              <FaChartLine />
              <span>
                Highest: {currentCourse.highestPackage}
              </span>
            </div>

          </div>
        </div>

        {/* TABS */}
        <div className="course-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`tab-btn ${
                activeTab === tab.id ? 'active' : ''
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* CONTENT */}
        <div className="tab-content">
          {renderTabContent()}
        </div>

        {/* RECRUITERS */}
        <div className="top-recruiters">
          <h3>
            <FaUsers />
            Top Recruiters
          </h3>

          <div className="recruiters-grid">
            {currentCourse.topRecruiters.map((recruiter, idx) => (
              <span
                key={idx}
                className="recruiter-tag"
              >
                {recruiter}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="courses-cta">
        <h2>Ready to Start Your Journey?</h2>

        <p>
          Apply now and secure your seat in your dream program
        </p>

        <button className="apply-now-btn">
          Apply Now
          <FaArrowRight />
        </button>
      </div>
    </div>
  );
};

export default Courses;