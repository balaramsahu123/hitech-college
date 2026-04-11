import { useState } from "react";
import AcademicHero from "../components/student_life/AcademicHero";
import AcademicTabs from "../components/student_life/AcademicTabs";
import Sports from "../components/student_life/Sports";
import Notices from "../components/student_life/Notices";
import Syllabus from "../components/student_life/Syllabus";
import Reports from "../components/student_life/Reports";

const Academic = () => {
  const [activeTab, setActiveTab] = useState(0);

  const renderContent = () => {
    switch (activeTab) {
      case 0:
        return <Sports />;
      case 1:
        return <Notices />;
      case 2:
        return <Syllabus />;
      case 3:
        return <Reports />;
      default:
        return null;
    }
  };

  return (
    <>
      {/* 🔷 Hero Section */}
      <AcademicHero />

      {/* 🔷 Tabs */}
      <AcademicTabs activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* 🔷 Dynamic Content */}
      {renderContent()}
    </>
  );
};

export default Academic;