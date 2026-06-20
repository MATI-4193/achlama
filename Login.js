import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {

  const [idNumber, setIdNumber] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await login(idNumber, password);
      const user = data.user;

      if (user.role === "admin") return navigate("/admin");
      if (user.role === "nurse") return navigate("/nurse");

      return navigate(`/mother/${user.mother_id}`);
    } catch (err) {
      alert("שגיאת התחברות");
    }
  };

  return (
    <div className="login-card">

      <h2 style={{ marginBottom: "25px", color: "#7a5c52" }}>
        התחברות
      </h2>

      <form onSubmit={handleSubmit}>

        <div className="input-group">
          <label>תעודת זהות</label>
          <input
            value={idNumber}
            onChange={(e) => setIdNumber(e.target.value)}
            placeholder="הכנס ת.ז"
          />
        </div>

        <div className="input-group">
          <label>סיסמה</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="הכנס סיסמה"
          />
        </div>

        <button className="primary" style={{ width: "100%" }}>
          כניסה
        </button>

      </form>

    </div>
  );
}

export default Login;