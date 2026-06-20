import { useState } from "react";

function AddFeedingForm({ onAdd, babyId }) {

  const [form, setForm] = useState({
    feeding_time: "",
    feeding_type: "bottle",
    amount: "",
    notes: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    onAdd({
      feeding_time: form.feeding_time,
      feeding_type: form.feeding_type,
      amount: form.amount === "" ? null : Number(form.amount),
      notes: form.notes
    });

    setForm({
      feeding_time: "",
      feeding_type: "bottle",
      amount: "",
      notes: ""
    });
  };

  return (
    <form onSubmit={handleSubmit} className="card">

      <div className="input-group">
        <label>שעת האכלה</label>
        <input
          type="datetime-local"
          value={form.feeding_time}
          onChange={(e) =>
            setForm({ ...form, feeding_time: e.target.value })
          }
        />
      </div>

      <div className="input-group">
        <label>סוג האכלה</label>
        <select
          value={form.feeding_type}
          onChange={(e) =>
            setForm({ ...form, feeding_type: e.target.value })
          }
        >
          <option value="breastfeeding">הנקה 🤱</option>
          <option value="bottle">בקבוק 🍼</option>
          <option value="mixed">משולב</option>
        </select>
      </div>

      <div className="input-group">
        <label>כמות</label>
        <input
          type="number"
          placeholder="כמות"
          value={form.amount}
          onChange={(e) =>
            setForm({ ...form, amount: e.target.value })
          }
        />
      </div>

      <div className="input-group">
        <label>הערות</label>
        <textarea
          placeholder="הערות"
          value={form.notes}
          onChange={(e) =>
            setForm({ ...form, notes: e.target.value })
          }
          style={{
            width: "100%",
            padding: "16px 18px",
            borderRadius: "16px",
            border: "1px solid #eaded5",
            background: "rgba(255,255,255,0.8)",
            fontFamily: "inherit"
          }}
        />
      </div>

      <button type="submit" className="primary">
        הוספת האכלה
      </button>

    </form>
  );
}

export default AddFeedingForm;