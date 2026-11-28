import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { EMAIL_SCRIPT_URL } from "../config";

export default function EnquiryForm() {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const enquiry = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      interest: String(formData.get("interest") || ""),
      message: String(formData.get("message") || "").trim(),
      createdAt: serverTimestamp(),
    };

    setSubmitting(true);
    setStatus("");

    try {
      // Save the enquiry first.
      await addDoc(collection(db, "enquiries"), enquiry);

      // Request the email notification.
      // no-cors prevents the browser from reading Apps Script's response.
      fetch(EMAIL_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify({
          name: enquiry.name,
          email: enquiry.email,
          phone: enquiry.phone,
          interest: enquiry.interest,
          message: enquiry.message,
        }),
      }).catch((error) => {
        console.error("Email notification request failed:", error);
      });

      setStatus(
        "Your enquiry was saved. Email notification delivery is not confirmed."
      );
      form.reset();
    } catch (error) {
      console.error("Error saving enquiry:", error);
      setStatus("Could not save your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      <label>
        Your name
        <input name="name" type="text" maxLength="100" required />
      </label>

      <label>
        Email address
        <input name="email" type="email" maxLength="254" required />
      </label>

      <label>
        Phone number
        <input name="phone" type="tel" maxLength="30" />
      </label>

      <label>
        Interested in
        <select name="interest" defaultValue="" required>
          <option value="" disabled>
            Select a course or service
          </option>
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
        <textarea name="message" rows="4" maxLength="2000" />
      </label>

      <button className="button" type="submit" disabled={submitting}>
        {submitting ? "Sending..." : "Send Enquiry"}
      </button>

      {status && (
        <p className="form-note" role="status">
          {status}
        </p>
      )}
    </form>
  );
}