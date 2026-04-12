import React, { useState } from 'react';
import '../css/Grievance.css';

const Grievance = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    type: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);
    alert('Grievance submitted successfully!');

    setFormData({
      name: '',
      email: '',
      phone: '',
      type: '',
      message: ''
    });
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      type: '',
      message: ''
    });
  };

  return (
    <section className="grievance-page">

      {/* Hero Section */}
      <div className="grievance-hero">
        <h1>Grievance Redressal</h1>
        <p>
          We value your feedback and concerns. Submit your grievance and our team will
          address it promptly and fairly.
        </p>
      </div>

      {/* Form Section */}
      <div className="grievance-container">
        <div className="grievance-card">

          <h2>Submit Your Grievance</h2>

          <form onSubmit={handleSubmit} className="grievance-form">

            <div className="form-row">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
              />

              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                required
              >
                <option value="">Select Grievance Type</option>
                <option value="academic">Academic Issue</option>
                <option value="hostel">Hostel Issue</option>
                <option value="administration">Administration</option>
                <option value="facilities">Facilities</option>
                <option value="other">Other</option>
              </select>
            </div>

            <textarea
              name="message"
              rows="5"
              placeholder="Describe your grievance..."
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            <div className="btn-group">
              <button type="submit" className="submit-btn">
                Submit
              </button>
              <button type="button" onClick={handleReset} className="reset-btn">
                Reset
              </button>
            </div>

          </form>
        </div>
      </div>

      {/* Guidelines Section */}
      <div className="grievance-guidelines">
        <h2>Guidelines & Restrictions</h2>
        <ul>
          <li>Provide accurate and complete information.</li>
          <li>Do not submit duplicate grievances.</li>
          <li>Grievances will be reviewed within 3–5 working days.</li>
          <li>Use respectful and appropriate language.</li>
          <li>False complaints may lead to disciplinary action.</li>
        </ul>
      </div>

    </section>
  );
};

export default Grievance;