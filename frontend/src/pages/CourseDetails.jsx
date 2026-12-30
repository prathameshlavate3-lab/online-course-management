import { useParams, Link } from "react-router-dom";
import { useCourses } from "../data/useCourses";

export default function CourseDetails() {
  const { id } = useParams();
  const { courses, loading, error } = useCourses();
  const course = courses.find((c) => c._id === id);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!course) return <h1>Course not found</h1>;

  return (
    <>
      <Link to="/courses">← Back to courses</Link>
      <h1>{course.title}</h1>
      <p>Category: {course.category}</p>
      <p>{course.lessons} lessons</p>
    </>
  );
}