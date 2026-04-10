import React from "react";
import "../css/About.css";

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
        <i className="fas fa-user"></i>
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
        a meaningful impact on society. Our dedicated faculty, modern infrastructure,
        and industry partnerships create an environment where students thrive."
      </p>

      <p>
        "We are committed to fostering innovation, critical thinking, and ethical
        values in our students. I invite you to be part of our journey as we shape
        the leaders of tomorrow."
      </p>
    </div>

  </div>
</section>
{/* Mission & Vision */}
<section className="about-mv">

  {/* Mission */}
  <div className="mv-card">
    <div className="mv-icon">
      <i className="fas fa-bullseye"></i>
    </div>

    <h2>Our Mission</h2>

    <ul>
      <li>To provide quality education that prepares students for professional excellence</li>
      <li>To foster research and innovation across all disciplines</li>
      <li>To nurture ethical values and social responsibility</li>
      <li>To build industry partnerships for practical learning</li>
    </ul>
  </div>

  {/* Vision */}
  <div className="mv-card">
    <div className="mv-icon">
      <i className="fas fa-eye"></i>
    </div>

    <h2>Our Vision</h2>

    <p>
      To be a globally recognized institution of academic excellence that produces
      innovative leaders, fosters groundbreaking research, and serves as a catalyst
      for social transformation. We envision a future where every graduate is
      empowered to make a positive impact on the world.
    </p>
  </div>

</section>

      {/* Milestones */}
      <section className="about-milestones">
        <span className="section-tag">MILESTONES</span>
        <h2>Journey of HiTech Jeypore</h2>

        <div className="timeline">

          <div className="timeline-item">
            <h4>1990</h4>
            <p>College founded with 3 engineering departments</p>
          </div>

          <div className="timeline-item">
            <h4>2000</h4>
            <p>Expanded to 10 departments and introduced MBA program</p>
          </div>

          <div className="timeline-item">
            <h4>2008</h4>
            <p>NAAC accreditation with 'A' grade</p>
          </div>

          <div className="timeline-item">
            <h4>2015</h4>
            <p>New campus with modern infrastructure</p>
          </div>

          <div className="timeline-item">
            <h4>2020</h4>
            <p>Online learning platform launched</p>
          </div>

          <div className="timeline-item">
            <h4>2026</h4>
            <p>Ranked among top institutions nationally</p>
          </div>

        </div>
      </section>

    </div>
  );
};

export default About;