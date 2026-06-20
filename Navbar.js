import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import logoImg from "../Photos/logo.png";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const { user, logout } = useAuth();

  if (!user) return null;

  if (location.pathname === "/login" || location.pathname === "/register") {
    return null;
  }

  return (
    <nav className="navbar">

      <h3>Welcome {user.full_name}</h3>

      <button onClick={() => navigate("/")}>בית</button>

      <button onClick={() => navigate("/mother")}>דשבורד</button>

      {/* 🟢 FIXED ROUTE */}
      <button onClick={() => navigate("/order")}>הזמנה</button>

      <button onClick={logout}>התנתקות</button>

      <img src={logoImg} alt="Logo" className="navbar-logo" />

    </nav>
  );
}