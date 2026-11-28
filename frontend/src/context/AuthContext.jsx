import { createContext, useContext, useState } from "react";
import axiosClient from "../api/axiosClient";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("pghms_user");
    return saved ? JSON.parse(saved) : null;
  });

  const saveAuthData = (authResponse) => {
    const userData = {
      userId: authResponse.userId,
      fullName: authResponse.fullName,
      email: authResponse.email,
      role: authResponse.role,
    };
    localStorage.setItem("pghms_token", authResponse.token);
    localStorage.setItem("pghms_user", JSON.stringify(userData));
    setUser(userData);
    return userData;
  };

  const login = async (email, password) => {
    const { data } = await axiosClient.post("/auth/login", { email, password });
    return saveAuthData(data);
  };

  const register = async (formData) => {
    const { data } = await axiosClient.post("/auth/register", formData);
    return saveAuthData(data);
  };

  const logout = () => {
    localStorage.removeItem("pghms_token");
    localStorage.removeItem("pghms_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === "ADMIN",
        isStudent: user?.role === "STUDENT",
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
