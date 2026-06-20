import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { motherService } from "../../service/motherService";
import { orderService } from "../../service/orderService";

import MotherProfileCard from "../../components/MotherProfileCard";
import BabyCard from "../../components/BabyCard";
import FeedingLog from "../../components/FeedingLog";
import ScheduleBoard from "../../components/ScheduleBoard";
import AddFeedingForm from "../mothers/AddFeedingForm";

function MotherDashboard() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [schedule, setSchedule] = useState([]);
  const [activeOrder, setActiveOrder] = useState(null);
  const [selectedBabyId, setSelectedBabyId] = useState(null);

  useEffect(() => {
    if (!id) {
      navigate("/login");
      return;
    }

    loadAll();
  }, [id]);

  const loadAll = async () => {
    try {
      const dashboard = await motherService.getDashboard(id);
      const sched = await motherService.getSchedule(id);
      const order = await orderService.getActiveOrder(id);

      setData(dashboard);
      setSchedule(sched);
      setActiveOrder(order);

      // רק אם יש הזמנה פעילה + תינוקות
      if (order && dashboard.babies?.length > 0) {
        setSelectedBabyId(dashboard.babies[0].id);
      } else {
        setSelectedBabyId(null);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleAddFeeding = async (feedingData) => {
    try {
      await motherService.addFeeding({
        baby_id: Number(selectedBabyId),
        feeding_time: feedingData.feeding_time,
        feeding_type: feedingData.feeding_type,
        amount: feedingData.amount,
        notes: feedingData.notes
      });

      await loadAll();
    } catch (err) {
      console.log(err);
    }
  };

  const cancelOrder = async () => {
    if (!activeOrder) return;
    if (!window.confirm("לבטל הזמנה?")) return;

    await orderService.cancelOrder(activeOrder.id);
    setActiveOrder(null);

    await loadAll();
  };

  if (!data) return <p>טוען נתונים...</p>;

  return (
    <div className="dashboard-container">

      <h2 className="dashboard-title">👩 דשבורד אמא</h2>

      {activeOrder && (
        <button className="primary" onClick={cancelOrder}>
          ❌ ביטול הזמנה
        </button>
      )}

      <div className="dashboard-grid">

        {/* 👩 פרופיל */}
        <div className="card">
          <MotherProfileCard
            mother={data.mother}
            activeOrder={activeOrder}
          />
        </div>

        {/* 📦 מצב ללא הזמנה פעילה */}
        {!activeOrder ? (
  <div className="card">
    <h3>📦 אין הזמנה פעילה</h3>

    <p>
      כרגע אין לך שהות פעילה בבית ההחלמה.
    </p>

    <p>
      ניתן לבצע הזמנה חדשה בכל עת.
    </p>
  </div>
        ) : (
          <>
            {/* 👶 תינוקות */}
            <div className="card">
              <BabyCard babies={data.babies} />
            </div>

            {/* 🍼 הוספת האכלה */}
            {data.babies?.length > 0 && (
              <div className="card">
                <h3>🍼 הוספת האכלה</h3>

                <select
                  value={selectedBabyId || ""}
                  onChange={(e) => setSelectedBabyId(Number(e.target.value))}
                >
                  {data.babies.map(b => (
                    <option key={b.id} value={b.id}>
                      {b.baby_label}
                    </option>
                  ))}
                </select>

                {selectedBabyId && (
                  <AddFeedingForm
                    babyId={selectedBabyId}
                    onAdd={handleAddFeeding}
                  />
                )}
              </div>
            )}

            {/* 🍼 האכלות */}
            <div className="card">
              <h3>🍼 האכלות לפי תינוקות</h3>

              {data.babies.map(baby => (
                <div key={baby.id} style={{ marginBottom: "20px" }}>
                  <h4>👶 {baby.baby_label}</h4>

                  <FeedingLog
                    feeding={(data.feeding || []).filter(
                      f => f.baby_id === baby.id
                    )}
                  />
                </div>
              ))}
            </div>

            {/* 📅 לוח זמנים */}
            <div className="card">
              <ScheduleBoard schedule={schedule} />
            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default MotherDashboard;