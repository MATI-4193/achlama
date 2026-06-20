import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motherService } from "../../service/motherService";
import { orderService } from "../../service/orderService";

function MotherDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [activeOrder, setActiveOrder] = useState(null);

  useEffect(() => {
    const load = async () => {
      if (!id) return;

      const data = await motherService.getDashboard(id);
      const order = await orderService.getActiveOrder(id);

      setDashboard(data);
      setActiveOrder(order); // 👈 זה מה שקובע באמת
    };

    load();
  }, [id]);

  if (!dashboard) return <p>טוען...</p>;

  const canAccess = !!activeOrder;

  return (
    <div className="dashboard-container">

      <button
        className="secondary"
        onClick={() => navigate("/nurse")}
      >
        חזרה
      </button>

      <h2 className="dashboard-title">
        👩 {dashboard.mother.full_name}
      </h2>

      <div className="dashboard-grid">

        {/* פרטי אם */}
        <div className="card">
          <h3>פרטי אם</h3>
          <p>{dashboard.mother.email}</p>
          <p>{dashboard.mother.phone}</p>
        </div>

        {/* 🚫 אין הזמנה */}
        {!canAccess ? (
          <div className="card">
            <h3>📦 אין הזמנה פעילה</h3>
            <p>אין גישה לתינוקות וטיפולים</p>
          </div>
        ) : (
          <>
            {/* 👶 תינוקות */}
            <div className="card">
              <h3>תינוקות</h3>

              {dashboard.babies?.map(b => (
                <div key={b.id} className="card">
                  <p>👶 {b.baby_label}</p>

                  <button
                    className="secondary small-btn"
                    onClick={() =>
                      navigate(`/nurse/mother/${id}/baby/${b.id}`)
                    }
                  >
                    פתח תיק תינוק
                  </button>
                </div>
              ))}
            </div>

            {/* 💊 טיפולים */}
            <div className="card">
              <button
                className="primary small-btn"
                onClick={() =>
                  navigate(`/nurse/mother/${id}/treatments`)
                }
              >
                💊 טיפולים ותורים
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default MotherDetails;