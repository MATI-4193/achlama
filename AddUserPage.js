import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminService } from "../../service/adminService";

function AddUserPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: "",
    id_number: "",
    email: "",
    phone: "",
    role: "nurse"
  });

  const save = async () => {
    try {
      await adminService.createUser(form);

      alert("המשתמש נוסף בהצלחה");

      setForm({
        full_name: "",
        id_number: "",
        email: "",
        phone: "",
        role: "nurse"
      });

      navigate("/admin");
    } catch (err) {
      console.log(err);
      alert("שגיאה בהוספה");
    }
  };

  return (
    <div className="form-wrapper">

      <h2>➕ הוספת איש צוות</h2>

      <div className="input-group">
        <label>שם מלא</label>
        <input
          value={form.full_name}
          onChange={(e) =>
            setForm({ ...form, full_name: e.target.value })
          }
        />
      </div>

      <div className="input-group">
        <label>תעודת זהות</label>
        <input
          value={form.id_number}
          onChange={(e) =>
            setForm({ ...form, id_number: e.target.value })
          }
        />
      </div>

      <div className="input-group">
        <label>אימייל</label>
        <input
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />
      </div>

      <div className="input-group">
        <label>טלפון</label>
        <input
          value={form.phone}
          onChange={(e) =>
            setForm({ ...form, phone: e.target.value })
          }
        />
      </div>

      <div className="input-group">
        <label>תפקיד</label>
        <select
          value={form.role}
          onChange={(e) =>
            setForm({ ...form, role: e.target.value })
          }
        >
          <option value="nurse">אחות</option>
          <option value="admin">מנהל</option>
        </select>
      </div>

      <div style={{ display: "flex", gap: "15px", marginTop: "20px" }}>
        <button className="primary" onClick={save}>
          שמירה
        </button>

        <button
          className="secondary"
          onClick={() => navigate("/admin")}
        >
          חזרה לדשבורד
        </button>
      </div>

    </div>
  );
}

export default AddUserPage;