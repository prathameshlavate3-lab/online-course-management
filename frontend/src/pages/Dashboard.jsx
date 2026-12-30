import { courses } from "../data/courses";

export default function Dashboard() {
  const lessons = courses.reduce((total, c) => total + c.lessons, 0);

  return (
    <>
      <h1>Dashboard</h1>
      <div className="grid">
        <div className="card">
          <p>Total courses</p>
          <h2>{courses.length}</h2>
        </div>
        <div className="card">
          <p>Total lessons</p>
          <h2>{lessons}</h2>
        </div>
      </div>
    </>
  );
}