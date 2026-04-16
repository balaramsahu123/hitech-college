import React from "react";
import "./Feedback.css";


const StudentFeedback = () => {
 return (
    <div className="feedback-page">
      <section className="feedback-hero">
        <h1>Student Feedback</h1>
        <p>Please share your experience with us</p>
      </section>

      <section className="feedback-content">

      {/* LEFT SIDE IMAGE */}
      <div className="feedback-left">
        <img src="/image/studentfeedback.png" alt="feedback" />
      </div>

      {/* RIGHT SIDE FORM */}
      <div className="feedback-right">
        <h1>Student Feedback</h1>
        <p>Please share your experience</p>

        <form>
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Feedback"></textarea>

          <button type="submit">Submit</button>
        </form>
      </div>
      </section>

    </div>
  );
};

export default StudentFeedback;