function FeedingLog({ feeding }) {
  if (!feeding?.length) return <p>אין האכלות עדיין</p>;

  const getColor = (type) => {
    switch (type) {
      case "breastfeeding":
        return "#d48ef7"; // סגול
      case "bottle":
        return "#6fa8dc"; // כחול
      case "mixed":
        return "#93c47d"; // ירוק
      default:
        return "#ccc";
    }
  };

  return (
    <div>
      <h3>🍼 היסטוריית האכלות</h3>

      {feeding.map((f) => (
        <div
          key={f.id}
          style={{
            borderRight: `5px solid ${getColor(f.feeding_type)}`,
            padding: "10px",
            marginBottom: "8px",
            background: "#fff",
            borderRadius: "6px"
          }}
        >
          <div>
            <b>סוג:</b> {f.feeding_type}
          </div>

          <div>
            <b>כמות:</b> {f.amount || "-"}
          </div>

          <div>
            <b>שעה:</b>{" "}
            {f.feeding_time
              ? new Date(f.feeding_time).toLocaleString("he-IL", {
                  dateStyle: "short",
                  timeStyle: "short"
                })
              : "-"}
          </div>

          {f.notes && (
            <div>
              <b>הערות:</b> {f.notes}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default FeedingLog;