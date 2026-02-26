import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
const submitHandler = async (e) => {
  e.preventDefault();

  try {
    await login(email, password);
    navigate("/"); // success → home
  } catch (error) {

    if (error?.status === 404) {
      alert("User not found. Please register.");
      navigate("/register");
    }
    else if (error?.status === 401) {
      alert("Wrong password");
    }
    else {
      alert("Login failed");
    }
  }
};
  return (
    <div className="auth-container">
      <form onSubmit={submitHandler} className="auth-form">
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
        <p className="auth-link">
  Don’t have an account? <Link to="/register">Register</Link>
</p>
      </form>
    </div>
  );
}

export default Login;