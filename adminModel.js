const db = require("../DB/connectToDB");

function run(sql, values = []) {
  return new Promise((resolve, reject) => {
    db.query(sql, values, (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
}

const getAllUsers = () => {
  return run(`
    SELECT *
    FROM Users
    ORDER BY full_name
  `);
};

const updateUser = (id, data) => {
    return run(
      `
      UPDATE Users
      SET
        email = ?,
        phone = ?,
        is_active = ?
      WHERE id = ?
      `,
      [
        data.email,
        data.phone,
        data.is_active,
        id
      ]
    );
  };
  const creatUser = (data) => {
    return run(
      `
      INSERT INTO Users
      (
        full_name,
        id_number,
        email,
        phone,
        role
      )
      VALUES (?, ?, ?, ?, ?)
      `,
      [
        data.full_name,
        data.id_number,
        data.email,
        data.phone,
        data.role
      ]
    );
  };

  // 🏠 כל החדרים עם חבילה
const getAllRooms = () => {
    return run(`
      SELECT r.*, p.name AS program_name
      FROM Rooms r
      LEFT JOIN Programs p ON p.id = r.program_id
    `);
  };
  
  // ➕ הוספת חדר
  const creatRoom = (data) => {
    return run(
      `
      INSERT INTO Rooms (room_number, type, status, program_id)
      VALUES (?, ?, ?, ?)
      `,
      [
        data.room_number,
        data.type,
        data.status || "available",
        data.program_id || null
      ]
    );
  };

  // 🔄 עדכון סטטוס חדר
  const updateRoomStatus = (id, status) => {
    return run(
      `
      UPDATE Rooms
      SET status = ?
      WHERE id = ?
      `,
      [status, id]
    );
  };
  
  // כל הטיפולים
const getAllTreatments = () => {
    return run(`
      SELECT *
      FROM Treatments
      ORDER BY name
    `);
  };
  
  // הוספת טיפול
  const creatTreatment = (data) => {
    return run(
      `
      INSERT INTO Treatments (name, description, duration_minutes)
      VALUES (?, ?, ?)
      `,
      [
        data.name,
        data.description,
        data.duration_minutes
      ]
    );
  };
  
  // עדכון טיפול
  const updateTreatment = (id, data) => {
    return run(
      `
      UPDATE Treatments
      SET name = ?, description = ?, duration_minutes = ?
      WHERE id = ?
      `,
      [
        data.name,
        data.description,
        data.duration_minutes,
        id
      ]
    );
  };

const getActiveOrders = () => {
  return run(`
    SELECT
      o.*,
      u.full_name,
      r.room_number,
      p.name AS program_name
    FROM Orders o
    JOIN Mothers m ON m.id = o.mother_id
    JOIN Users u ON u.id = m.user_id
    LEFT JOIN Rooms r ON r.id = o.room_id
    LEFT JOIN Programs p ON p.id = o.program_id
    WHERE o.status = 'approved'
    AND CURDATE() BETWEEN o.start_date AND o.end_date
    ORDER BY o.start_date
  `);
};

const getHistoryOrders = () => {
  return run(`
    SELECT
      o.*,
      u.full_name,
      r.room_number,
      p.name AS program_name
    FROM Orders o
    JOIN Mothers m ON m.id = o.mother_id
    JOIN Users u ON u.id = m.user_id
    LEFT JOIN Rooms r ON r.id = o.room_id
    LEFT JOIN Programs p ON p.id = o.program_id
    WHERE o.end_date < CURDATE()
    ORDER BY o.end_date DESC
  `);
};
module.exports = {
  getAllUsers,
  updateUser,
  creatUser,
  getAllRooms,
  creatRoom,
  updateRoomStatus,
  getAllTreatments,
  creatTreatment,
  updateTreatment,
  getActiveOrders,
  getHistoryOrders
};