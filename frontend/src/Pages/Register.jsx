import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post(
        "/auth/register",
        form
      );
      setMessage(response.data.message);
      navigate("/login");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Registration failed"
      );
        }
  };

  return (
    <div>
      <h2>Create Account</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />

        <input name="email" type="email" placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <input  name="password" type="password" placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />

        <button type="submit">
          Register
        </button>
      </form>
      <p>{message}</p>

      <Link to="/login">Already have an account? Login</Link>
    </div>
  );
}

export default Register;