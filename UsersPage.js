import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminService } from "../../service/adminService";

function UsersPage() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  const load = async () => {
    try {
      const data = await adminService.getAllUsers();
      setUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (id, field, value) => {
    setUsers(prev =>
      prev.map(user =>
        user.id === id
          ? { ...user, [field]: value }
          : user
      )
    );
  };

  const saveUser = async (user) => {
    try {
      await adminService.updateUser(user.id, {
        email: user.email,
        phone: user.phone,
        is_active: user.is_active
      });

      alert("נשמר בהצלחה");
    } catch (err) {
      console.log(err);
      alert("שגיאה בשמירה");
    }
  };

  const filtered = users.filter(user =>
    user.full_name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-container">

      <h2 className="dashboard-title">👥 משתמשים</h2>

      {/* חיפוש + חזרה */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          placeholder="חיפוש משתמש..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "12px",
            borderRadius: "12px",
            border: "1px solid #ddd",
            width: "250px"
          }}
        />

        <button
          className="secondary"
          onClick={() => navigate("/admin")}
        >
          ⬅ חזרה לדשבורד
        </button>
      </div>

      {filtered.map(user => (
        <div key={user.id} className="card">

          <h3>{user.full_name}</h3>

          <p>👤 {user.role}</p>

          {/* Email */}
          <div className="input-group">
            <label>אימייל</label>
            <input
              value={user.email || ""}
              onChange={(e) =>
                handleChange(user.id, "email", e.target.value)
              }
            />
          </div>

          {/* Phone */}
          <div className="input-group">
            <label>טלפון</label>
            <input
              value={user.phone || ""}
              onChange={(e) =>
                handleChange(user.id, "phone", e.target.value)
              }
            />
          </div>

          <p>
            סטטוס:
            {" "}
            {user.is_active
              ? "🟢 פעיל"
              : "🔴 לא פעיל"}
          </p>

          {/* כפתורים */}
          <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>

            <button
              className="primary"
              onClick={() =>
                handleChange(user.id, "is_active", !user.is_active)
              }
            >
              {user.is_active ? "🔴 השבתת משתמש" : "🟢 הפעל משתמש"}
            </button>

            <button
              className="secondary"
              onClick={() => saveUser(user)}
            >
              💾 שמירה
            </button>

          </div>

        </div>
      ))}

    </div>
  );
}

export default UsersPage;