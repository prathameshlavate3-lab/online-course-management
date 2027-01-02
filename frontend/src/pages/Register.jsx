import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/register", { name, email, password });
      navigate("/login");
    } catch (err) {
      setMessage(err.response?.data?.message || "Server not reachable");
    }
  }

  return (
    <>
      <h1>Register</h1>
      <form className="form" onSubmit={handleSubmit}>
        <input placeholder="Name" value={name} required
          onChange={(e) => setName(e.target.value)} />
        <input type="email" placeholder="Email" value={email} required
          onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password (6+ characters)" value={password} required
          minLength="6" onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">Register</button>
      </form>
      {message && <p>{message}</p>}
    </>
  );
}