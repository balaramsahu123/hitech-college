import {
  FaBullhorn,
  FaExclamationCircle,
  FaCalendarAlt,
  FaGraduationCap,
  FaMoneyBillWave,
  FaBriefcase,
  FaNewspaper,
  FaFileDownload,
  FaChalkboardTeacher,
  FaMusic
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
  PLACEMENT: "placement",
  NEWS: "news",
  ACADEMIC: "academic",
  WORKSHOP: "workshop",
  CULTURAL: "cultural"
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
  },
  news: {
    label: "News",
    icon: <FaNewspaper />,
    color: "#e67e22"
  },
  academic: {
    label: "Academic",
    icon: <FaChalkboardTeacher />,
    color: "#1abc9c"
  },
  workshop: {
    label: "Workshop",
    icon: <FaGraduationCap />,
    color: "#e84393"
  },
  cultural: {
    label: "Cultural",
    icon: <FaMusic />,
    color: "#fd79a8"
  }
};

/* =========================
   MARQUEE NEWS DATA
========================= */
export const marqueeNewsItems = [
  "🎓 students secured top ranks in university examinations",
  "🏆 Annual Sports Meet — April 20-22, 2026",
  "📚 Semester End Exam Schedule Released — Check Examination Page",
  "📢 Admissions Open for 2026-27"
];

// Marquee component ready JSX
export const marqueeNewsJSX = (
  <marquee behavior="scroll" direction="left" scrollamount="7">
    {marqueeNewsItems.join(" | ")}
  </marquee>
);

/* =========================
   LATEST NOTICES DATA
========================= */
export const latestNotices = [
  {
    id: "L1",
    title: "End Semester Examination Schedule Released",
    description: "Check the detailed examination schedule for all courses.",
    date: "2026-04-08",
    type: NOTICE_TYPES.EXAM,
    link: "/examination",
    isNew: true
  },
  {
    id: "L2",
    title: "Admission Open for Academic Year 2026-27",
    description: "Applications are now open for all diploma and degree programs.",
    date: "2026-04-05",
    type: NOTICE_TYPES.ADMISSION,
    link: "/admissions",
    isNew: true
  },
  {
    id: "L3",
    title: "Workshop on AI & Machine Learning — Register Now",
    description: "Industry experts will conduct a 3-day workshop on AI/ML technologies.",
    date: "2026-04-02",
    type: NOTICE_TYPES.WORKSHOP,
    link: "#",
    isNew: true
  },
  {
    id: "L4",
    title: "Annual Cultural Fest — Dates Announced",
    description: "Join the biggest cultural celebration of the year.",
    date: "2026-03-28",
    type: NOTICE_TYPES.CULTURAL,
    link: "#"
  }
];

/* =========================
   ACADEMIC CALENDAR DATA
========================= */
export const academicCalendars = [
  {
    id: "CAL1",
    title: "REVISED ACADEMIC CALENDAR OF DIPLOMA AND PDIS COURSE FOR THE SESSION 2025-26",
    noticeDate: "2025-12-16",
    events: [
      {
        title: "Closing of attendance",
        date: "2026-05-18"
      },
      {
        title: "Tentative Date of Publication of Results",
        date: "2026-08-30"
      }
    ],
    downloadLink: "/Acadamic_pdf/ACADEMIC_CALENDAR.pdf",
    session: "2025-26"
  },
  {
    id: "CAL2",
    title: "REVISED ACADEMIC CALENDAR OF DIPLOMA AND PDIS COURSE FOR THE SESSION 2026-27",
    noticeDate: "2025-12-16",
    events: [
      {
        title: "Closing of attendance",
        date: "2026-05-18"
      },
      {
        title: "Tentative Date of Publication of Results",
        date: "2026-08-30"
      }
    ],
    downloadLink: "/Acadamic_pdf/ACADEMIC_CALENDAR.pdf",
    session: "2026-27"
  }
];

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
  },
  {
    id: 7,
    title: "University Achievements",
    description: marqueeNewsItems.join(" | "),
    type: NOTICE_TYPES.NEWS,
    date: "2026-04-15",
    link: "#",
    isNew: true
  },
  // Adding latest notices to main notices array
  ...latestNotices.map(notice => ({ ...notice, id: notice.id }))
];

/* =========================
   HELPER FUNCTIONS
========================= */

// Get notices by type
export const getNoticesByType = (type) => {
  return notices.filter((notice) => notice.type === type);
};

// Get latest notices (from the latestNotices array)
export const getLatestNotices = (limit = 5) => {
  return [...latestNotices]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, limit);
};

// Get all notices sorted by date
export const getAllNoticesSorted = (limit = null) => {
  const sorted = [...notices].sort((a, b) => new Date(b.date) - new Date(a.date));
  return limit ? sorted.slice(0, limit) : sorted;
};

// Get only new notices
export const getNewNotices = () => {
  return notices.filter((notice) => notice.isNew);
};

// Get marquee news as string
export const getMarqueeNewsString = () => {
  return marqueeNewsItems.join(" | ");
};

// Get formatted marquee with custom speed/direction
export const getMarqueeNews = (scrollAmount = 7, direction = "left") => {
  return (
    <marquee behavior="scroll" direction={direction} scrollamount={scrollAmount}>
      {getMarqueeNewsString()}
    </marquee>
  );
};

// Get academic calendars
export const getAcademicCalendars = () => {
  return academicCalendars;
};

// Get academic calendar by session
export const getAcademicCalendarBySession = (session) => {
  return academicCalendars.find(calendar => calendar.session === session);
};

// Format date helper
export const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

// Format date short (e.g., "Apr 8, 2026")
export const formatDateShort = (dateString) => {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};