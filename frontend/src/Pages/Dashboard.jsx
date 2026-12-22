
import { useState } from "react";
import { useAuth } from "../Context/AuthContext.jsx";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const { user, setUser } = useAuth();

  const navigate = useNavigate();

  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Select profile picture
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select an image file.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setMessage("Image must be smaller than 2MB.");
      return;
    }

    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
    setMessage("");
  };

  // Upload profile picture
  const handleUpload = async () => {
    if (!selectedFile) {
      setMessage("Please select an image first.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const formData = new FormData();

      formData.append("profileImage", selectedFile);

      const response = await api.put(
        "/auth/profile-picture",
        formData
      );

      setUser({
        ...user,
        profileImage: response.data.profileImage
      });

      setPreview("");
      setSelectedFile(null);

      setMessage("Profile picture uploaded successfully!");

    } catch (error) {
      console.log(error);
      setMessage(
        error.response?.data?.message || "Image upload failed."
      );
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");

      setUser(null);

      navigate("/login");

    } catch (error) {
      console.log(error);
    }
  };

  const profilePicture = preview || user?.profileImage;

    return (
  <div className="dashboard-container">

    <div className="dashboard-card">

      <h1>Welcome {user?.name}</h1>

      <p className="user-email">
        Email: {user?.email}
      </p>

      <h2>Profile Picture</h2>

      <div className="profile-section">

        {profilePicture ? (
          <img
            src={profilePicture}
            alt="Profile"
            className="profile-image"
          />
        ) : (
          <p>No profile picture uploaded yet.</p>
        )}

        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="file-input"
        />

        <button
          onClick={handleUpload}
          disabled={!selectedFile || loading}
        >
          {loading ? "Uploading..." : "Upload Picture"}
        </button>

        <p className="message">{message}</p>

      </div>

      <hr />

      <button
        className="logout-button"
        onClick={handleLogout}
      >
        Logout
      </button>

    </div>

  </div>
);
}

export default Dashboard;
