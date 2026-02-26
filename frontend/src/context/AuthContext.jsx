import { createContext, useContext, useState } from "react";
import { loginUser, registerUser } from "../services/authService.js";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userInfo, setUserInfo] = useState(
    JSON.parse(localStorage.getItem("userInfo")) || null
  );

  // ✅ LOGIN
  const login = async (email, password) => {
    try {
      const data = await loginUser(email, password);
      setUserInfo(data);
      localStorage.setItem("userInfo", JSON.stringify(data));
      return data;
    } catch (error) {
      throw error.response;   // 🔥 send backend error to Login.jsx
    }
  };

  // ✅ REGISTER
  const register = async (name, email, password) => {
    try {
      const data = await registerUser(name, email, password);
      setUserInfo(data);
      localStorage.setItem("userInfo", JSON.stringify(data));
      return data;
    } catch (error) {
      throw error.response;
    }
  };

  // ✅ LOGOUT
  const logout = () => {
    setUserInfo(null);
    localStorage.removeItem("userInfo");
  };

  return (
    <AuthContext.Provider value={{ userInfo, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);