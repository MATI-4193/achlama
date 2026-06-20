function MotherProfileCard({ mother, activeOrder }) {

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleDateString("he-IL");
  };

  const getProgramName = (id) => {
    switch (Number(id)) {
      case 4: return "בייסיק";
      case 5: return "קלאסי";
      case 6: return "פרימיום";
      default: return "לא ידוע";
    }
  };

  const getRoomTypeName = (type) => {
    switch (type) {
      case "single": return "חדר יחיד";
      case "double": return "חדר זוגי";
      case "suite": return "סוויטה";
      default: return type;
    }
  };

  return (
    <div className="card">

      <h3>👩 פרופיל</h3>

      <p>שם: {mother.full_name}</p>
      <p>ת.ז: {mother.id_number}</p>
      <p>אימייל: {mother.email}</p>
      <p>טלפון: {mother.phone}</p>
      {activeOrder ? (
        <div style={{ marginTop: "15px" }}>

          <hr />

          <p>🏨 חדר: {mother.room_number} ({getRoomTypeName(mother.room_type)})</p>

          <p>📦 תוכנית: {getProgramName(activeOrder.program_id)}</p>

          <p>📥 כניסה: {formatDate(activeOrder.start_date)}</p>

          <p>📤 יציאה: {formatDate(activeOrder.end_date)}</p>

          <p>💰 מחיר: {activeOrder.total_price} ₪</p>

        </div>
      ) : (
        <p>אין הזמנה פעילה</p>
      )}

    </div>
  );
}

export default MotherProfileCard;