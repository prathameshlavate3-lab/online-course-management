import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useCourses } from "../data/useCourses";

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { courses, loading, error } = useCourses();
  const course = courses.find((c) => c._id === id);
  const isAdmin = localStorage.getItem("role") === "admin";

  async function handleDelete() {
    if (!window.confirm("Delete this course?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/courses/${id}`);
      navigate("/courses");
    } catch (err) {
      alert(err.response?.data?.message || "Server not reachable");
    }
  }

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!course) return <h1>Course not found</h1>;

  return (
    <>
      <Link to="/courses">← Back to courses</Link>
      <h1>{course.title}</h1>
      <p>Category: {course.category}</p>
      <p>{course.lessons} lessons</p>
      {isAdmin && <button onClick={handleDelete}>Delete course</button>}
    </>
  );
}