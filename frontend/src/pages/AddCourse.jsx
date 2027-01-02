import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function AddCourse() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Web");
  const [lessons, setLessons] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/courses", {
        title,
        category,
        lessons: Number(lessons),
      });
      navigate("/courses");
    } catch (err) {
      setError(err.response?.data?.message || "Server not reachable");
    }
  }

  return (
    <>
      <h1>Add Course</h1>
      <form className="filters" onSubmit={handleSubmit}>
        <input placeholder="Course title" value={title} required
          onChange={(e) => setTitle(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>Web</option>
          <option>Programming</option>
        </select>
        <input type="number" min="0" placeholder="Lessons" value={lessons} required
          onChange={(e) => setLessons(e.target.value)} />
        <button type="submit">Save</button>
      </form>
      {error && <p>{error}</p>}
    </>
  );
}