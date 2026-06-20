import { useNavigate } from "react-router-dom";
import background1 from "../../Photos/barbur bk.jpeg";

function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div
      className="dashboard-container-admin"
      style={{ backgroundImage: `url(${background1})` }}
    >
      <h2 className="dashboard-title">
        👑 דשבורד מנהל
      </h2>
      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "30px",
          flexWrap: "wrap"
        }}
      >
        <button
          className="primary"
          onClick={() => navigate("/admin/users")}
        >
          👥 משתמשים
        </button>
        <button
  className="primary"
  onClick={() =>
    navigate("/admin/add-user")
  }
>
  ➕ הוספת איש צוות
</button>
        <button
          className="primary"
          onClick={() => navigate("/admin/rooms")}
        >
          🛏 חדרים
        </button>

        <button
          className="primary"
          onClick={() => navigate("/admin/treatments")}
        >
          💊 טיפולים
        </button>

        <button
  className="primary"
  onClick={() => navigate("/admin/orders")}
>
  📋 ניהול הזמנות
</button>
      </div>
    </div>
  );
}

export default AdminDashboard;