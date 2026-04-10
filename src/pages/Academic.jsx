import { useState } from "react";
import AcademicHero from "../components/acadamic_component/AcademicHero";
import AcademicTabs from "../components/acadamic_component/AcademicTabs";
import AcademicCalendar from "../components/acadamic_component/AcademicCalendar";
import Notices from "../components/acadamic_component/Notices";
import Syllabus from "../components/acadamic_component/Syllabus";
import Reports from "../components/acadamic_component/Reports";

const Academic = () => {
  const [activeTab, setActiveTab] = useState(0);

  const renderContent = () => {
    switch (activeTab) {
      case 0:
        return <AcademicCalendar />;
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