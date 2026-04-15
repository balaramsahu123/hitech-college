import React from 'react';
import { FaBell, FaCalendarAlt } from 'react-icons/fa';
import { 
  academicCalendars, 
  formatDateShort,
  getLatestNotices 
} from '../../utils/Notice';
import { Link } from 'react-router-dom';
import './NoticeSection.css';

const NoticeSection = () => {
  const displayNotices = getLatestNotices(4);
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
                  <span>{formatDateShort(notice.date)}</span>
                  <p>{notice.title}</p>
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
              {calendars.map((calendar) => (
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
                  <div className="calendar-events-list">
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
                  
                  {/* Calendar Footer with Improved Download Button */}
                  <div className="calendar-footer">
                    {calendar.downloadLink && (
                      <a 
                        href={calendar.downloadLink} 
                        target='_blank'
                        className="calendar-download-link"
                        onClick={addRippleEffect}
                        download
                      >
                        <span>Download Calendar</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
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