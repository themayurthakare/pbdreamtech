import CourseCard from "../components/CourseCard";
import { courses } from "../data/courses";

export default function Courses() {
  return (
    <section className="section container">
      <div className="section-heading">
        <span className="eyebrow">Our courses</span>
        <h1>Learn skills that move you forward</h1>
        <p>Explore our technology training programs.</p>
      </div>
      <div className="card-grid">
        {courses.map((course) => (
          <CourseCard key={course.title} course={course} />
        ))}
      </div>
    </section>
  );
}