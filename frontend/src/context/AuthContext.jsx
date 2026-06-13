import { useEffect, useState } from "react";
import API from "../api/axios";
import { AuthContext } from "./authContextObject";

const getSavedUser = () => {
  try {
    return JSON.parse(localStorage.getItem("worksyUser"));
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const savedUser = getSavedUser();
  const savedToken = localStorage.getItem("worksyToken");

  const [user, setUser] = useState(savedUser || null);
  const [token, setToken] = useState(savedToken || null);
  const [authReady, setAuthReady] = useState(!savedToken);

  useEffect(() => {
    const syncUserWithToken = async () => {
      if (!savedToken) return;

      try {
        const response = await API.get("/users/profile");
        const liveUser = response.data.user;
        localStorage.setItem("worksyUser", JSON.stringify(liveUser));
        setUser(liveUser);
        setToken(savedToken);
      } catch {
        localStorage.removeItem("worksyUser");
        localStorage.removeItem("worksyToken");
        setUser(null);
        setToken(null);
      } finally {
        setAuthReady(true);
      }
    };

    syncUserWithToken();
  }, [savedToken]);

  const login = (userData, userToken) => {
    localStorage.removeItem("worksyUser");
    localStorage.removeItem("worksyToken");
    localStorage.setItem("worksyUser", JSON.stringify(userData));
    localStorage.setItem("worksyToken", userToken);

    setUser(userData);
    setToken(userToken);
    setAuthReady(true);
  };

  const logout = () => {
    localStorage.removeItem("worksyUser");
    localStorage.removeItem("worksyToken");

    setUser(null);
    setToken(null);
    setAuthReady(true);
  };

  return (
    <AuthContext.Provider value={{ user, token, authReady, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
