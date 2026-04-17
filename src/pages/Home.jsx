import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import CampusLife from './Home/CampusLife';
import HeroSection from './Home/HeroSection';
import { 
  FaBookOpen, FaUniversity, FaBriefcase, FaAward, FaBell, 
  FaCalendarAlt, FaHome, FaBook, FaDumbbell, FaFlask, 
  FaHeart, FaQuoteLeft, FaGraduationCap, FaArrowRight, 
  FaFacebook, FaInstagram, FaMapMarkerAlt, FaClock, 
  FaBuilding, FaChalkboardTeacher, FaUsers, FaLaptopCode,
  FaGoogle, FaCamera, FaChevronRight, FaAd
} from "react-icons/fa";

import '../css/Home.css';
import NoticeSection from './Home/NoticeSection';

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
            observer.disconnect();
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
      const stepTime = 20;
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
      {/* Hero Section with new photo and tagline */}
      {/* <section className="hero-section">
        <div className="hero-slideshow">
          <div className="slide active" style={{ backgroundImage: "url('/image/homeimage/hero.jpeg')" }}></div>
          <div className="slide" style={{ backgroundImage: "url('/image/homeimage/hero2.jpeg')" }}></div>
          <div className="slide" style={{ backgroundImage: "url('/image/homeimage/hero3.jpeg')" }}></div>
          <div className="slide" style={{ backgroundImage: "url('/image/homeimage/hero2.jpeg')" }}></div>

        </div>
        <div className="hero-overlay"></div>

        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Welcome to <br />
              <span className="highlight">Hi-Tech Institute Of Information Technology</span>
            </h1>
           
            <p className="hero-description">
              To emerge as a premier institute of excellence in Jeypore, dedicated to shaping 
              future-ready professionals through innovation, knowledge, and strong ethical values
            </p>
            <div className="hero-buttons">
              <Link to="/contact">
                <button className="btn btn-primary">
                  Admission Now <FaArrowRight />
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
      </section> */}
      <HeroSection />
      <section className="atc-highlights">
        <div className='atc-highlights-container'>
          <div className="atc-highlights-top-cards">
            <div className="atc-about-card"><FaBookOpen className="atc-about-icon" /><h3>15+ Courses</h3><p>UG & PG Programs</p></div>
            <div className="atc-about-card"><FaUniversity className="atc-about-icon" /><h3>Modern Campus</h3><p>State-of-the-art Facilities</p></div>
            <div className="atc-about-card"><FaBriefcase className="atc-about-icon" /><h3>90% Placement <Link to="" style={{fontSize:'0.9rem'}}>T&C</Link></h3><p>Top Companies Recruit</p></div>
            <div className="atc-about-card"><FaAward className="atc-about-icon" /><h3>NAAC Accredited</h3><p>Quality Assured</p></div>
          </div>
        </div>
        
        </section>



      {/* About Section (Legacy) */}
      <section className="atc-about">
        <div className="atc-about-container">
          
          <div className="atc-about-content">
            <div className="atc-about-left">
              <span className="atc-about-tag">ABOUT US</span>
              <h2 className="atc-about-title">A Legacy of Academic Excellence</h2>
              <p className="atc-about-text">Founded in 1990, HiTech Jeypore College began with a vision to provide accessible, high-quality technical education. Over three decades, we have grown from a single engineering college to a comprehensive multi-disciplinary institution.</p>
              <Link to="/about"><button className="atc-about-btn">Read More →</button></Link>
            </div>
            <div className="atc-about-right">
              <div className="atc-about-stat"><Counter target={5000} suffix="+" duration={2000} /><p>Students Enrolled</p></div>
              <div className="atc-about-stat"><Counter target={200} suffix="+" duration={1500} /><p>Faculty Members</p></div>
              <div className="atc-about-stat"><Counter target={90} suffix="%" duration={1200} /><p>Placement Rate</p></div>
              <div className="atc-about-stat"><Counter target={150} suffix="+" duration={1500} /><p>Recruiting Companies</p></div>
            </div>
          </div>
        </div>
      </section>

      <CampusLife />
      

      {/* Notice Section in Corner + Academic Calendar moved to Academics */}
      <section className="notice-academics-row">
        <NoticeSection />
      </section>

      

      {/* PLACEMENT TAB (Dedicated Section) */}
      <section className="placement-tab" id="placement">
        <div className="container">
          <span className="section-tag">PLACEMENTS</span>
          <h2 className="section-title">Our Placement Record Speaks</h2>
          <div className="placement-stats">
            <div className="stat-item"><Counter target={5000} suffix="+" /><p>Students Placed</p></div>
            <div className="stat-item"><Counter target={200} suffix="+" /><p>Top Recruiters</p></div>
            <div className="stat-item"><Counter target={90} suffix="%" /><p>Placement Rate</p></div>
            <div className="stat-item"><Counter target={35} suffix=" LPA" /><p>Highest Package</p></div>
          </div>
          <div className="placement-companies">
            <h3>Our Recruiters</h3>
            <div className="company-logos">
              <img src="/logos/tcs.png" alt="TCS" /><img src="/logos/infosys.png" alt="Infosys" />
              <img src="/logos/wipro.png" alt="Wipro" /><img src="/logos/microsoft.png" alt="Microsoft" />
              <img src="/logos/amazon.png" alt="Amazon" /><img src="/logos/techmahindra.png" alt="Tech Mahindra" />
            </div>
          </div>
          <Link to="/placement"><button className="placement-btn">View Full Placement Details →</button></Link>
        </div>
      </section>

      {/* Testimonials Section (Kept as is) */}
      <section className="testimonials">
        <div style={{textAlign:'center'}}><p className="sub-title">TESTIMONIALS</p><h2>What Our Students Say</h2></div>
        <div className="testimonial-container">
          {[
            { text: "ATC Institute transformed my career. The faculty support and placement cell helped me land my dream job at a top tech company.", name: "Priya Sharma", course: "B.Tech CSE, 2025", initial: "P" },
            { text: "The practical approach to learning and industry exposure at Hi-tech Institute gave me the edge I needed to succeed in the corporate world.", name: "Rahul Verma", course: "MBA, 2024", initial: "R" },
            { text: "The research opportunities and modern labs at ATC are unmatched. I'm now pursuing my PhD at a prestigious university.", name: "Anita Patel", course: "B.Sc Physics, 2025", initial: "A" }
          ].map((item, index) => (
            <div key={index} className="testimonial-card">
              <FaQuoteLeft className="quote-icon" />
              <p>{item.text}</p>
              <div className="user"><div className="avatar">{item.initial}</div><div><h4>{item.name}</h4><span>{item.course}</span></div></div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <h2>Ready to Start Your Journey?</h2>
        <p>Join Hi-tech Institute Of Information Technology and be part of a community that nurtures talent, fosters innovation, and builds leaders.</p>
        <div className="cta-buttons"><Link to="/contact"><button className="contact-btn">Contact Us</button></Link></div>
      </section>

     
    </div>
  );
};

export default Home;