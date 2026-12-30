import { useState } from "react";
import { Link } from "react-router-dom";
import { useCourses } from "../data/useCourses";

export default function Courses() {
  const { courses, loading, error } = useCourses();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const shown = courses.filter(
    (c) =>
      c.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || c.category === category)
  );

  return (
    <>
      <h1>Courses</h1>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      <div className="filters">
        <input
          placeholder="Search courses"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>All</option>
          <option>Web</option>
          <option>Programming</option>
        </select>
      </div>

      <div className="grid">
        {shown.map((c) => (
          <Link className="card" key={c._id} to={`/courses/${c._id}`}>
            <div className="thumb">{c.category}</div>
            <h3>{c.title}</h3>
            <p>{c.lessons} lessons</p>
            <b>View course →</b>
          </Link>
        ))}
      </div>

      {!loading && !error && shown.length === 0 && <p>No courses found.</p>}
    </>
  );
}