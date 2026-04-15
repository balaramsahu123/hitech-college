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
  FaExclamationTriangle
} from 'react-icons/fa';
import './Department.css';

const Department = () => {
  const [activeYear, setActiveYear] = useState('2025-2026');
  const [hoveredRow, setHoveredRow] = useState(null);

  const reportsData = {
    '2025-2026': [
      { department: 'AE&IE', sanctioned: 30, admitted: 4, totalStudents: 31, left: 3 },
      { department: 'CIVIL', sanctioned: 90, admitted: 13, totalStudents: 45, left: 58 },
      { department: 'COMPUTER SCIENCE AND ENGINEERING', sanctioned: 30, admitted: 5, totalStudents: 28, left: 7 },
      { department: 'ELECTRICAL', sanctioned: 60, admitted: 9, totalStudents: 63, left: 6 },
      { department: 'MECHANICAL', sanctioned: 90, admitted: 14, totalStudents: 95, left: 9 }
    ],
    '2024-2025': [
      { department: 'AE&IE', sanctioned: 30, admitted: 4, totalStudents: 31, left: 3 },
      { department: 'CIVIL', sanctioned: 90, admitted: 13, totalStudents: 94, left: 9 },
      { department: 'COMPUTER SCIENCE AND ENGINEERING', sanctioned: 30, admitted: 5, totalStudents: 31, left: 4 },
      { department: 'ELECTRICAL', sanctioned: 60, admitted: 9, totalStudents: 65, left: 4 },
      { department: 'MECHANICAL', sanctioned: 90, admitted: 14, totalStudents: 95, left: 9 }
    ],
    '2023-2024': [
      { department: 'AE&IE', sanctioned: 30, admitted: 5, totalStudents: 34, left: 1 },
      { department: 'CIVIL', sanctioned: 120, admitted: 18, totalStudents: 69, left: 69 },
      { department: 'COMPUTER SCIENCE AND ENGINEERING', sanctioned: 30, admitted: 4, totalStudents: 31, left: 3 },
      { department: 'ELECTRICAL', sanctioned: 60, admitted: 9, totalStudents: 63, left: 6 },
      { department: 'MECHANICAL', sanctioned: 120, admitted: 18, totalStudents: 126, left: 12 }
    ]
  };

  const currentData = reportsData[activeYear];

  // Calculate totals
  const totals = currentData.reduce((acc, dept) => ({
    sanctioned: acc.sanctioned + dept.sanctioned,
    admitted: acc.admitted + dept.admitted,
    totalStudents: acc.totalStudents + dept.totalStudents,
    left: acc.left + dept.left
  }), { sanctioned: 0, admitted: 0, totalStudents: 0, left: 0 });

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
      className="reports-container"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="reports-header">
        <motion.div variants={itemVariants}>
          <h2 className="reports-title">
            <FaChartLine /> Our Department
          </h2>
        </motion.div>
        <motion.p variants={itemVariants} className="reports-subtitle">
          Student Enrollment & Department wise Data Report
        </motion.p>
      </div>

      {/* Year Tabs with Motion */}
      <motion.div className="year-tabs" variants={itemVariants}>
        {Object.keys(reportsData).map((year) => (
          <motion.button
            key={year}
            className={`year-tab ${activeYear === year ? 'active' : ''}`}
            onClick={() => setActiveYear(year)}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <FaCalendarAlt />
            {year}
            {activeYear === year && (
              <motion.span
                className="tab-indicator"
                layoutId="activeYear"
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            )}
          </motion.button>
        ))}
      </motion.div>

      {/* Statistics Cards */}
      <motion.div className="stats-cards" variants={itemVariants}>
        <motion.div
          className="stat-card"
          variants={cardVariants}
          whileHover="hover"
        >
          <div className="stat-icon">
            <FaUniversity />
          </div>
          <div className="stat-info">
            <h3>Total Sanctioned</h3>
            <motion.p
              key={totals.sanctioned}
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {totals.sanctioned}
            </motion.p>
          </div>
        </motion.div>

        <motion.div
          className="stat-card"
          variants={cardVariants}
          whileHover="hover"
        >
          <div className="stat-icon">
            <FaUserGraduate />
          </div>
          <div className="stat-info">
            <h3>Total Admitted</h3>
            <motion.p
              key={totals.admitted}
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {totals.admitted}
            </motion.p>
          </div>
        </motion.div>

        <motion.div
          className="stat-card"
          variants={cardVariants}
          whileHover="hover"
        >
          <div className="stat-icon">
            <FaUsers />
          </div>
          <div className="stat-info">
            <h3>Total Students</h3>
            <motion.p
              key={totals.totalStudents}
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {totals.totalStudents}
            </motion.p>
          </div>
        </motion.div>

        <motion.div
          className="stat-card"
          variants={cardVariants}
          whileHover="hover"
        >
          <div className="stat-icon">
            <FaDoorOpen />
          </div>
          <div className="stat-info">
            <h3>Left</h3>
            <motion.p
              key={totals.left}
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              style={{ color: totals.left > 100 ? '#dc3545' : totals.left > 50 ? '#fd7e14' : '#28a745' }}
            >
              {totals.left}
            </motion.p>
          </div>
        </motion.div>
      </motion.div>

      {/* Data Table */}
      <motion.div className="table-wrapper" variants={itemVariants}>
        <table className="reports-table">
          <thead>
            <tr>
              <th>S.No.</th>
              <th>Department</th>
              <th>Sanctioned Strength</th>
              <th>Admitted</th>
              <th>Total Students</th>
              <th>Left</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence mode="wait">
              {currentData.map((dept, index) => (
                <motion.tr
                  key={`${activeYear}-${index}`}
                  variants={tableRowVariants}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, x: -20 }}
                  whileHover="hover"
                  onHoverStart={() => setHoveredRow(index)}
                  onHoverEnd={() => setHoveredRow(null)}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <td>{index + 1}</td>
                  <td className="dept-name">
                    <FaBuilding className="dept-icon" />
                    {dept.department}
                  </td>
                  <td>{dept.sanctioned}</td>
                  <td>{dept.admitted}</td>
                  <td>{dept.totalStudents}</td>
                  <td className={dept.left > 50 ? 'high-left' : dept.left > 20 ? 'medium-left' : ''}>
                    <div className="left-indicator">
                      {dept.left > 50 && <FaExclamationTriangle className="warning-icon" />}
                      {dept.left === 0 && <FaCheckCircle className="success-icon" />}
                      {dept.left}
                    </div>
                    {hoveredRow === index && dept.left > 50 && (
                      <motion.div
                        className="tooltip"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                      >
                        High dropout rate!
                      </motion.div>
                    )}
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
          <tfoot>
            <motion.tr 
              className="total-row"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <td colSpan="2"><strong>Total</strong></td>
              <td><strong>{totals.sanctioned}</strong></td>
              <td><strong>{totals.admitted}</strong></td>
              <td><strong>{totals.totalStudents}</strong></td>
              <td><strong>{totals.left}</strong></td>
            </motion.tr>
          </tfoot>
        </table>
      </motion.div>

      {/* Download Button */}
      <motion.div 
        className="download-section"
        variants={itemVariants}
      >
        <motion.button 
          className="download-btn"
          onClick={() => window.print()}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          <FaFileDownload />
          Download Report
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default Department;