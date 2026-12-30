import { BrowserRouter, NavLink, Routes, Route } from "react-router-dom";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import Dashboard from "./pages/Dashboard";
import AddCourse from "./pages/AddCourse";

export default function App() {
  return (
    <BrowserRouter>
      <div className="layout">
        <aside>
          <h2>EduManage</h2>
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/courses">Courses</NavLink>
          <NavLink to="/add">Add Course</NavLink>
        </aside>
        <main>
          <Routes>
           <Route path="/" element={<Dashboard />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetails />} />
            <Route path="/add" element={<AddCourse />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}