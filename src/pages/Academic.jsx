import { useState } from "react";
import AcademicHero from "../components/acadamic_component/AcademicHero";
import AcademicTabs from "../components/acadamic_component/AcademicTabs";
import AcademicContent from "../components/acadamic_component/AcademicContent";

const Academic = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <>
      {/* Header already created */}
      
      <AcademicHero />
      <AcademicTabs onTabChange={setActiveTab} />
      <AcademicContent activeTab={activeTab} />

      {/* Footer already created */}
    </>
  );
};

export default Academic;