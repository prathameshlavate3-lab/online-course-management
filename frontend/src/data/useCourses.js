import { useEffect, useState } from "react";
import axios from "axios";

export function useCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/courses")
      .then((res) => setCourses(res.data))
      .catch(() => setError("Could not load courses"))
      .finally(() => setLoading(false));
  }, []);

  return { courses, loading, error };
}