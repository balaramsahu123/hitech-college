import React, { useState } from 'react';
import { 
  FaGraduationCap, 
  FaClock, 
  FaCheckCircle, 
  FaChartLine, 
  FaUsers, 
  FaLaptopCode,
  FaMicrochip,
  FaCogs,
  FaBuilding,
  FaBolt,
  FaChartBar,
  FaDatabase,
  FaRobot,
  FaShieldAlt,
  FaNetworkWired,
  FaBrain,
  FaHardHat,
  FaRuler,
  FaDraftingCompass,
  FaCalculator,
  FaClipboardList,
  FaStar,
  FaTrophy,
  FaBullseye,
  FaBriefcase,
  FaBookOpen,
  FaUserGraduate,
  FaArrowRight
} from 'react-icons/fa';
import './Courses.css';

const Courses = () => {
  const [activeBranch, setActiveBranch] = useState('cse');
  const [activeTab, setActiveTab] = useState('objective');

  const branches = [
    { id: 'cse', name: 'Computer Science & Engineering', icon: <FaLaptopCode /> },
    { id: 'ece', name: 'Electronics & Communication Engg.', icon: <FaMicrochip /> },
    { id: 'me', name: 'Mechanical Engineering', icon: <FaCogs /> },
    { id: 'ce', name: 'Civil Engineering', icon: <FaBuilding /> },
    { id: 'ee', name: 'Electrical Engineering', icon: <FaBolt /> },
    { id: 'cse-ai', name: 'CSE (AI & ML)', icon: <FaBrain /> },
    { id: 'cse-ds', name: 'CSE (Data Science)', icon: <FaDatabase /> },
    { id: 'cse-cyber', name: 'CSE (Cyber Security)', icon: <FaShieldAlt /> },
    { id: 'diploma-cse', name: 'Diploma in CSE', icon: <FaLaptopCode /> },
    { id: 'diploma-me', name: 'Diploma in Mechanical', icon: <FaCogs /> },
    { id: 'diploma-ce', name: 'Diploma in Civil', icon: <FaBuilding /> },
    { id: 'diploma-ee', name: 'Diploma in Electrical', icon: <FaBolt /> }
  ];

  const courseData = {
    cse: {
      name: "Computer Science & Engineering",
      duration: "4 Years (8 Semesters)",
      eligibility: "10+2 with Physics, Mathematics & Chemistry/Computer Science with minimum 50% marks (45% for reserved categories)",
      objective: "To produce competent computer science professionals with strong theoretical foundations and practical skills in software development, algorithms, and system design.",
      keySubjects: [
        "Data Structures & Algorithms", "Database Management Systems", "Operating Systems",
        "Computer Networks", "Software Engineering", "Web Technologies",
        "Artificial Intelligence", "Machine Learning", "Cloud Computing"
      ],
      career: [
        "Software Developer", "Full Stack Developer", "System Analyst",
        "Database Administrator", "Network Engineer", "Cloud Architect",
        "AI/ML Engineer", "IT Consultant", "Cybersecurity Analyst"
      ],
      strength: [
        "State-of-the-art Computer Labs with 200+ systems",
        "Industry tie-ups with Microsoft, Google, Amazon",
        "Regular coding competitions and hackathons",
        "Experienced faculty with industry background",
        "100% placement assistance"
      ],
      topRecruiters: ["TCS", "Infosys", "Wipro", "Microsoft", "Amazon", "Google", "IBM", "Accenture"],
      averagePackage: "4.5 - 6.5 LPA",
      highestPackage: "24 LPA"
    },
    ece: {
      name: "Electronics & Communication Engineering",
      duration: "4 Years (8 Semesters)",
      eligibility: "10+2 with Physics, Mathematics & Chemistry with minimum 50% marks (45% for reserved categories)",
      objective: "To develop skilled electronics engineers capable of designing, developing, and maintaining electronic systems and communication networks.",
      keySubjects: [
        "Analog & Digital Electronics", "Microprocessors & Microcontrollers",
        "Communication Systems", "Signal Processing", "VLSI Design",
        "Embedded Systems", "IoT", "Wireless Communication"
      ],
      career: [
        "Electronics Engineer", "Embedded Systems Engineer", "VLSI Designer",
        "Network Engineer", "Telecom Engineer", "IoT Developer",
        "Signal Processing Engineer", "Hardware Designer"
      ],
      strength: [
        "Advanced Electronics and Communication Labs",
        "Industry collaboration with BSNL, ISRO",
        "Research projects in IoT and Embedded Systems",
        "Well-equipped VLSI design lab",
        "Regular workshops and industrial visits"
      ],
      topRecruiters: ["Qualcomm", "Intel", "Texas Instruments", "Samsung", "Honeywell", "Bosch"],
      averagePackage: "4 - 6 LPA",
      highestPackage: "18 LPA"
    },
    me: {
      name: "Mechanical Engineering",
      duration: "4 Years (8 Semesters)",
      eligibility: "10+2 with Physics, Mathematics & Chemistry with minimum 50% marks (45% for reserved categories)",
      objective: "To produce mechanical engineers with expertise in design, manufacturing, thermal engineering, and modern manufacturing techniques.",
      keySubjects: [
        "Thermodynamics", "Fluid Mechanics", "Machine Design",
        "Manufacturing Processes", "CAD/CAM", "Robotics",
        "Heat & Mass Transfer", "Automobile Engineering"
      ],
      career: [
        "Mechanical Engineer", "Design Engineer", "Production Engineer",
        "Quality Control Engineer", "Maintenance Engineer", "Automobile Engineer",
        "Thermal Engineer", "Robotics Engineer"
      ],
      strength: [
        "Modern workshops with CNC machines",
        "CAD/CAM software training",
        "Industry tie-ups with Tata Motors, L&T",
        "Research facilities in renewable energy",
        "Strong alumni network in core industries"
      ],
      topRecruiters: ["Tata Motors", "L&T", "Mahindra", "BHEL", "Maruti Suzuki", "Bosch"],
      averagePackage: "3.5 - 5.5 LPA",
      highestPackage: "15 LPA"
    },
    ce: {
      name: "Civil Engineering",
      duration: "4 Years (8 Semesters)",
      eligibility: "10+2 with Physics, Mathematics & Chemistry with minimum 50% marks (45% for reserved categories)",
      objective: "To prepare civil engineers capable of planning, designing, and executing infrastructure projects with sustainable practices.",
      keySubjects: [
        "Structural Analysis", "Geotechnical Engineering", "Transportation Engineering",
        "Environmental Engineering", "Construction Management", "Surveying",
        "Hydrology", "Building Materials"
      ],
      career: [
        "Civil Engineer", "Structural Engineer", "Construction Manager",
        "Project Manager", "Urban Planner", "Environmental Engineer",
        "Transportation Engineer", "Surveyor"
      ],
      strength: [
        "Advanced surveying equipment including total station",
        "Material testing laboratory",
        "Industry projects with government agencies",
        "Expert faculty with real-world experience",
        "Green building and sustainable design focus"
      ],
      topRecruiters: ["L&T", "Shapoorji Pallonji", "Gammon", "Sobha", "NCC", "PWD"],
      averagePackage: "3.5 - 5 LPA",
      highestPackage: "14 LPA"
    },
    ee: {
      name: "Electrical Engineering",
      duration: "4 Years (8 Semesters)",
      eligibility: "10+2 with Physics, Mathematics & Chemistry with minimum 50% marks (45% for reserved categories)",
      objective: "To develop electrical engineers proficient in power systems, control systems, and renewable energy technologies.",
      keySubjects: [
        "Power Systems", "Electrical Machines", "Control Systems",
        "Power Electronics", "Renewable Energy", "Switchgear & Protection",
        "Electric Drives", "Digital Electronics"
      ],
      career: [
        "Electrical Engineer", "Power Systems Engineer", "Control Engineer",
        "Renewable Energy Specialist", "Maintenance Engineer", "Grid Operator",
        "Instrumentation Engineer"
      ],
      strength: [
        "High voltage and power systems lab",
        "Renewable energy research center",
        "Industry collaboration with state electricity board",
        "Hands-on training in electrical machines",
        "Smart grid and automation focus"
      ],
      topRecruiters: ["Siemens", "ABB", "BHEL", "NTPC", "Power Grid", "L&T"],
      averagePackage: "3.5 - 5.5 LPA",
      highestPackage: "16 LPA"
    },
    'cse-ai': {
      name: "CSE (Artificial Intelligence & Machine Learning)",
      duration: "4 Years (8 Semesters)",
      eligibility: "10+2 with Physics, Mathematics & Computer Science with minimum 50% marks",
      objective: "To create AI specialists capable of developing intelligent systems using machine learning, deep learning, and data science techniques.",
      keySubjects: [
        "Python Programming", "Machine Learning", "Deep Learning",
        "Natural Language Processing", "Computer Vision", "Big Data Analytics",
        "Reinforcement Learning", "Cloud Computing"
      ],
      career: [
        "AI/ML Engineer", "Data Scientist", "NLP Engineer",
        "Computer Vision Engineer", "Research Scientist", "Business Intelligence Analyst",
        "AI Consultant", "Robotics Engineer"
      ],
      strength: [
        "Dedicated AI/ML research lab",
        "High-performance computing cluster",
        "Industry projects with leading tech companies",
        "Research publications in top conferences",
        "Placements in top product companies"
      ],
      topRecruiters: ["Google", "Microsoft", "Amazon", "Flipkart", "Uber", "IBM"],
      averagePackage: "6 - 9 LPA",
      highestPackage: "35 LPA"
    },
    mba: {
      name: "Master of Business Administration (MBA)",
      duration: "2 Years (4 Semesters)",
      eligibility: "Bachelor's degree with minimum 50% marks (45% for reserved categories) + Valid score in CAT/MAT/OMAT",
      objective: "To develop future business leaders with strategic thinking, analytical skills, and ethical leadership qualities.",
      keySubjects: [
        "Marketing Management", "Financial Management", "Human Resource Management",
        "Operations Management", "Business Analytics", "Strategic Management",
        "Organizational Behavior", "Entrepreneurship"
      ],
      career: [
        "Marketing Manager", "Financial Analyst", "HR Manager",
        "Operations Manager", "Business Consultant", "Product Manager",
        "Investment Banker", "Entrepreneur"
      ],
      strength: [
        "Industry-integrated curriculum",
        "Corporate mentorship program",
        "Live projects with companies",
        "Leadership development programs",
        "Excellent placement record"
      ],
      topRecruiters: ["Deloitte", "KPMG", "EY", "PwC", "HDFC Bank", "ICICI Bank", "Amazon", "Flipkart"],
      averagePackage: "5 - 8 LPA",
      highestPackage: "22 LPA"
    }
  };

  const getCourseData = () => {
    return courseData[activeBranch] || courseData.cse;
  };

  const currentCourse = getCourseData();

  const tabs = [
    { id: 'objective', label: 'Objective', icon: <FaBullseye /> },
    { id: 'eligibility', label: 'Eligibility', icon: <FaUserGraduate /> },
    { id: 'keySubjects', label: 'Key Subjects', icon: <FaBookOpen /> },
    { id: 'career', label: 'Career', icon: <FaBriefcase /> },
    { id: 'duration', label: 'Duration', icon: <FaClock /> },
    { id: 'strength', label: 'Strength', icon: <FaStar /> }
  ];

  const renderTabContent = () => {
    switch(activeTab) {
      case 'objective':
        return (
          <div className="tab-content-card">
            <h3><FaBullseye /> Course Objective</h3>
            <p>{currentCourse.objective}</p>
          </div>
        );
      case 'eligibility':
        return (
          <div className="tab-content-card">
            <h3><FaUserGraduate /> Eligibility Criteria</h3>
            <p>{currentCourse.eligibility}</p>
          </div>
        );
      case 'keySubjects':
        return (
          <div className="tab-content-card">
            <h3><FaBookOpen /> Key Subjects</h3>
            <div className="subjects-grid">
              {currentCourse.keySubjects?.map((subject, idx) => (
                <span key={idx} className="subject-tag">{subject}</span>
              ))}
            </div>
          </div>
        );
      case 'career':
        return (
          <div className="tab-content-card">
            <h3><FaBriefcase /> Career Opportunities</h3>
            <div className="career-grid">
              {currentCourse.career?.map((career, idx) => (
                <div key={idx} className="career-item">
                  <FaCheckCircle className="career-icon" />
                  <span>{career}</span>
                </div>
              ))}
            </div>
          </div>
        );
      case 'duration':
        return (
          <div className="tab-content-card">
            <h3><FaClock /> Course Duration</h3>
            <p>{currentCourse.duration}</p>
            <div className="duration-details">
              <div className="duration-item">
                <strong>Total Semesters:</strong> {currentCourse.duration.includes('4') ? '8 Semesters' : '4 Semesters'}
              </div>
              <div className="duration-item">
                <strong>Examination Pattern:</strong> Semester-wise
              </div>
              <div className="duration-item">
                <strong>Internship:</strong> Mandatory (6-8 weeks)
              </div>
            </div>
          </div>
        );
      case 'strength':
        return (
          <div className="tab-content-card">
            <h3><FaStar /> Program Strengths</h3>
            <div className="strength-grid">
              {currentCourse.strength?.map((strength, idx) => (
                <div key={idx} className="strength-item">
                  <FaCheckCircle className="strength-icon" />
                  <span>{strength}</span>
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
      {/* Hero Section */}
      <div className="courses-hero">
        <h1>Our Courses</h1>
        <p>Explore our comprehensive range of academic programs designed for future leaders</p>
        <div className="underline"></div>
      </div>

      {/* Branch Navigation */}
      <div className="branch-navigation">
        <div className="branch-header">
          <h2><FaGraduationCap /> All Branches</h2>
          <p>Choose your program to explore detailed information</p>
        </div>
        <div className="branch-grid">
          {branches.map((branch) => (
            <button
              key={branch.id}
              className={`branch-btn ${activeBranch === branch.id ? 'active' : ''}`}
              onClick={() => setActiveBranch(branch.id)}
            >
              <span className="branch-icon">{branch.icon}</span>
              <span className="branch-name">{branch.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Course Details Section */}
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
              <span>Avg Package: {currentCourse.averagePackage}</span>
            </div>
            <div className="meta-item">
              <FaChartLine />
              <span>Highest: {currentCourse.highestPackage}</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="course-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {renderTabContent()}
        </div>

        {/* Top Recruiters */}
        {currentCourse.topRecruiters && (
          <div className="top-recruiters">
            <h3><FaUsers /> Top Recruiters</h3>
            <div className="recruiters-grid">
              {currentCourse.topRecruiters.map((recruiter, idx) => (
                <span key={idx} className="recruiter-tag">{recruiter}</span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* CTA Section */}
      <div className="courses-cta">
        <h2>Ready to Start Your Journey?</h2>
        <p>Apply now for the academic year 2025-26 and secure your seat in your dream program</p>
        <button className="apply-now-btn">
          Apply Now <FaArrowRight />
        </button>
      </div>
    </div>
  );
};

export default Courses;