import { Link } from "react-router-dom";

export default function CourseCard({ course }) {
  return (
    <article className="card course-card">
      <span className="card-icon">{course.icon}</span>
      <h3>{course.title}</h3>
      <p>{course.description}</p>
      <Link className="text-link" to={`/courses/${course.title.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`}>
  View course details →
</Link>
    </article>
  );
}