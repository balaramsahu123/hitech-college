import React from "react";
import "../css/About.css";

/* ✅ IMPORT ICONS */
import { FaUser, FaBullseye, FaEye } from "react-icons/fa";

const About = () => {
  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <h1>About Us</h1>
        <p>
          Discover our journey, vision, and commitment to excellence in education
        </p>
        <div className="underline"></div>
      </section>

      {/* History Section */}
      <section className="about-history">
        <div className="history-container">

          <span className="section-tag">OUR HISTORY</span>

          <h2 className="history-title">
            Three Decades of Excellence
          </h2>

          <p className="history-text">
            Founded in 1990, HiTech Jeypore College began with a vision to provide
            accessible, high-quality technical education. Over three decades, we
            have grown from a single engineering college to a comprehensive
            multi-disciplinary institution.
          </p>

          <p className="history-text">
            Today, we offer 15+ undergraduate and postgraduate programs, serve over
            5,000 students, and boast a network of 50,000+ alumni across the globe.
            Our NAAC accreditation and consistent university rankings reflect our
            unwavering commitment to academic quality.
          </p>

        </div>
      </section>

      {/* Director Section */}
      <section className="about-director">
        <div className="director-container">

          {/* LEFT CARD */}
          <div className="director-card">
            <div className="director-icon">
              <FaUser />
            </div>
            <h3>Dr. Rajesh Kumar</h3>
            <p>Director</p>
          </div>

          {/* RIGHT CONTENT */}
          <div className="director-content">
            <span className="section-tag">DIRECTOR'S DESK</span>

            <h2>A Message from Our Director</h2>

            <p>
              "At HiTech Jeypore College, we believe education is not just about acquiring
              knowledge but about developing the character, skills, and vision to make
              a meaningful impact on society."
            </p>

            <p>
              "We are committed to fostering innovation, critical thinking, and ethical
              values in our students."
            </p>
          </div>

        </div>
      </section>

      {/* Mission & Vision */}
      <section className="about-mv">

        {/* Mission */}
        <div className="mv-card">
          <div className="mv-icon">
            <FaBullseye />
          </div>

          <h2>Our Mission</h2>

          <ul>
            <li>To provide quality education for professional excellence</li>
            <li>To foster research and innovation</li>
            <li>To nurture ethical values and social responsibility</li>
            <li>To build industry partnerships for practical learning</li>
          </ul>
        </div>

        {/* Vision */}
        <div className="mv-card">
          <div className="mv-icon">
            <FaEye />
          </div>

          <h2>Our Vision</h2>

          <p>
            To be a globally recognized institution of academic excellence that produces
            innovative leaders and drives social transformation.
          </p>
        </div>

      </section>

      {/* Milestones */}
<section className="about-milestones">
  <span className="section-tag">MILESTONES</span>
  <h2 className="milestone-title">Journey of  Hi-tech Institute </h2>

  <div className="milestone-list">

    <div className="milestone-item">
      <div className="year-box">1990</div>
      <p>ATC Institute of Technology founded with 3 engineering departments</p>
    </div>

    <div className="milestone-item">
      <div className="year-box">2000</div>
      <p>Expanded to 10 departments, introduced MBA program</p>
    </div>

    <div className="milestone-item">
      <div className="year-box">2008</div>
      <p>Received NAAC accreditation with 'A' grade</p>
    </div>

    <div className="milestone-item">
      <div className="year-box">2015</div>
      <p>New campus inaugurated with modern infrastructure</p>
    </div>

    <div className="milestone-item">
      <div className="year-box">2020</div>
      <p>Launched online learning platform; crossed 50,000 alumni mark</p>
    </div>

    <div className="milestone-item">
      <div className="year-box">2026</div>
      <p>Ranked among top technical institutions nationally</p>
    </div>

  </div>
</section>

    </div>
  );
};

export default About;