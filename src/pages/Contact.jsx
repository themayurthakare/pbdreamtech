import EnquiryForm from "../components/EnquiryForm";

export default function Contact() {
  return (
    <section className="section container">
      <div className="contact-layout">
        <div>
          <span className="eyebrow">Contact us</span>
          <h1>Let’s talk about your goals.</h1>
          <p className="lead">
            Send us an enquiry about a course or service. We’ll follow up once
            the form is connected.
          </p>
        </div>
        <div className="card contact-card">
          <h2>Make an enquiry</h2>
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}