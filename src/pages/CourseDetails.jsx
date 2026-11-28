import { Link, useParams } from "react-router-dom";
import { courses } from "../data/courses";

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function CourseDetails() {
  const { courseId } = useParams();
  const course = courses.find((item) => slugify(item.title) === courseId);

  if (!course) {
    return (
      <section className="section container narrow">
        <h1>Course not found</h1>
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

        <p><strong>Duration:</strong> {course.duration}</p>
        <p><strong>Training mode:</strong> {course.mode}</p>

        <h2>What you’ll learn</h2>
        <ul>
          {course.syllabus.map((topic) => <li key={topic}>{topic}</li>)}
        </ul>

        <h2>Practical projects</h2>
        <ul>
          {course.projects.map((project) => <li key={project}>{project}</li>)}
        </ul>

        <Link className="button" to="/contact">Enquire about this course</Link>
      </div>
    </section>
  );
}