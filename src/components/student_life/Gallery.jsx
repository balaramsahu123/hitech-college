// Gallery.jsx
import React, { useState } from 'react';
import AllPage from './gallery/AllPage';
import Campus from './gallery/Campus';
import Academic from './gallery/Academic';
import SportsPage from './gallery/SportsPage';
import HostelPage from './gallery/HostelPage';
import LabPage from './gallery/LabPage';
import './Gallery.css';

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  // const filters = ['All', 'Campus', 'Academic', 'Sports', 'Hostel'];
  const filters = ['All', 'Campus', 'Academic', 'Hostel','Lab'];

  // Render the active component based on filter
  const renderActiveComponent = () => {
    switch(activeFilter) {
      case 'All':
        return <AllPage />;
      case 'Campus':
        return <Campus />;
      case 'Academic':
        return <Academic />;
      // case 'Sports':
      //   return <SportsPage />;
      case 'Hostel':
        return <HostelPage />;
      case 'Lab':
        return <LabPage />;
      default:
        return <AllPage />;
    }
  };

  return (
    <div className="gallery-page">
      <div className="gallery-page-header">
        <h1>Gallery</h1>
        <p className="gallery-page-description">
          Explore our vibrant campus life through these memorable moments and facilities
        </p>
      </div>

      {/* Filter Buttons */}
      <div className="gallery-page-filters">
        {filters.map(filter => (
          <button
            key={filter}
            className={`gallery-filter-btn ${activeFilter === filter ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Render Active Component - Only one section shows at a time */}
      <div className="gallery-page-content">
        {renderActiveComponent()}
      </div>
    </div>
  );
};

export default Gallery;