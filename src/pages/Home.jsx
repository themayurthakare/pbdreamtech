import { Link } from "react-router-dom";
import CourseCard from "../components/CourseCard";
import { courses } from "../data/courses";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="eyebrow">Learn • Build • Grow</span>
            <h1>Turn your learning into <span>real-world skills.</span></h1>
            <p>
              Practical technology training and services to help you build
              confidence, projects, and your career.
            </p>
            <div className="hero-actions">
              <Link className="button" to="/courses">Explore Courses</Link>
              <Link className="button button-outline" to="/contact">Talk to Us</Link>
            </div>
          </div>
          <div className="hero-art">
            <img src="/logo.png" alt="PB DreamTech logo" />
            <p>Skills for your next step.</p>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <span className="eyebrow">What you can learn</span>
          <h2>Explore our courses</h2>
          <p>Build practical skills with guided learning and projects.</p>
        </div>
        <div className="card-grid">
          {courses.slice(0, 3).map((course) => (
            <CourseCard key={course.title} course={course} />
          ))}
        </div>
        <div className="center-action">
          <Link className="button button-outline" to="/courses">View All Courses</Link>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-content">
          <div>
            <h2>Ready to start learning?</h2>
            <p>Tell us what you want to learn. We’ll help you find the right path.</p>
          </div>
          <Link className="button button-yellow" to="/contact">Make an Enquiry</Link>
        </div>
      </section>
    </>
  );
}