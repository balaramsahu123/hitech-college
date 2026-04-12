// Accessibility.jsx
import React from 'react';
import './Accessibility.css';

const Accessibility = () => {
  return (
    <section className="accessibility-section">
      <h2>Accessibility for All</h2>
      <p className="accessibility-description">
        We believe in creating an inclusive campus environment where every student can thrive. 
        Our facilities are designed to be accessible for all abilities.
      </p>

      <div className="accessibility-grid">
        <div className="access-card">
          <div className="access-icon-large">♿</div>
          <h3>Wheelchair Accessible</h3>
          <p>Ramps, wide doorways, and elevators in all buildings for smooth mobility.</p>
          <div className="access-tag">All Buildings</div>
        </div>

        <div className="access-card">
          <div className="access-icon-large">🅿️</div>
          <h3>Reserved Parking</h3>
          <p>Dedicated parking spaces near building entrances for persons with disabilities.</p>
          <div className="access-tag">50+ Spaces</div>
        </div>

        <div className="access-card">
          <div className="access-icon-large">🔊</div>
          <h3>Audio Assistance</h3>
          <p>Audio guidance systems and announcements for visually impaired students.</p>
          <div className="access-tag">Smart Technology</div>
        </div>

        <div className="access-card">
          <div className="access-icon-large">🖐️</div>
          <h3>Tactile Paving</h3>
          <p>Textured ground surface indicators for safe navigation across campus.</p>
          <div className="access-tag">Full Campus</div>
        </div>

        <div className="access-card">
          <div className="access-icon-large">📝</div>
          <h3>Sign Language Support</h3>
          <p>Qualified sign language interpreters available for classes and events.</p>
          <div className="access-tag">On Request</div>
        </div>

        <div className="access-card">
          <div className="access-icon-large">🚻</div>
          <h3>Accessible Restrooms</h3>
          <p>Specially designed restrooms on every floor of all buildings.</p>
          <div className="access-tag">Every Floor</div>
        </div>

        <div className="access-card">
          <div className="access-icon-large">📖</div>
          <h3>Braille Materials</h3>
          <p>Study materials available in Braille and large print formats.</p>
          <div className="access-tag">Library Service</div>
        </div>

        <div className="access-card">
          <div className="access-icon-large">💻</div>
          <h3>Assistive Technology</h3>
          <p>Screen readers, voice recognition software, and adaptive devices in computer labs.</p>
          <div className="access-tag">50+ Workstations</div>
        </div>
      </div>

      <div className="accessibility-stats">
        <div className="stat-item">
          <span className="stat-number">100%</span>
          <span className="stat-label">Buildings Accessible</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">24/7</span>
          <span className="stat-label">Support Available</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">200+</span>
          <span className="stat-label">Students Benefited</span>
        </div>
      </div>
    </section>
  );
};

export default Accessibility;