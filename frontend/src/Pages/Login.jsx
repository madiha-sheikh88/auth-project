import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../services/api";
import { useAuth } from "../Context/AuthContext.jsx";

function Login() {

  const navigate = useNavigate();
  const { getUser } = useAuth();
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post(
        "/auth/login",
        form
      );

      setMessage(response.data.message);

      await getUser();

      navigate("/dashboard");

    } catch (error) {

      setMessage(
        error.response?.data?.message || "Login failed"
      );

    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />
        <input type="password" placeholder="Password" value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button type="submit">
          Login
        </button>

      </form>

      <p>{message}</p>

      <Link to="/register">Create an account</Link>
    </div>
  );
}

export default Login;