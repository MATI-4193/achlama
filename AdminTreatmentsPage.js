import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminService } from "../../service/adminService";

function TreatmentsPage() {
  const navigate = useNavigate();

  const [list, setList] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    duration_minutes: ""
  });

  const load = async () => {
    try {
      const data = await adminService.getTreatments();
      setList(Array.isArray(data) ? data : []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const add = async () => {
    try {
      await adminService.addTreatment(form);

      setForm({
        name: "",
        description: "",
        duration_minutes: ""
      });

      load();
    } catch (err) {
      console.log(err);
      alert("שגיאה בהוספת טיפול");
    }
  };

  return (
    <div className="dashboard-container">

      <h2 className="dashboard-title">💊 טיפולים</h2>

      {/* 🔝 כפתור חזרה */}
      <div style={{ marginBottom: "20px" }}>
        <button
          className="secondary"
          onClick={() => navigate("/admin")}
        >
          ⬅ חזרה לדשבורד
        </button>
      </div>

      {/* ➕ הוספת טיפול */}
      <div className="card" style={{ marginBottom: "30px" }}>

        <h3>➕ הוספת טיפול חדש</h3>

        <div className="input-group">
          <label>שם טיפול</label>
          <input
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />
        </div>

        <div className="input-group">
          <label>תיאור</label>
          <input
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />
        </div>

        <div className="input-group">
          <label>משך (דקות)</label>
          <input
            type="number"
            value={form.duration_minutes}
            onChange={(e) =>
              setForm({
                ...form,
                duration_minutes: e.target.value
              })
            }
          />
        </div>

        <button className="primary" onClick={add}>
          ➕ הוספה
        </button>

      </div>

      {/* 📋 רשימת טיפולים */}
      <div className="dashboard-grid">

        {list.map((t) => (
          <div key={t.id} className="card">

            <h3>💊 {t.name}</h3>

            <p style={{ marginBottom: "10px" }}>
              {t.description || "אין תיאור"}
            </p>

            <p>
              ⏱ {t.duration_minutes} דקות
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default TreatmentsPage;