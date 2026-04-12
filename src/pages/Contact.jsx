import React from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaPaperPlane } from 'react-icons/fa';
import '../css/Contact.css';

const Contact = () => {
  return (
    <section className="contact-sec">

      {/* Top Center Heading */}
      <div className="contact-top">
        <h1>Contact Us</h1>
        <p>We’d love to hear from you. Get in touch with us for any queries or support.</p>
      </div>

      {/* Main Section */}
      <div className="contact-container">

        {/* Left Side */}
        <div className="contact-left">

          <div className="contact-card">
            <FaMapMarkerAlt className="contact-icon" />
            <h3>Visit Us</h3>
            <p>Jeypore, Koraput District,<br />Odisha - 764001, India</p>
          </div>

          <div className="contact-card">
            <FaPhoneAlt className="contact-icon" />
            <h3>Call Us</h3>
            <p>+91 12345 67890<br />+91 98765 43210</p>
          </div>

          <div className="contact-card">
            <FaEnvelope className="contact-icon" />
            <h3>Email Us</h3>
            <p>info@college.edu<br />admissions@college.edu</p>
          </div>

        </div>

        {/* Right Side Form */}
        <div className="contact-form-box">
          <h2>Send us a Message</h2>

          <form className="contact-form">
            <div className="form-row">
              <input type="text" placeholder="Your full name" required />
              <input type="email" placeholder="your.email@example.com" required />
            </div>

            <input type="text" placeholder="What is this about?" required />

            <textarea rows="5" placeholder="Your message..." required></textarea>

            <button type="submit">
              <FaPaperPlane /> Send Message
            </button>
          </form>
        </div>

      </div>

      {/* Map Section */}
      <div className="contact-map">
        <iframe
          title="Jeypore Map"
          src="https://www.google.com/maps?q=Jeypore,Odisha&output=embed"
          width="100%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>

    </section>
  );
};

export default Contact;