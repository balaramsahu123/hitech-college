import React from 'react';
import { FaBell, FaCalendarAlt, FaDownload, FaEye } from 'react-icons/fa';
import { 
  academicCalendars, 
  formatDateShort,
  getAllNoticesSorted 
} from '../../utils/Notice';
import { Link } from 'react-router-dom';
import './NoticeSection.css';

const NoticeSection = () => {
  // Get all notices sorted by date (latest first)
  const displayNotices = getAllNoticesSorted(4);
  const calendars = academicCalendars;

  // Add ripple effect to download buttons
  const addRippleEffect = (event) => {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.className = 'ripple';
    
    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  };

  // Function to handle calendar download
  const handleDownload = (downloadLink, title) => {
    const anchor = document.createElement('a');
    anchor.href = downloadLink;
    anchor.download = title.replace(/\s+/g, '_') + '.pdf';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <section className="atc-notice-section">
      <div className="atc-notice-container">
        <h2 className="atc-notice-title">
          Notices & Academic Calendar
        </h2>
        <div className="atc-notice-grid">
          {/* LEFT - NOTICES SECTION */}
          <div className="atc-notice-card">
            <h3 className="atc-card-title">
              <FaBell /> Latest Notices
            </h3>
            <div className="atc-notice-list">
              {displayNotices.map((notice, index) => (
                <div 
                  key={notice.id} 
                  className={`atc-notice-item ${index === 0 ? 'active' : ''}`}
                  onClick={() => window.location.href = notice.link || '#'}
                  style={{ cursor: 'pointer' }}
                >
                  <span className="notice-date">{formatDateShort(notice.date)}</span>
                  <p className="notice-title">{notice.title}</p>
                  {notice.isNew && <span className="notice-new-badge">New</span>}
                </div>
              ))}
            </div>
            <Link to="/notices" className="atc-link">
              View All Notices →
            </Link>
          </div>

          {/* RIGHT - ACADEMIC CALENDAR SECTION */}
          <div className="atc-notice-card">
            <h3 className="atc-card-title">
              <FaCalendarAlt /> Academic Calendar
            </h3>
            <div className="atc-calendar-list">
              {calendars.length > 0 ? (
                calendars.map((calendar) => (
                  <div key={calendar.id} className="atc-calendar-session">
                    {/* Calendar Header */}
                    <div className="calendar-session-header">
                      <div className="calendar-session-title">
                        {calendar.title}
                      </div>
                      <div className="calendar-notice-date">
                        Notice Date: {formatDateShort(calendar.noticeDate)}
                      </div>
                    </div>
                    
                    {/* Calendar Events */}
                    {calendar.events && calendar.events.length > 0 && (
                      <div className="calendar-events-list">
                        <h4 className="events-title">Important Dates:</h4>
                        {calendar.events.map((event, idx) => (
                          <div key={idx} className="atc-calendar-item">
                            <div className="event-date-badge">
                              {formatDateShort(event.date)}
                            </div>
                            <p className="event-title">{event.title}</p>
                            <div className="event-status"></div>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {/* Calendar Footer with Download Button */}
                    {calendar.downloadLink && (
                      <div className="calendar-footer">
                        <button 
                          className="calendar-download-btn"
                          onClick={() => handleDownload(calendar.downloadLink, calendar.title)}
                        >
                          <FaDownload /> Download Calendar
                        </button>
                        <a 
                          href={calendar.downloadLink} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="calendar-view-btn"
                        >
                          <FaEye /> View Online
                        </a>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="no-calendar-message">
                  <p>No academic calendar available at the moment.</p>
                </div>
              )}
            </div>
            <Link to="/academic" className="atc-link">
              Full Calendar →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NoticeSection;