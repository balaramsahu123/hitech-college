import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FaBookOpen, FaUniversity, FaBriefcase, 
    FaAward, FaBell, FaCalendarAlt, FaHome, FaBook,
    FaDumbbell, FaFlask, FaHeart, FaQuoteLeft,
    FaGraduationCap, FaArrowRight } from "react-icons/fa";

import '../css/Home.css';

const Home = () => {

  // Counter Component for numbers
  const Counter = ({ target, suffix = "", duration = 1500 }) => {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const counterRef = useRef(null);

    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect(); // Stop observing once visible
          }
        },
        { threshold: 0.3 }
      );

      if (counterRef.current) {
        observer.observe(counterRef.current);
      }

      return () => observer.disconnect();
    }, []);

    useEffect(() => {
      if (!isVisible) return;

      let start = 0;
      const stepTime = 20; // milliseconds per step
      const steps = duration / stepTime;
      const increment = target / steps;

      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, stepTime);

      return () => clearInterval(timer);
    }, [isVisible, target, duration]);

    return (
      <h3 ref={counterRef} className="counter-value">
        {count}
        {suffix}
      </h3>
    );
  };

  return (
    <div className="home-page">
      {/* Hero Section with Smooth Slideshow */}
      <section className="hero-section">
        <div className="hero-slideshow">
          <div className="slide active" style={{ backgroundImage: "url('/collegeimage/college1.jpg')" }}></div>
          <div className="slide" style={{ backgroundImage: "url('/collegeimage/college1.jpg')" }}></div>
          <div className="slide" style={{ backgroundImage: "url('/collegeimage/college2.jpg')" }}></div>
          <div className="slide" style={{ backgroundImage: "url('/collegeimage/college1.jpg')" }}></div>
          <div className="slide" style={{ backgroundImage: "url('/collegeimage/college3.jpg')" }}></div>
        </div>
        <div className="hero-overlay"></div>

        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Shaping Futures <br />
              <span className="highlight">Through Excellence</span> <br />
              in Education
            </h1>

            <p className="hero-description">
              Discover world-class education, cutting-edge research, and a vibrant campus life at
              Hi-tech Institute Of Information Technology. Join thousands of successful alumni.
            </p>

            <div className="hero-buttons">
              <Link to="/contact">
                <button className="btn btn-primary">
                  Apply Now →
                </button>
              </Link>
              <Link to="/about">
                <button className="btn btn-secondary">
                  Learn More →
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="atc-about">
        <div className="atc-about-container">
          {/* TOP CARDS */}
          <div className="atc-about-top-cards">
            <div className="atc-about-card">
              <FaBookOpen className="atc-about-icon" />
              <h3>15+ Courses</h3>
              <p>UG & PG Programs</p>
            </div>

            <div className="atc-about-card">
              <FaUniversity className="atc-about-icon" />
              <h3>Modern Campus</h3>
              <p>State-of-the-art Facilities</p>
            </div>

            <div className="atc-about-card">
              <FaBriefcase className="atc-about-icon" />
              <h3>90% Placement <Link to="" style={{fontSize:'0.9rem'}}>T&C</Link></h3>
              <p>Top Companies Recruit</p>
            </div>

            <div className="atc-about-card">
              <FaAward className="atc-about-icon" />
              <h3>NAAC Accredited</h3>
              <p>Quality Assured</p>
            </div>
          </div>

          {/* MAIN CONTENT */}
          <div className="atc-about-content">
            {/* LEFT */}
            <div className="atc-about-left">
              <span className="atc-about-tag">ABOUT US</span>
              <h2 className="atc-about-title">
                A Legacy of Academic Excellence
              </h2>
              <p className="atc-about-text">
                Founded in 1990, HiTech Jeypore College began with a vision to provide accessible, high-quality technical education. Over three decades, we have grown from a single engineering college to a comprehensive multi-disciplinary institution.

                Today, we offer 15+ undergraduate and postgraduate programs, serve over 5,000 students, and boast a network of 50,000+ alumni across the globe. Our NAAC accreditation and consistent university rankings reflect our unwavering commitment to academic quality.
              </p>
              <Link to="/about">
                <button className="atc-about-btn">
                  Read More →
                </button>
              </Link>
            </div>

            {/* RIGHT - COUNTERS */}
            <div className="atc-about-right">
              <div className="atc-about-stat">
                <Counter target={5000} suffix="+" duration={2000} />
                <p>Students Enrolled</p>
              </div>
              <div className="atc-about-stat">
                <Counter target={200} suffix="+" duration={1500} />
                <p>Faculty Members</p>
              </div>
              <div className="atc-about-stat">
                <Counter target={90} suffix="%" duration={1200} />
                <p>Placement Rate</p>
              </div>
              <div className="atc-about-stat">
                <Counter target={150} suffix="+" duration={1500} />
                <p>Recruiting Companies</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="atc-notice-section">
        <div className="atc-notice-container">
          <h2 className="atc-notice-title">
            Notices & Academic Calendar
          </h2>
          <div className="atc-notice-grid">
            {/* LEFT - NOTICES */}
            <div className="atc-notice-card">
              <h3 className="atc-card-title">
                <FaBell /> Latest Notices
              </h3>
              <div className="atc-notice-list">
                <div className="atc-notice-item">
                  <span>Apr 8, 2026</span>
                  <p>End Semester Examination Schedule Released</p>
                </div>
                <div className="atc-notice-item active">
                  <span>Apr 5, 2026</span>
                  <p>Admission Open for Academic Year 2026-27</p>
                </div>
                <div className="atc-notice-item">
                  <span>Apr 2, 2026</span>
                  <p>Workshop on AI & Machine Learning — Register Now</p>
                </div>
                <div className="atc-notice-item">
                  <span>Mar 28, 2026</span>
                  <p>Annual Cultural Fest — Dates Announced</p>
                </div>
              </div>
              <a href="#" className="atc-link">
                View All Notices →
              </a>
            </div>

            {/* RIGHT - CALENDAR */}
            <div className="atc-notice-card">
              <h3 className="atc-card-title">
                <FaCalendarAlt /> Academic Calendar
              </h3>
              <div className="atc-calendar-list">
                <div className="atc-calendar-item">
                  <div className="month">April</div>
                  <p>End Semester Examinations</p>
                </div>
                <div className="atc-calendar-item">
                  <div className="month">May</div>
                  <p>Summer Vacation Begins</p>
                </div>
                <div className="atc-calendar-item">
                  <div className="month">June</div>
                  <p>New Academic Session Starts</p>
                </div>
                <div className="atc-calendar-item">
                  <div className="month">July</div>
                  <p>Orientation & Induction Programs</p>
                </div>
              </div>
              <a href="#" className="atc-link">
                Full Calendar →
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="atc-facility">
        <div className="atc-facility-container">
          <span className="atc-facility-tag">OUR CAMPUS</span>
          <h2 className="atc-facility-title">World-Class Facilities</h2>
          <div className="atc-facility-grid">
            <div className="atc-facility-card">
              <FaHome className="atc-facility-icon" />
              <h3>Hostel</h3>
              <p>Comfortable residential facilities for students</p>
            </div>
            <div className="atc-facility-card">
              <FaBook className="atc-facility-icon" />
              <h3>Library</h3>
              <p>Extensive digital and physical resource collection</p>
            </div>
            <div className="atc-facility-card">
              <FaDumbbell className="atc-facility-icon" />
              <h3>Sports</h3>
              <p>Indoor & outdoor sports complexes</p>
            </div>
            <div className="atc-facility-card">
              <FaFlask className="atc-facility-icon" />
              <h3>Laboratories</h3>
              <p>Well-equipped modern laboratories</p>
            </div>
            <div className="atc-facility-card">
              <FaHeart className="atc-facility-icon" />
              <h3>Health Center</h3>
              <p>24/7 medical facilities on campus</p>
            </div>
          </div>
        </div>
      </section>

      <section className="atc-placement">
        <div className="atc-placement-container">
          <span className="atc-placement-tag">PLACEMENTS</span>
          <h2 className="atc-placement-title">
            Our Placement Record Speaks
          </h2>
          <div className="atc-placement-grid">
            <div className="atc-placement-item">
              <Counter target={5000} suffix="+" duration={2000} />
              <p>Students Enrolled</p>
            </div>
            <div className="atc-placement-item">
              <Counter target={200} suffix="+" duration={1500} />
              <p>Faculty Members</p>
            </div>
            <div className="atc-placement-item">
              <Counter target={90} suffix="%" duration={1200} />
              <p>Placement Rate</p>
            </div>
            <div className="atc-placement-item">
              <Counter target={150} suffix="+" duration={1500} />
              <p>Recruiting Companies</p>
            </div>
          </div>
          <button className="atc-placement-btn">
            View Placement Details →
          </button>
        </div>
      </section>

      <section className="testimonials">
        <div style={{textAlign:'center'}}>
          <p className="sub-title">TESTIMONIALS</p>
          <h2>What Our Students Say</h2>
        </div>
        <div className="testimonial-container">
          {[
            {
              text: "ATC Institute transformed my career. The faculty support and placement cell helped me land my dream job at a top tech company.",
              name: "Priya Sharma",
              course: "B.Tech CSE, 2025",
              initial: "P"
            },
            {
              text: "The practical approach to learning and industry exposure at Hi-tech Institute gave me the edge I needed to succeed in the corporate world.",
              name: "Rahul Verma",
              course: "MBA, 2024",
              initial: "R"
            },
            {
              text: "The research opportunities and modern labs at ATC are unmatched. I'm now pursuing my PhD at a prestigious university.",
              name: "Anita Patel",
              course: "B.Sc Physics, 2025",
              initial: "A"
            }
          ].map((item, index) => (
            <div key={index} className="testimonial-card">
              <FaQuoteLeft className="quote-icon" />
              <p>{item.text}</p>
              <div className="user">
                <div className="avatar">{item.initial}</div>
                <div>
                  <h4>{item.name}</h4>
                  <span>{item.course}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="news">
        <p className="sub-title">STAY UPDATED</p>
        <h2>Latest News & Events</h2>
        <div className="news-container">
          {[
            {
              tag: "Achievement",
              date: "Apr 7, 2026",
              title: "Hi-tech Institute Students Win National Level Hackathon"
            },
            {
              tag: "Partnership",
              date: "Apr 4, 2026",
              title: "MoU Signed with Leading Tech Company for Internships"
            },
            {
              tag: "Event",
              date: "Apr 1, 2026",
              title: "International Conference on Sustainable Development"
            }
          ].map((item, index) => (
            <div key={index} className="news-card">
              <div className="news-top">
                <FaGraduationCap className="cap-icon" />
              </div>
              <div className="news-content">
                <div className="meta">
                  <span className="tag">{item.tag}</span>
                  <span className="date">{item.date}</span>
                </div>
                <h3>{item.title}</h3>
                <button className="read-more">
                  Read More <FaArrowRight />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <h2>Ready to Start Your Journey?</h2>
        <p>
          Join Hi-tech Institute Of Information Technology and be part of a community that nurtures talent,
          fosters innovation, and builds leaders.
        </p>
        <div className="cta-buttons">
          <Link to="/contact">
            <button className="contact-btn">Contact Us</button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;