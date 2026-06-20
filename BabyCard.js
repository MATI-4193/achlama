import { useState } from "react";
import { motherService } from "../service/motherService";

function BabyCard({ babies }) {
  const [editingId, setEditingId] = useState(null);
  const [birthDate, setBirthDate] = useState("");

  const saveBirthDate = async (babyId) => {
    await motherService.updateBaby(babyId, {
      birth_date: birthDate
    });

    setEditingId(null);
    window.location.reload(); // אפשר לשפר בעתיד בלי reload
  };

  if (!babies?.length) return <p>אין תינוקות</p>;

  return (
    <div>
      <h3>👶 תינוקות</h3>

      {babies.map((b) => (
        <div
          key={b.id}
          style={{
            border: "1px solid #ddd",
            padding: "12px",
            marginBottom: "10px",
            borderRadius: "8px",
            background: "#fafafa"
          }}
        >
          <h4>👶 {b.baby_label}</h4>

          <p>
            <b>סטטוס:</b>{" "}
            <span
              style={{
                color: b.status === "healthy" ? "green" : "orange"
              }}
            >
              {b.status || "לא מוגדר"}
            </span>
          </p>

          <p>
            <b>תאריך לידה:</b>{" "}
            {b.birth_date
              ? new Date(b.birth_date).toLocaleDateString("he-IL")
              : "לא הוזן"}
          </p>

          {/* ✏️ עריכת תאריך לידה */}
          {editingId === b.id ? (
            <div>
              <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
              />

              <button onClick={() => saveBirthDate(b.id)}>
                שמירה
              </button>

              <button onClick={() => setEditingId(null)}>
                ביטול
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setEditingId(b.id);
                setBirthDate(b.birth_date || "");
              }}
            >
              ✏️ עדכן תאריך לידה
            </button>
          )}

          {/* 🍼 האכלה אחרונה */}
          {b.last_feeding_time && (
            <p>
              <b>האכלה אחרונה:</b>{" "}
              {new Date(b.last_feeding_time).toLocaleString("he-IL")}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

export default BabyCard;