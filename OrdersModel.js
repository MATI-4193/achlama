const db = require("../DB/connectToDB");
const mothersModel =
  require("./mothersModel");

function run(sql, values = []) {
  return new Promise((resolve, reject) => {
    db.query(sql, values, (err, res) => {
      if (err) return reject(err);
      resolve(res);
    });
  });
}

// 🛒 CREATE ORDER
const createOrder = async (data) => {
const mother =
  await mothersModel.getMotherByUserId(
    data.mother_id
  );

if (!mother) {
  throw new Error("Mother not found");
}

data.mother_id = mother.id;
  // ===============================
  // 🧹 לא חובה – ניקוי חדרים ישנים
  // (אפשר להשאיר או למחוק)
  // ===============================
  await run(`
    UPDATE Rooms r
    SET r.status = 'available'
    WHERE r.id IN (
      SELECT room_id
      FROM (
        SELECT room_id
        FROM Room_Bookings
        WHERE end_date < CURDATE()
      ) x
    )
  `);

  // ===============================
  // 📅 בדיקת תאריך התחלה
  // ===============================
  const start = new Date(data.start_date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (start < today) {
    throw new Error("אי אפשר לבחור תאריך שעבר");
  }

  // ===============================
  // 📆 חישוב תאריכים
  // ===============================
  const baseDays = Math.ceil(
    (new Date(data.end_date) - start) /
    (1000 * 60 * 60 * 24)
  );

  const totalDays =
    baseDays + Number(data.extra_days || 0);

  const finalEnd = new Date(start);
  finalEnd.setDate(finalEnd.getDate() + totalDays);

  const endDate = finalEnd.toISOString().split("T")[0];

  // ===============================
  // 💰 תוכנית
  // ===============================
  const programs = await run(
    `SELECT * FROM Programs WHERE id = ?`,
    [data.program_id]
  );

  const program = programs[0];

  if (!program) {
    throw new Error("Program not found");
  }

  // ===============================
  // 💰 מחיר
  // ===============================
  const totalPrice =
    Number(program.price) +
    (Number(data.extra_days || 0) * 300) +
    ((Number(data.babies_count || 1) - 1) * 400);

  // ===============================
  // 🏨 סוג חדר
  // ===============================
  let roomType = "double";

  if (program.name === "Classic") roomType = "single";
  if (program.name === "Premium") roomType = "suite";

  // ===============================
  // 🏨 מציאת חדר פנוי (חשוב!)
  // ===============================
  console.log("roomType =", roomType);

const rooms = await run(
  `
  SELECT *
  FROM Rooms r
  WHERE r.type = ?
    AND NOT EXISTS (
      SELECT 1
      FROM Room_Bookings b
      WHERE b.room_id = r.id
        AND b.start_date <= ?
        AND b.end_date >= ?
    )
  LIMIT 1
  `,
  [
    roomType,
    endDate,
    data.start_date
  ]
);

console.log("Rooms found =", rooms);

  const room = rooms[0];

  if (!room) {
    throw new Error("אין חדר פנוי");
  }

  // ===============================
  // 🛒 יצירת הזמנה
  // ===============================
  const result = await run(
    `
    INSERT INTO Orders
    (mother_id, program_id, room_id, start_date, end_date, babies_count, extra_days, notes, total_price, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'active')
    `,
    [
      data.mother_id,
      data.program_id,
      room.id,
      data.start_date,
      endDate,
      data.babies_count,
      data.extra_days,
      data.notes,
      totalPrice
    ]
  );

  // ===============================
  // 🏨 סימון חדר כתפוס
  // ===============================
  await run(
    `UPDATE Rooms SET status='occupied' WHERE id=?`,
    [room.id]
  );

  // ===============================
  // 📅 יצירת booking
  // ===============================
  await run(
    `
    INSERT INTO Room_Bookings
    (room_id, start_date, end_date, order_id)
    VALUES (?, ?, ?, ?)
    `,
    [
      room.id,
      data.start_date,
      endDate,
      result.insertId
    ]
  );

  // ===============================
  // 👩 עדכון אמא
  // ===============================
  await run(
    `
    UPDATE Mothers
    SET room_id=?, program_id=?, check_in_date=?, check_out_date=?
    WHERE id=?
    `,
    [
      room.id,
      data.program_id,
      data.start_date,
      endDate,
      data.mother_id
    ]
  );

  // ===============================
  // 👶 יצירת תינוקות
  // ===============================
  const existingBabies = await run(
    `SELECT COUNT(*) AS total FROM Babies WHERE mother_id=?`,
    [data.mother_id]
  );

  const currentCount = existingBabies[0].total;

  for (
    let i = currentCount + 1;
    i <= currentCount + Number(data.babies_count);
    i++
  ) {
    await run(
      `
      INSERT INTO Babies
      (mother_id, order_id, baby_label, birth_date, status)
      VALUES (?, ?, ?, ?,?)
      `,
      [
        data.mother_id,
        result.insertId,
        `תינוק ${i}`,
        null,
        "healthy"
      ]
    );
  }

  // ===============================
  // ✅ תשובה
  // ===============================
  return {
    success: true,
    room,
    end_date: endDate,
    total_price: totalPrice
  };
};

// 📄 ACTIVE ORDER
const getActiveOrder = async (motherId) => {
  console.log("MODEL RECEIVED =", motherId);
  const rows = await run(
    `
    SELECT o.*
    FROM Orders o
  
    WHERE o.mother_id = ?
      AND o.status = 'active'
      AND o.end_date >= CURDATE()
    ORDER BY o.id DESC
    LIMIT 1
    `,
    [motherId]
  );

  return rows[0];
};

// ❌ CANCEL ORDER (מתוקן!)
const cancelOrder = async (id) => {

  const orders = await run(
    `SELECT * FROM Orders WHERE id=?`,
    [id]
  );

  const order = orders[0];

  if (!order) {
    throw new Error("Order not found");
  }

  // ❌ ביטול הזמנה
  await run(
    `UPDATE Orders SET status='cancelled' WHERE id=?`,
    [id]
  );

  // 🗑 מחיקת booking
  await run(
    `DELETE FROM Room_Bookings WHERE order_id=?`,
    [id]
  );

  // 🔥 בדיקה אם יש עוד הזמנות פעילות לחדר
  const activeOrders = await run(
    `
    SELECT * FROM Orders
    WHERE room_id=?
      AND status='active'
      AND end_date >= CURDATE()
    `,
    [order.room_id]
  );

  // 🏨 רק אם אין - משחררים חדר
  if (activeOrders.length === 0) {
    await run(
      `UPDATE Rooms SET status='available' WHERE id=?`,
      [order.room_id]
    );
  }

  return { success: true };
};

const getAllActiveOrders = async () => {
  const rows = await run(`
    SELECT o.*, u.full_name, p.name AS program_name, r.room_number
    FROM Orders o
    JOIN Mothers m ON m.id = o.mother_id
    JOIN Users u ON u.id = m.user_id
    JOIN Programs p ON p.id = o.program_id
    JOIN Rooms r ON r.id = o.room_id
    WHERE o.status = 'active'
      AND o.end_date >= CURDATE()
    ORDER BY o.id DESC
  `);

  return rows;
};
module.exports = {
  createOrder,
  getActiveOrder,
  cancelOrder,
  getAllActiveOrders
};