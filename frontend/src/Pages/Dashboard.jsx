import { useAuth } from "../Context/AuthContext.jsx";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Dashboard() {

  const { user, setUser } = useAuth();

  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");

      setUser(null);

      navigate("/login");

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1>Welcome {user?.name}</h1>

      <p>Email: {user?.email}</p>

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;