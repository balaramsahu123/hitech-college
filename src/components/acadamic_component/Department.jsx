import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaUniversity, 
  FaChartLine, 
  FaUserGraduate, 
  FaDoorOpen,
  FaFileDownload,
  FaCalendarAlt,
  FaBuilding,
  FaUsers,
  FaCheckCircle,
  FaExclamationTriangle,
  FaChartBar,
  FaGraduationCap
} from 'react-icons/fa';
import './Department.css';

const Department = () => {
  const [activeYear, setActiveYear] = useState('2026-2027');
  const [activeSemester, setActiveSemester] = useState('3RD YEAR/6TH SEM');
  const [hoveredRow, setHoveredRow] = useState(null);
  const [viewMode, setViewMode] = useState('yearly');

  // Year tabs configuration
  const yearTabs = [ '2024-2025', '2025-2026', '2026-2027'];

  // Complete data with 1st Year, 2nd Year, 3rd Year strength for each department
  const departmentStrengthData = {
    
    '2024-2025': [
      { department: 'AE&IE', firstYear: 31, secondYear: 34, thirdYear: 31, total: 96 },
      { department: 'CIVIL', firstYear: 94, secondYear: 69, thirdYear: 94, total: 257 },
      { department: 'CSE', firstYear: 31, secondYear: 31, thirdYear: 31, total: 93 },
      { department: 'ELECTRICAL', firstYear: 65, secondYear: 63, thirdYear: 65, total: 193 },
      { department: 'MECHANICAL', firstYear: 95, secondYear: 126, thirdYear: 95, total: 316 }
    ],
    '2025-2026': [
      { department: 'AE&IE', firstYear: 31, secondYear: 35, thirdYear: 37, total: 103 },
      { department: 'CIVIL', firstYear: 45, secondYear: 90, thirdYear: 44, total: 179 },
      { department: 'CSE', firstYear: 28, secondYear: 31, thirdYear: 27, total: 86 },
      { department: 'ELECTRICAL', firstYear: 63, secondYear: 89, thirdYear: 78, total: 230 },
      { department: 'MECHANICAL', firstYear: 95, secondYear: 101, thirdYear: 106, total: 302 }
    ],
    '2026-2027': [
      { department: 'AE&IE', firstYear: 31, secondYear: 35, thirdYear: 37, total: 103 },
      { department: 'CIVIL', firstYear: 45, secondYear: 90, thirdYear: 44, total: 179 },
      { department: 'CSE', firstYear: 26, secondYear: 29, thirdYear: 27, total: 82 },
      { department: 'ELECTRICAL', firstYear: 63, secondYear: 89, thirdYear: 78, total: 230 },
      { department: 'MECHANICAL', firstYear: 94, secondYear: 101, thirdYear: 106, total: 301 }
    ]
  };

  // Semester-wise data for each academic year
  const semesterData = {
    
    '2024-2025': {
      '3RD YEAR/6TH SEM': [
        { department: 'CVL', totalStudents: 46 },
        { department: 'ELECT', totalStudents: 80 },
        { department: 'MECH', totalStudents: 108 },
        { department: 'AE&IE', totalStudents: 39 },
        { department: 'CSE', totalStudents: 29 }
      ],
      '4TH SEM': [
        { department: 'CVL', totalStudents: 91 },
        { department: 'ELECT', totalStudents: 103 },
        { department: 'MECH', totalStudents: 37 },
        { department: 'AE&IE', totalStudents: 31 },
        { department: 'CSE', totalStudents: 31 }
      ],
      '5TH YEAR/2ND SEM': [
        { department: 'CVL', totalStudents: 65 },
        { department: 'ELECT', totalStudents: 96 },
        { department: 'MECH', totalStudents: 33 },
        { department: 'AE&IE', totalStudents: 28 },
        { department: 'CSE', totalStudents: 28 }
      ]
    },
    '2025-2026': {
      '3RD YEAR/6TH SEM': [
        { department: 'CVL', totalStudents: 44 },
        { department: 'ELECT', totalStudents: 78 },
        { department: 'MECH', totalStudents: 106 },
        { department: 'AE&IE', totalStudents: 37 },
        { department: 'CSE', totalStudents: 27 }
      ],
      '4TH SEM': [
        { department: 'CVL', totalStudents: 89 },
        { department: 'ELECT', totalStudents: 101 },
        { department: 'MECH', totalStudents: 35 },
        { department: 'AE&IE', totalStudents: 29 },
        { department: 'CSE', totalStudents: 29 }
      ],
      '5TH YEAR/2ND SEM': [
        { department: 'CVL', totalStudents: 63 },
        { department: 'ELECT', totalStudents: 94 },
        { department: 'MECH', totalStudents: 31 },
        { department: 'AE&IE', totalStudents: 26 },
        { department: 'CSE', totalStudents: 26 }
      ]
    },
    '2026-2027': {
      '3RD YEAR/6TH SEM': [
        { department: 'CVL', totalStudents: 48 },
        { department: 'ELECT', totalStudents: 82 },
        { department: 'MECH', totalStudents: 110 },
        { department: 'AE&IE', totalStudents: 42 },
        { department: 'CSE', totalStudents: 30 }
      ],
      '4TH SEM': [
        { department: 'CVL', totalStudents: 95 },
        { department: 'ELECT', totalStudents: 108 },
        { department: 'MECH', totalStudents: 40 },
        { department: 'AE&IE', totalStudents: 35 },
        { department: 'CSE', totalStudents: 33 }
      ],
      '5TH YEAR/2ND SEM': [
        { department: 'CVL', totalStudents: 68 },
        { department: 'ELECT', totalStudents: 100 },
        { department: 'MECH', totalStudents: 36 },
        { department: 'AE&IE', totalStudents: 32 },
        { department: 'CSE', totalStudents: 30 }
      ]
    }
  };

  const currentYearData = departmentStrengthData[activeYear];
  const currentSemesterDataForYear = semesterData[activeYear]?.[activeSemester];
  const semesterTotal = currentSemesterDataForYear?.reduce((sum, dept) => sum + dept.totalStudents, 0) || 0;

  // Year-wise totals
  const yearWiseTotals = {
    firstYear: currentYearData?.reduce((sum, dept) => sum + dept.firstYear, 0) || 0,
    secondYear: currentYearData?.reduce((sum, dept) => sum + dept.secondYear, 0) || 0,
    thirdYear: currentYearData?.reduce((sum, dept) => sum + dept.thirdYear, 0) || 0,
    grandTotal: currentYearData?.reduce((sum, dept) => sum + dept.total, 0) || 0
  };

  const semesterOptions = ['3RD YEAR/6TH SEM', '4TH SEM', '5TH YEAR/2ND SEM'];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
    hover: { scale: 1.05, transition: { duration: 0.2 } }
  };

  const tableRowVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
    hover: { scale: 1.01, backgroundColor: "#f8f9fa", transition: { duration: 0.2 } }
  };

  return (
    <motion.div 
      className="dept-reports-container"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="dept-reports-header">
        <motion.div variants={itemVariants}>
          <h2 className="dept-reports-title">
            <FaChartLine /> STUDENT STRENGTH REPORT
          </h2>
        </motion.div>
        <motion.p variants={itemVariants} className="dept-reports-subtitle">
          Complete Department-wise Student Strength (1st Year, 2nd Year, 3rd Year)
        </motion.p>
      </div>

      {/* Year Tabs */}
      <motion.div className="dept-year-tabs-main" variants={itemVariants}>
        {yearTabs.map((year) => (
          <motion.button
            key={year}
            className={`dept-year-tab-main ${activeYear === year ? 'dept-active-main' : ''}`}
            onClick={() => setActiveYear(year)}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <FaCalendarAlt />
            {year}
            {activeYear === year && (
              <motion.span
                className="dept-tab-indicator-main"
                layoutId="activeYear"
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            )}
          </motion.button>
        ))}
      </motion.div>

      {/* Current Year Display */}
      <motion.div className="current-year-badge" variants={itemVariants}>
        <span>📅 Currently Viewing: <strong>{activeYear}</strong></span>
      </motion.div>

      {/* View Mode Toggle */}
      <motion.div className="dept-view-toggle" variants={itemVariants}>
        <button 
          className={`toggle-btn ${viewMode === 'yearly' ? 'active' : ''}`}
          onClick={() => setViewMode('yearly')}
        >
          <FaGraduationCap /> Year-wise Strength (1st, 2nd, 3rd Year)
        </button>
        {/* <button 
          className={`toggle-btn ${viewMode === 'semester' ? 'active' : ''}`}
          onClick={() => setViewMode('semester')}
        >
          <FaCalendarAlt /> Semester-wise Details
        </button> */}
      </motion.div>

      {viewMode === 'yearly' ? (
        <>
          {/* Statistics Cards */}
          <motion.div className="dept-stats-cards" variants={itemVariants}>
            <motion.div className="dept-stat-card" variants={cardVariants} whileHover="hover">
              <div className="dept-stat-icon">
                <FaUserGraduate />
              </div>
              <div className="dept-stat-info">
                <h3>1st Year Total</h3>
                <motion.p key={yearWiseTotals.firstYear}>{yearWiseTotals.firstYear}</motion.p>
              </div>
            </motion.div>
            <motion.div className="dept-stat-card" variants={cardVariants} whileHover="hover">
              <div className="dept-stat-icon">
                <FaUserGraduate />
              </div>
              <div className="dept-stat-info">
                <h3>2nd Year Total</h3>
                <motion.p key={yearWiseTotals.secondYear}>{yearWiseTotals.secondYear}</motion.p>
              </div>
            </motion.div>
            <motion.div className="dept-stat-card" variants={cardVariants} whileHover="hover">
              <div className="dept-stat-icon">
                <FaUserGraduate />
              </div>
              <div className="dept-stat-info">
                <h3>3rd Year Total</h3>
                <motion.p key={yearWiseTotals.thirdYear}>{yearWiseTotals.thirdYear}</motion.p>
              </div>
            </motion.div>
            <motion.div className="dept-stat-card grand-total-card" variants={cardVariants} whileHover="hover">
              <div className="dept-stat-icon">
                <FaUsers />
              </div>
              <div className="dept-stat-info">
                <h3>GRAND TOTAL</h3>
                <motion.p key={yearWiseTotals.grandTotal} className="grand-total-text">
                  {yearWiseTotals.grandTotal}
                </motion.p>
              </div>
            </motion.div>
          </motion.div>

          {/* Year-wise Data Table */}
          <motion.div className="dept-table-wrapper" variants={itemVariants}>
            {/* <div className="dept-table-header">
              <h3><FaBuilding /> Department-wise Yearly Strength Breakdown</h3>
              <p className="table-note">Academic Year {activeYear} - 1st, 2nd & 3rd Year Student Strength</p>
            </div> */}
            <table className="dept-reports-table dept-yearly-table">
              <thead>
                <tr>
                  <th>S.No.</th>
                  <th>Department</th>
                  <th>1st Year</th>
                  <th>2nd Year</th>
                  <th>3rd Year</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence mode="wait">
                  {currentYearData?.map((dept, index) => (
                    <motion.tr
                      key={`${activeYear}-${index}`}
                      variants={tableRowVariants}
                      initial="hidden"
                      animate="visible"
                      exit={{ opacity: 0, x: -20 }}
                      whileHover="hover"
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      <td>{index + 1}</td>
                      <td className="dept-name-cell">
                        <FaBuilding className="dept-icon" />
                        {dept.department}
                      </td>
                      <td className="strength-cell first-year">{dept.firstYear}</td>
                      <td className="strength-cell second-year">{dept.secondYear}</td>
                      <td className="strength-cell third-year">{dept.thirdYear}</td>
                      <td className="strength-cell total-cell">{dept.total}</td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
              <tfoot>
                <motion.tr className="dept-total-row">
                  <td colSpan="2"><strong>TOTAL - {activeYear}</strong></td>
                  <td><strong>{yearWiseTotals.firstYear}</strong></td>
                  <td><strong>{yearWiseTotals.secondYear}</strong></td>
                  <td><strong>{yearWiseTotals.thirdYear}</strong></td>
                  <td><strong>{yearWiseTotals.grandTotal}</strong></td>
                </motion.tr>
              </tfoot>
            </table>
          </motion.div>
        </>
      ) : (
        <>
          {/* Semester Tabs */}
          <motion.div className="dept-semester-tabs" variants={itemVariants}>
            {semesterOptions.map((semester) => (
              <motion.button
                key={semester}
                className={`dept-semester-tab ${activeSemester === semester ? 'dept-active' : ''}`}
                onClick={() => setActiveSemester(semester)}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaCalendarAlt />
                {semester}
                {activeSemester === semester && (
                  <motion.span className="dept-tab-indicator" layoutId="activeSemester" />
                )}
              </motion.button>
            ))}
          </motion.div>

          {/* Semester Statistics Cards */}
          <motion.div className="dept-stats-cards" variants={itemVariants}>
            <motion.div className="dept-stat-card" variants={cardVariants} whileHover="hover">
              <div className="dept-stat-icon">
                <FaUniversity />
              </div>
              <div className="dept-stat-info">
                <h3>Academic Year</h3>
                <p className="dept-stat-sub">{activeYear}</p>
              </div>
            </motion.div>
            <motion.div className="dept-stat-card" variants={cardVariants} whileHover="hover">
              <div className="dept-stat-icon">
                <FaCalendarAlt />
              </div>
              <div className="dept-stat-info">
                <h3>Current Semester</h3>
                <p className="dept-stat-sub">{activeSemester}</p>
                <motion.p key={semesterTotal}>{semesterTotal}</motion.p>
              </div>
            </motion.div>
            <motion.div className="dept-stat-card" variants={cardVariants} whileHover="hover">
              <div className="dept-stat-icon">
                <FaBuilding />
              </div>
              <div className="dept-stat-info">
                <h3>Total Branches</h3>
                <p>{currentSemesterDataForYear?.length || 5}</p>
              </div>
            </motion.div>
            <motion.div className="dept-stat-card grand-total-card" variants={cardVariants} whileHover="hover">
              <div className="dept-stat-icon">
                <FaUsers />
              </div>
              <div className="dept-stat-info">
                <h3>Year Total</h3>
                <p className="grand-total-text">{yearWiseTotals.grandTotal}</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Semester Data Table */}
          <motion.div className="dept-table-wrapper" variants={itemVariants}>
            <div className="dept-table-header">
              <h3><FaBuilding /> Semester-wise Department Breakdown</h3>
              <p className="table-note">{activeYear} - {activeSemester}</p>
            </div>
            <table className="dept-reports-table">
              <thead>
                <tr>
                  <th>S.No.</th>
                  <th>BRANCH</th>
                  <th>TOTAL STUDENTS</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence mode="wait">
                  {currentSemesterDataForYear?.map((dept, index) => (
                    <motion.tr
                      key={`${activeYear}-${activeSemester}-${index}`}
                      variants={tableRowVariants}
                      initial="hidden"
                      animate="visible"
                      exit={{ opacity: 0, x: -20 }}
                      whileHover="hover"
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      <td>{index + 1}</td>
                      <td className="dept-name-cell">
                        <FaBuilding className="dept-icon" />
                        {dept.department}
                      </td>
                      <td className="strength-cell">{dept.totalStudents}</td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
              <tfoot>
                <motion.tr className="dept-total-row">
                  <td colSpan="2"><strong>SEMESTER TOTAL</strong></td>
                  <td><strong>{semesterTotal}</strong></td>
                </motion.tr>
              </tfoot>
            </table>
          </motion.div>
        </>
      )}

      {/* Download Button */}
      <motion.div className="dept-download-section" variants={itemVariants}>
        <motion.button 
          className="dept-download-btn"
          onClick={() => window.print()}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          <FaFileDownload />
          Download Report
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default Department;