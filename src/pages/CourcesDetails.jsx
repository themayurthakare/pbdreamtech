import { Link, useParams } from "react-router-dom";
import { courses } from "../data/courses";

function slugify(value) {
  return value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function CourseDetails() {
  const { courseId } = useParams();
  const course = courses.find((item) => slugify(item.title) === courseId);

  if (!course) {
    return (
      <section className="section container narrow">
        <h1>Course not found</h1>
        <p className="lead">That course may have moved—or it’s playing hide-and-seek.</p>
        <Link className="button" to="/courses">View all courses</Link>
      </section>
    );
  }

  return (
    <section className="section container">
      <Link className="text-link" to="/courses">← Back to courses</Link>

      <div className="course-detail card">
        <span className="card-icon">{course.icon}</span>
        <span className="eyebrow">PB DreamTech Course</span>
        <h1>{course.title}</h1>
        <p className="lead">{course.description}</p>

        <div className="course-detail-actions">
          <Link className="button" to="/contact">Enquire about this course</Link>
          <Link className="button button-outline" to="/courses">Explore other courses</Link>
        </div>
      </div>
    </section>
  );
}