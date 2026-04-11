import "./AcademicContent.css";

const AcademicContent = ({ activeTab }) => {
  const renderContent = () => {
    switch (activeTab) {
      case 0:
        return <p>📅 Academic calendar content goes here...</p>;
      case 1:
        return <p>🔔 Notices content goes here...</p>;
      case 2:
        return <p>📚 Syllabus content goes here...</p>;
      case 3:
        return <p>📊 IDP & Reports content goes here...</p>;
      default:
        return null;
    }
  };

  return <div className="academic-content">{renderContent()}</div>;
};

export default AcademicContent;