import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motherService } from "../../service/motherService";
import { useCallback } from "react";
function MotherTreatmentsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [list, setList] = useState([]);
  const [treatments, setTreatments] = useState([]);
  const [form, setForm] = useState({
    type: "treatment",
    treatment_id: "",
    title: "",
    scheduled_time: ""
  });

  // 📅 טעינת נתונים
  const load = useCallback(async () => {
    const data = await motherService.getSchedule(id);
    setList(Array.isArray(data) ? data : []);
  
    const treatmentsData = await motherService.getTreatments();

console.log("TREATMENTS =", treatmentsData);

setTreatments(
  Array.isArray(treatmentsData)
    ? treatmentsData
    : []
);
  }, [id]);
  useEffect(() => {
    load();
  }, [load]);

  // 🎨 צבעי סטטוס
  const getStatusColor = (status) => {
    switch (status) {
      case "approved":
        return "#93c47d"; // ירוק
      case "pending":
        return "#f6b26b"; // כתום
      case "canceled":
        return "#e06666"; // אדום
      default:
        return "#ccc";
    }
  };

  // ✔ עדכון סטטוס
  const updateStatus = async (item, status) => {
    try {
      await motherService.updateTreatmentStatus(item.id, {
        status,
        type: item.type
      });

      load();
    } catch (err) {
      console.error("Status update error:", err);
    }
  };

  // ➕ הוספה
  const add = async () => {
    try {
      if (!form.scheduled_time || !form.treatment_id) return;
  
      const selectedTreatment =
        treatments.find(t => t.id == form.treatment_id);
  
      const payload = {
        mother_id: id,
        type: "treatment",
        treatment_id: Number(form.treatment_id),
        title: selectedTreatment?.name || "",
        scheduled_time: form.scheduled_time
      };
  
      await motherService.addMotherTask(id, payload);
  
      setForm({
        type: "treatment",
        treatment_id: "",
        title: "",
        scheduled_time: ""
      });
  
      load();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
        <button
  className="primary"
  onClick={() => navigate(`/nurse/mother/${id}`)}
  style={{
    marginBottom: "20px"
  }}
>
  ⬅ חזרה לפרטי האמא
</button>
      <h2>💊 טיפולים ותורים</h2>

      {/* טופס */}
      <div className="card">
        <select
          value={form.type || "treatment"}
          onChange={(e) =>
            setForm({ ...form, type: e.target.value })
          }
        >
          <option value="treatment">טיפול</option>
          <option value="appointment">תור</option>
        </select>

        <select
  value={form.treatment_id}
  onChange={(e) =>
    setForm({ ...form, treatment_id: e.target.value })
  }
>
  <option value="">בחר טיפול</option>

  {treatments.map((t) => (
    <option key={t.id} value={t.id}>
      {t.name} ({t.duration_minutes} דק׳)
    </option>
  ))}
</select>

        <input
          type="datetime-local"
          value={form.scheduled_time || ""}
          onChange={(e) =>
            setForm({ ...form, scheduled_time: e.target.value })
          }
        />

        <button onClick={add}>הוספה</button>
      </div>

      {/* רשימה */}
      {list.length === 0 && (
        <p>אין טיפולים / תורים עדיין</p>
      )}

      {list.map((item) => (
        <div
          key={item.id}
          className="card"
          style={{
            borderRight: `6px solid ${getStatusColor(item.status)}`
          }}
        >
          <div style={{ display: "flex", gap: "10px" }}>
            <button onClick={() => updateStatus(item, "approved")}>
              ✔ בוצע
            </button>

            <button onClick={() => updateStatus(item, "canceled")}>
              ❌ ביטול
            </button>
          </div>

          <p>📌 {item.title || "ללא כותרת"}</p>
          <p>🕒 {item.date}</p>
          <p>סטטוס: {item.status}</p>
        </div>
      ))}
    </div>
  );
}

export default MotherTreatmentsPage;