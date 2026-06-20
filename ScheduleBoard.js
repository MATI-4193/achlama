function ScheduleBoard({ schedule }) {
    if (!schedule?.length) return <p>אין פעילויות</p>;
  
    return (
      <div className="card">
        <h3>📅 לוח זמנים</h3>
  
        {schedule.map(item => (
          <div key={`${item.type}-${item.id}`}>
  
            <strong>
              {item.type === "appointment" ? "📅 תור" : "🏥 טיפול"}
            </strong>
  
            <p>כותרת: {item.title}</p>
            <p>תאריך: {item.date}</p>
            <p>סטטוס: {item.status}</p>
  
            {item.description && <p>{item.description}</p>}
  
            <hr />
          </div>
        ))}
      </div>
    );
  }
  export default ScheduleBoard;