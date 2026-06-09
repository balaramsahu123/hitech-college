import React from "react";
import "../css/About.css";

/* IMPORT ICONS */
import { FaBullseye, FaEye, FaCalendarAlt, FaAward, FaUsers, FaBuilding, FaQuoteLeft, FaUniversity } from "react-icons/fa";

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

      {/* History Section with College Image - Right Side Floating */}
      <section className="about-history">
        <div className="history-container">
          <div className="history-content">
            <h2 className="history-title">
              Three Decades of Excellence
            </h2>
            <p className="history-text">
              Hi-tech institute of information and technology, jeypore is a well-established 
              institution committed to providing quality higher education in the fields of  
              diploma engineering, Management, and Science. Established in the year 2000, 
              the institution has played a significant role in the development of technical 
              and professional education in southern Odisha.
            </p>
            <p className="history-text">
              The institute is affiliated with SCTEVT, BHUBANESWAR, ODISHA, a recognized state 
              university, and functions in accordance with the academic guidelines and regulatory 
              norms prescribed by the university and relevant statutory bodies. Located at UMERI, 
              JEYPORE, KORAPUT, the campus provides a peaceful and student-friendly environment 
              conducive to academic growth and intellectual development. The institution is easily 
              accessible and situated in one of the educational hubs of the region.
            </p>
          </div>
          
          {/* College Image with Floating Animation */}
          <div className="history-image-wrapper">
            <div className="floating-image-card">
              <img src="/collegeimage/campus-view.jpg" alt="Hi-Tech Institute Campus" />
              <div className="image-overlay">
                <FaUniversity className="overlay-icon" />
                <span>Hi-Tech Institute Campus</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chairman Section */}
      <section className="about-director">
        <div className="director-container">
          {/* LEFT CARD */}
          <div className="director-card">
            <div className="director-image-wrapper">
              <img src="/image/chairman.jpeg" alt="Chairman" />
              <div className="director-overlay">
                <h4>Mr. N. Nanda Rao</h4>
                <p>Chairman</p>
                <p>25+ Years of Experience</p>
                <p>Visionary Leader</p>
              </div>
            </div>
            <div className="director-info">
              <h3>Mr. N. Nanda Rao</h3>
              <p>Chairman</p>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="director-content">
            <div className="quote-icon">
              <FaQuoteLeft /> chairman Message
            </div>
            <p>
              It is an honor to welcome you to HIIT, Jeypore, a distinguished institution of technical 
              education in Jeypore. At HIIT, we are committed to shaping future-ready professionals through 
              a blend of academic excellence, innovation, and practical learning.
            </p>
            <p>
              We strive to cultivate a culture of discipline, creativity, and integrity, empowering students 
              to excel in their careers and contribute meaningfully to society. Our focus is on holistic 
              development, ensuring that every student emerges as a confident, skilled, and responsible 
              individual.
            </p>
            <p>
              "We are committed to fostering innovation, critical thinking, and ethical values in our students."
            </p>
            <p className="signature">
              — Best Regards<br />
              <strong>Mr. N. Nanda Rao</strong><br />
              Chairman, HIIT Jeypore
            </p>
          </div>
        </div>
      </section>

      {/* Principal Section */}
      <section className="about-principal">
        <div className="principal-container">
         

          {/* LEFT CARD */}
          <div className="principal-card">
            <div className="principal-image-wrapper">
              <img src="/image/principal.jpg" alt="Principal" />
              <div className="principal-overlay">
                <h4>Dr. Deepak Ranjan Dash</h4>
                <p>Principal</p>
                <p>M-Tech, PHD</p>
                <p>20+ Years in Education</p>
              </div>
            </div>
            <div className="principal-info">
              <h3>Dr. Deepak Ranjan Dash</h3>
              <p>Principal</p>
            </div>
          </div>

           {/* RIGHT CONTENT */}
          <div className="principal-content">
            <div className="quote-icon">
              <FaQuoteLeft /> Principal Message
            </div>
            <p>
              Welcome to HIIT, Jeypore, where we transform aspiring minds into accomplished 
              professionals. Our institution stands as a beacon of quality technical education 
              in the region, dedicated to nurturing talent and fostering excellence.
            </p>
            <p>
              At HIIT, we believe in a student-centric approach that emphasizes practical learning, 
              industry exposure, and character development. Our experienced faculty, state-of-the-art 
              infrastructure, and strong industry connections provide students with the perfect 
              platform to launch their careers.
            </p>
            <p>
              "Education is not just about acquiring knowledge; it's about building character, 
              developing skills, and preparing for life."
            </p>
            <p className="signature">
              — Best Regards<br />
              <strong>Dr. Deepak Ranjan Dash</strong><br />
              Principal, HIIT Jeypore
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
          <p>
            HIIT, Jeypore is committed to delivering world-class technical and professional 
            education aligned with industry and global standards, fostering a culture of 
            innovation, research, and experiential learning. The institute strives to nurture 
            responsible, skilled, and ethical professionals with leadership qualities, build strong
            collaborations with industry and academia, and create a dynamic, inclusive, and student-centric
            environment that encourages creativity, critical thinking, and lifelong learning.
          </p>
        </div>

        {/* Vision */}
        <div className="mv-card">
          <div className="mv-icon">
            <FaEye />
          </div>
          <h2>Our Vision</h2>
          <p>
            To emerge as a premier institute of excellence in Jeypore, dedicated to shaping future-ready 
            professionals through innovation, knowledge, and strong ethical values, while contributing to 
            global progress and sustainable societal development.
          </p>
        </div>
      </section>

      {/* Milestones */}
      <section className="about-milestones">
        <h2 className="milestone-title">Journey of Hi-tech Institute</h2>

        <div className="milestone-list">
          <div className="milestone-item">
            <div className="year-box">2000</div>
            <div className="milestone-content">
              <p>HIIT founded with diploma programs in engineering</p>
            </div>
          </div>

          {/* <div className="milestone-item">
            <div className="year-box">2005</div>
            <div className="milestone-content">
              <p>Introduced Management programs; expanded to 10 departments</p>
            </div>
          </div> */}

          <div className="milestone-item">
            <div className="year-box">2010</div>
            <div className="milestone-content">
              <p>New campus inaugurated with modern infrastructure</p>
            </div>
          </div>

          {/* <div className="milestone-item">
            <div className="year-box">2015</div>
            <div className="milestone-content">
              <p>Received NAAC accreditation with 'A' grade</p>
            </div>
          </div> */}

          <div className="milestone-item">
            <div className="year-box">2020</div>
            <div className="milestone-content">
              <p>Launched online learning platform; crossed 50,000 alumni mark</p>
            </div>
          </div>

          <div className="milestone-item">
            <div className="year-box">2024</div>
            <div className="milestone-content">
              <p>Ranked among top technical institutions in Odisha</p>
            </div>
          </div>

          <div className="milestone-item">
            <div className="year-box">2026</div>
            <div className="milestone-content">
              <p>Reached 100% placement record; recognized nationally</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="about-stats">
        <div className="stats-container">
          <div className="stat-box">
            <FaCalendarAlt className="stat-icon" />
            <h3>25+</h3>
            <p>Years of Excellence</p>
          </div>
          <div className="stat-box">
            <FaUsers className="stat-icon" />
            <h3>5,000+</h3>
            <p>Current Students</p>
          </div>
          <div className="stat-box">
            <FaAward className="stat-icon" />
            <h3>50+</h3>
            <p>National Awards</p>
          </div>
          <div className="stat-box">
            <FaBuilding className="stat-icon" />
            <h3>10+</h3>
            <p>Academic Departments</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;