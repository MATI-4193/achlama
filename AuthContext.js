import { createContext, useContext, useState, useEffect } from "react";
import { userService } from "../service/userService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("currentUser");
    if (saved) {
      const parsed = JSON.parse(saved);
      setUser(parsed.user);
    }
    setLoading(false);
  }, []);

  const login = async (id_number, password) => {
    const data = await userService.login(id_number, password);

    setUser(data.user);

    localStorage.setItem("currentUser", JSON.stringify(data));
    localStorage.setItem("token", data.token);

    return data;
  };

  const logout = () => {
    setUser(null);
    localStorage.clear();
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);