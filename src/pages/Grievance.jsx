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
    handleReset();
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

      {/* HERO */}
      <div className="grievance-hero">
        <h1>Grievance</h1>
        <p>
          Submit your concerns and issues. We ensure fair and transparent resolution.
        </p>
      </div>

      {/* INFO SECTION (NEW) */}
      <div className="grievance-info">
        <h2>Grievance Redressal Committee (GRC)</h2>

        <p>
          The Grievance Redressal Committee (GRC) is established to provide students
          with a formal and accessible platform to raise concerns related to academic,
          administrative, or other matters. The committee ensures that all grievances
          are handled in a fair, transparent, and time-bound manner.
        </p>

        <p>
          The committee includes faculty members, administrative staff, and student
          representatives to maintain a balanced and supportive approach. All complaints
          are treated with confidentiality and integrity.
        </p>

        <h3>Key Functions:</h3>
        <ul>
          <li>Receive and address complaints</li>
          <li>Ensure fair investigation and timely resolution</li>
          <li>Recommend corrective actions to departments</li>
        </ul>
      </div>

      <div className="grievance-table-section">
        <h2>Grievance Committee Members</h2>
        <p className="table-subtitle">
          Details of Grievance Redressal Committee (GRC)
        </p>

        <div className="table-wrapper">
          <table className="grievance-table">
            <thead>
              <tr>
                <th>Sl No.</th>
                <th>Name & Designation</th>
                <th>Mobile No.</th>
                <th>Email ID</th>
                <th>Position</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>
                  Mr. Alokmaya Panigrahi <br />
                  <span>Vice Principal, HIIT, Jeypore</span>
                </td>
                <td>9437206676</td>
                <td>alokpanigrahi124@gmail.com</td>
                <td>Chairman</td>
              </tr>

              <tr>
                <td>2</td>
                <td>
                  Mr Basanta Nahak <br />
                  <span>Asst. Prof., HIIT, Jeypore</span>
                </td>
                <td>7978656795</td>
                <td>basanta.nhk07@gmail.com</td>
                <td>Convener</td>
              </tr>

              <tr>
                <td>3</td>
                <td>
                  Mrs. Y Madhuri <br />
                  <span>Asst. Prof., HIIT, Jeypore</span>
                </td>
                <td>9348986085</td>
                <td>y.madhuri07@gmail.com</td>
                <td>Member</td>
              </tr>

              <tr>
                <td>4</td>
                <td>
                  Mr Shyama Prasad Patra <br />
                  <span>Asst. Prof., HIIT, Jeypore</span>
                </td>
                <td>7008372379</td>
                <td>shyama.patra44@gmail.com</td>
                <td>Member</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* FORM */}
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

      {/* GUIDELINES */}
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