import { Link } from "react-router-dom";

export default function CourseCard({ course }) {
  return (
    <article className="card course-card">
      <span className="card-icon">{course.icon}</span>
      <h3>{course.title}</h3>
      <p>{course.description}</p>
      <Link className="text-link" to="/contact">
        Ask about this course →
      </Link>
    </article>
  );
}