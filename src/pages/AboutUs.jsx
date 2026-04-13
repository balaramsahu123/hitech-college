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
            Hi-tech institute of information and technology,jeypore is a well-established 
            institution committed to providing quality higher education in the fields of  
            diploma engineering, Management, and Science. Established in the year 2000, 
            the institution has played a significant role in the
             development of technical and professional education in southern Odisha.
          </p>

          <p className="history-text">
           The institute is affiliated with
            SCTEVT,BHUBANESWAR,ODISHA, a recognized state university, and functions in accordance with the academic guidelines and regulatory norms prescribed by the university and relevant statutory bodies.
            Located at UMERI,JEYPORE,KORAPUT, the campus provides a peaceful and student-friendly environment conducive to academic growth and intellectual development. The institution is easily accessible and situated in one of the educational hubs of the region.

          </p>

        </div>
      </section>

      {/* Director Section */}
      <section className="about-director">
        <div className="director-container">

          {/* LEFT CARD */}
          <div className="director-card">
            <div className="director-icon">
              <img src="/image/chairman.jpeg" alt="" />
            </div>
            <h3> Mr. N. Nanda Rao</h3>
            <p>Chairman</p>
          </div>

          {/* RIGHT CONTENT */}
          <div className="director-content">
            <span className="section-tag">Chairman’s Message</span>

            {/* <h2>A Message from Our Director</h2> */}

            <p>
              It is an honor to welcome you to HIIT, Jeypore, a distinguished institution of technical 
              education in Jeypore. At HIIT, we are committed to shaping future-ready professionals through 
              a blend of academic excellence, innovation, and practical learning.
              We strive to cultivate a culture of discipline, creativity, and integrity, empowering students 
              to excel in their careers and contribute meaningfully to society. Our focus is on holistic 
              development, ensuring that every student emerges as a confident, skilled, and responsible 
              individual. I warmly invite you to join us in our pursuit of knowledge, excellence, and success. 
              — Best Regards
              Mr. N. Nanda Rao
              Chairman, HIIT Jeypore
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
            <p>HIIT, Jeypore is committed to delivering world-class technical and professional 
              education aligned with industry and global standards, fostering a culture of 
              innovation, research, and experiential learning. The institute strives to nurture 
              responsible, skilled, and ethical professionals with leadership qualities, build strong
               collaborations with industry and academia, and create a dynamic, inclusive, and student-centric
                environment that encourages creativity, critical thinking, and lifelong learning.</p>
          </ul>
        </div>

        {/* Vision */}
        <div className="mv-card">
          <div className="mv-icon">
            <FaEye />
          </div>

          <h2>Our Vision</h2>

          <p>
            To emerge as a premier institute of excellence in Jeypore, dedicated to shaping future-ready professionals through
             innovation, knowledge, and strong ethical values, while contributing to global progress and
              sustainable societal development.
          </p>
        </div>

      </section>

      {/* Milestones */}
<section className="about-milestones">
  <span className="section-tag">MILESTONES</span>
  <h2 className="milestone-title">Journey of  Hi-tech Institute </h2>

  <div className="milestone-list">

    {/* <div className="milestone-item">
      <div className="year-box">1990</div>
      <p>Hi-tech Institute Of Information Technology founded with 3 engineering departments</p>
    </div> */}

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