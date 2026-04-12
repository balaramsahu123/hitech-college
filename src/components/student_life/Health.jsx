// Health.jsx
import React from 'react';
import './Health.css';

const Health = () => {
  return (
    <section className="health-section">
      <h2>Health & Wellness</h2>
      <p className="health-description">
        Your well-being is our priority. We provide comprehensive healthcare facilities 
        and wellness programs to keep you healthy and energized throughout your academic journey.
      </p>
      
      <div className="health-grid">
        <div className="health-card">
          <div className="health-icon">🏥</div>
          <h3>24/7 Medical Center</h3>
          <p>On-campus clinic with qualified doctors and nurses available round the clock for emergencies and regular checkups.</p>
          <ul className="health-features">
            <li>✓ Emergency Services</li>
            <li>✓ Regular Health Checkups</li>
            <li>✓ Pharmacy Available</li>
          </ul>
        </div>

        <div className="health-card">
          <div className="health-icon">🧘</div>
          <h3>Yoga & Meditation</h3>
          <p>Dedicated wellness center with daily yoga and meditation sessions to reduce stress and improve focus.</p>
          <ul className="health-features">
            <li>✓ Morning Yoga Sessions</li>
            <li>✓ Guided Meditation</li>
            <li>✓ Breathing Exercises</li>
          </ul>
        </div>

        <div className="health-card">
          <div className="health-icon">🥗</div>
          <h3>Nutrition Counseling</h3>
          <p>Professional dietitians to help with healthy eating habits and personalized diet plans.</p>
          <ul className="health-features">
            <li>✓ Personalized Diet Plans</li>
            <li>✓ Weekly Consultations</li>
            <li>✓ Healthy Recipe Workshops</li>
          </ul>
        </div>

        <div className="health-card">
          <div className="health-icon">🏋️</div>
          <h3>Fitness Center</h3>
          <p>Modern gymnasium with latest equipment and professional trainers.</p>
          <ul className="health-features">
            <li>✓ Cardio & Weight Training</li>
            <li>✓ Personal Trainers</li>
            <li>✓ Group Fitness Classes</li>
          </ul>
        </div>

        <div className="health-card">
          <div className="health-icon">🧠</div>
          <h3>Mental Health Support</h3>
          <p>Counseling services and mental wellness programs for students.</p>
          <ul className="health-features">
            <li>✓ Professional Counselors</li>
            <li>✓ Stress Management</li>
            <li>✓ Peer Support Groups</li>
          </ul>
        </div>

        <div className="health-card">
          <div className="health-icon">🚑</div>
          <h3>Ambulance Service</h3>
          <p>24/7 ambulance service available for emergency situations.</p>
          <ul className="health-features">
            <li>✓ Quick Response Time</li>
            <li>✓ Trained Paramedics</li>
            <li>✓ Tied with Top Hospitals</li>
          </ul>
        </div>
      </div>

      <div className="health-stats">
        <div className="stat">
          <span className="stat-number">24/7</span>
          <span className="stat-label">Medical Support</span>
        </div>
        <div className="stat">
          <span className="stat-number">10+</span>
          <span className="stat-label">Qualified Doctors</span>
        </div>
        <div className="stat">
          <span className="stat-number">5000+</span>
          <span className="stat-label">Students Served</span>
        </div>
      </div>
    </section>
  );
};

export default Health;