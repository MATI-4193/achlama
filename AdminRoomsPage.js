import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminService } from "../../service/adminService";

function AdminRoomsPage() {
  const navigate = useNavigate();

  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({
    room_number: "",
    type: "single",
    program_id: ""
  });

  const load = async () => {
    try {
      const data = await adminService.getRooms();
      setRooms(Array.isArray(data) ? data : []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const addRoom = async () => {
    try {
      await adminService.addRoom(form);
      setForm({
        room_number: "",
        type: "single",
        program_id: ""
      });
      load();
    } catch (err) {
      console.log(err);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await adminService.updateRoomStatus(id, { status });
      load();
    } catch (err) {
      console.log(err);
    }
  };
  

  return (
    <div className="dashboard-container">

      <h2 className="dashboard-title">🏠 ניהול חדרים</h2>

      {/* ⬅ חזרה */}
      <button
        className="secondary"
        onClick={() => navigate("/admin")}
        style={{ marginBottom: "20px" }}
      >
        ⬅ חזרה לדשבורד
      </button>

      {/* ➕ הוספת חדר */}
      <div className="card" style={{ marginBottom: "30px" }}>

        <h3>➕ הוספת חדר</h3>

        <div className="input-group">
          <label>מספר חדר</label>
          <input
            value={form.room_number}
            onChange={(e) =>
              setForm({ ...form, room_number: e.target.value })
            }
          />
        </div>

        <div className="input-group">
          <label>סוג חדר</label>
          <select
  value={form.program_id}
  onChange={(e) =>
    setForm({ ...form, program_id: e.target.value })
  }
>
  <option value="">ללא חבילה</option>
  <option value="1">Basic</option>
  <option value="2">Classic</option>
  <option value="3">Premium</option>

</select>
        </div>

        <button className="primary" onClick={addRoom}>
          ➕ הוסף חדר
        </button>

      </div>

      {/* 📋 רשימת חדרים */}
      <div className="dashboard-grid">

        {rooms.map((room) => (
          <div key={room.id} className="card">

            <h3>חדר {room.room_number}</h3>

            <p>🏷 סוג: {room.type}</p>
            <p>📦 חבילה: {room.program_name || "ללא"}</p>

            <p>
              סטטוס:{" "}
              <strong>{room.status}</strong>
            </p>

            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>

              <button
                className="primary"
                onClick={() => updateStatus(room.id, "available")}
              >
                פנוי
              </button>

              <button
                className="secondary"
                onClick={() => updateStatus(room.id, "occupied")}
              >
                תפוס
              </button>

              <button
                className="secondary"
                onClick={() => updateStatus(room.id, "cleaning")}
              >
                ניקיון
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default AdminRoomsPage;