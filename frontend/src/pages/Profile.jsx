import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Profile() {
  const { userInfo, logout } = useAuth();
  const navigate = useNavigate();

  if (!userInfo) {
    return (
      <div className="profile-wrapper">
        <div className="profile-card not-logged">
          <h2>👤 My Account</h2>
          <p>You are not logged in.</p>

          <div className="profile-actions">
            <button onClick={() => navigate("/login")}>
              Login
            </button>
            <button
              className="secondary-btn"
              onClick={() => navigate("/register")}
            >
              Create Account
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-wrapper">
      <div className="profile-card">
        <h2>👤 My Profile</h2>

        <div className="profile-info">
          <p><strong>Name:</strong> {userInfo.name}</p>
          <p><strong>Email:</strong> {userInfo.email}</p>
        </div>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Profile;