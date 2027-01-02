import { useState } from "react";
import { BrowserRouter, NavLink, Routes, Route } from "react-router-dom";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import Dashboard from "./pages/Dashboard";
import AddCourse from "./pages/AddCourse";
import Register from "./pages/Register";
import Login from "./pages/Login";

export default function App() {
  const [user, setUser] = useState(localStorage.getItem("name"));
  const isAdmin = user && localStorage.getItem("role") === "admin";

  function logout() {
    localStorage.clear();
    setUser(null);
  }

  return (
    <BrowserRouter>
      <div className="layout">
        <aside>
          <h2>EduManage</h2>
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/courses">Courses</NavLink>
          {isAdmin && <NavLink to="/add">Add Course</NavLink>}
          {user ? (
            <>
              <p>Hello, {user}</p>
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <NavLink to="/register">Register</NavLink>
              <NavLink to="/login">Login</NavLink>
            </>
          )}
        </aside>
        <main>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetails />} />
            <Route path="/add" element={<AddCourse />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login onLogin={setUser} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}