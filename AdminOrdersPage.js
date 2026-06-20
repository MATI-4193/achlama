import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminService } from "../../service/adminService";

function AdminOrdersPage() {
  const navigate = useNavigate();

  const [activeOrders, setActiveOrders] = useState([]);
  const [historyOrders, setHistoryOrders] = useState([]);
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleDateString("he-IL");
  };

  const load = async () => {
    try {
      const active =
        await adminService.getActiveOrders();

      const history =
        await adminService.getHistoryOrders();

      setActiveOrders(active);
      setHistoryOrders(history);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="dashboard-container">

      <h2 className="dashboard-title">
        📋 ניהול הזמנות
      </h2>

      <button
        className="secondary"
        onClick={() => navigate("/admin")}
        style={{ marginBottom: "30px" }}
      >
        ⬅ חזרה לדשבורד
      </button>

      <h3 style={{ marginBottom: "20px" }}>
        🟢 הזמנות פעילות
      </h3>

      <div className="dashboard-grid">

        {activeOrders.map(order => (
          <div key={order.id} className="card">

            <h3>{order.full_name}</h3>

            <p>📦 {order.program_name}</p>

            <p>
              🏠 חדר {order.room_number || "-"}
            </p>

            <p>📅 {formatDate(order.start_date)} → {formatDate(order.end_date)}</p>

            <p>
              👶 {order.babies_count}
            </p>

            <p>
              💰 ₪{order.total_price}
            </p>

          </div>
        ))}

      </div>

      <h3
        style={{
          marginTop: "50px",
          marginBottom: "20px"
        }}
      >
        📚 היסטוריית הזמנות
      </h3>

      <div className="dashboard-grid">

        {historyOrders.map(order => (
          <div key={order.id} className="card">

            <h3>{order.full_name}</h3>

            <p>📦 {order.program_name}</p>

            <p>
              🏠 חדר {order.room_number || "-"}
            </p>

            <p>
              📅 {order.start_date}
            </p>

            <p>
              📅 {order.end_date}
            </p>

            <p>
              👶 {order.babies_count}
            </p>

            <p>
              💰 ₪{order.total_price}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default AdminOrdersPage;