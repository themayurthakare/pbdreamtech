import { useState } from "react";

export default function EnquiryForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    // Firebase submission will be added in the next stage.
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      <label>
        Your name
        <input name="name" type="text" placeholder="Enter your name" required />
      </label>

      <label>
        Email address
        <input name="email" type="email" placeholder="you@example.com" required />
      </label>

      <label>
        Phone number
        <input name="phone" type="tel" placeholder="Enter your phone number" />
      </label>

      <label>
        Interested in
        <select name="interest" defaultValue="" required>
          <option value="" disabled>Select a course or service</option>
          <option>Java Full Stack</option>
          <option>Python Full Stack</option>
          <option>Web Development</option>
          <option>Data Engineering</option>
          <option>AWS & DevOps</option>
          <option>Other service</option>
        </select>
      </label>

      <label>
        Message
        <textarea name="message" rows="4" placeholder="Tell us what you want to learn" />
      </label>

      <button className="button" type="submit">Send Enquiry</button>

      {submitted && (
        <p className="form-note">
          This form is not connected yet. We’ll enable submission when Firebase is set up.
        </p>
      )}
    </form>
  );
}