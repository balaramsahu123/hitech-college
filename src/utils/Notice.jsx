import {
  FaBullhorn,
  FaExclamationCircle,
  FaCalendarAlt,
  FaGraduationCap,
  FaMoneyBillWave,
  FaBriefcase
} from "react-icons/fa";

/* =========================
   NOTICE TYPES (Reusable)
========================= */
export const NOTICE_TYPES = {
  GENERAL: "general",
  IMPORTANT: "important",
  EXAM: "exam",
  ADMISSION: "admission",
  EVENT: "event",
  PLACEMENT: "placement"
};

/* =========================
   NOTICE CATEGORY STYLES
========================= */
export const noticeTypeConfig = {
  general: {
    label: "General",
    icon: <FaBullhorn />,
    color: "#3498db"
  },
  important: {
    label: "Important",
    icon: <FaExclamationCircle />,
    color: "#e74c3c"
  },
  exam: {
    label: "Examination",
    icon: <FaGraduationCap />,
    color: "#9b59b6"
  },
  admission: {
    label: "Admission",
    icon: <FaMoneyBillWave />,
    color: "#27ae60"
  },
  event: {
    label: "Events",
    icon: <FaCalendarAlt />,
    color: "#f39c12"
  },
  placement: {
    label: "Placement",
    icon: <FaBriefcase />,
    color: "#2c3e50"
  }
};

/* =========================
   MAIN NOTICE DATA
========================= */
export const notices = [
  {
    id: 1,
    title: "B.Tech Admission Open 2025-26",
    description: "Applications are open for all engineering branches.",
    type: NOTICE_TYPES.ADMISSION,
    date: "2025-01-15",
    link: "#",
    isNew: true
  },
  {
    id: 2,
    title: "Mid Semester Exam Schedule Released",
    description: "Check detailed timetable for all departments.",
    type: NOTICE_TYPES.EXAM,
    date: "2025-02-10",
    link: "#",
    isNew: true
  },
  {
    id: 3,
    title: "Campus Placement Drive - TCS",
    description: "Final year students can register before deadline.",
    type: NOTICE_TYPES.PLACEMENT,
    date: "2025-03-05",
    link: "#"
  },
  {
    id: 4,
    title: "Annual Tech Fest 2025",
    description: "Join the biggest technical event of the year.",
    type: NOTICE_TYPES.EVENT,
    date: "2025-03-20",
    link: "#"
  },
  {
    id: 5,
    title: "Fee Submission Last Date Extended",
    description: "Students can now pay fees till March 30.",
    type: NOTICE_TYPES.IMPORTANT,
    date: "2025-03-12",
    link: "#"
  },
  {
    id: 6,
    title: "Library Timing Updated",
    description: "Library will remain open till 10 PM.",
    type: NOTICE_TYPES.GENERAL,
    date: "2025-03-01",
    link: "#"
  }
];

/* =========================
   HELPER FUNCTIONS
========================= */

// Get notices by type
export const getNoticesByType = (type) => {
  return notices.filter((notice) => notice.type === type);
};

// Get latest notices
export const getLatestNotices = (limit = 5) => {
  return [...notices]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, limit);
};

// Get only new notices
export const getNewNotices = () => {
  return notices.filter((notice) => notice.isNew);
};