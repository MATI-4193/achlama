const db = require("../DB/connectToDB");

function run(sql, values = []) {
  return new Promise((resolve, reject) => {
    db.query(sql, values, (err, res) => {
      if (err) return reject(err);
      resolve(res);
    });
  });
}

//
// 👩 mother dashboard
//
const getFullDashboardByMotherId = async (motherId) => {
  const motherRows = await run(
    `
    SELECT
      m.*,
      u.full_name,
      u.email,
      u.phone,
      u.id_number,
      r.room_number,
      r.type AS room_type
    FROM Mothers m
    LEFT JOIN Users u
      ON u.id = m.user_id
    LEFT JOIN Rooms r
      ON r.id = m.room_id
    WHERE m.id = ?
    `,
    [motherId]
  );
  console.log(motherRows[0]);
  const mother = motherRows[0];
  if (!mother) throw new Error("Mother not found");
  const activeOrder = await run(
    `
    SELECT *
    FROM Orders
    WHERE mother_id = ?
      AND status = 'active'
    ORDER BY id DESC
    LIMIT 1
    `,
    [mother.id]
  );
  
  const order = activeOrder[0];
  
  let babies = [];
  
  if (order) {
    babies = await run(
      `
      SELECT *
      FROM Babies
      WHERE order_id = ?
      `,
      [order.id]
    );
  }
  
  let appointments = [];

  if (order) {
    appointments = await run(
      `
      SELECT *
      FROM Appointments
      WHERE order_id = ?
      `,
      [order.id]
    );
  }

  let treatments = [];

if (order) {
  treatments = await run(
    `
    SELECT mt.*, t.name
    FROM Mother_Treatments mt
    JOIN Treatments t ON t.id = mt.treatment_id
    WHERE mt.order_id = ?
    `,
    [order.id]
  );
}


  let feeding = [];

  if (order) {
    feeding = await run(
      `
      SELECT fl.*
      FROM FeedingLog fl
      JOIN Babies b ON b.id = fl.baby_id
      WHERE b.order_id = ?
      ORDER BY fl.feeding_time DESC
      `,
      [order.id]
    );
  }
  return {
    mother,
    babies,
    appointments,
    treatments,
    feeding
  };
};

//
// 👩‍⚕️ all mothers
//
const getAllMothers = async () => {
  try {
    return run(`
      SELECT 
        m.id,
        u.full_name,
        u.id_number
      FROM Mothers m
      LEFT JOIN Users u ON u.id = m.user_id
      LIMIT 50
    `);
  } catch (err) {
    console.log("DB ERROR:", err);
    throw err;
  }
};
//
// 💊 GET treatments + appointments (schedule)
//
const getSchedule = async (motherId) => {

  const activeOrder = await run(
    `
    SELECT id
    FROM Orders
    WHERE mother_id = ?
      AND status = 'active'
    ORDER BY id DESC
    LIMIT 1
    `,
    [motherId]
  );

  const order = activeOrder[0];

  if (!order) {
    return [];
  }

  return run(
    `
    SELECT
      mt.id,
      mt.mother_id,
      t.name AS title,
      mt.scheduled_time AS date,
      mt.status,
      'treatment' AS type
    FROM Mother_Treatments mt
    JOIN Treatments t ON t.id = mt.treatment_id
    WHERE mt.order_id = ?

    UNION ALL

    SELECT
      a.id,
      a.mother_id,
      a.title,
      a.appointment_date AS date,
      a.status,
      'appointment' AS type
    FROM Appointments a
    WHERE a.order_id = ?

    ORDER BY date ASC
    `,
    [order.id, order.id]
  );
};

//
// 💊 ADD treatment/appointment (הוספה אחת נקייה)
//
const creatMotherTask = async (data) => {

  // טיפול
  if (data.type === "treatment") {
    return run(`
    INSERT INTO Mother_Treatments
    (order_id, mother_id, treatment_id, scheduled_time, status, nurse_id)
    VALUES (?, ?, ?, ?, ?, ?)
    `, [
      data.order_id,
      data.mother_id,
      data.treatment_id,
      data.scheduled_time,
      "pending",
      data.nurse_id || null
    ]);
  }

  // תור
  if (data.type === "appointment") {
    return run(`
    INSERT INTO Appointments
    (order_id, mother_id, type, appointment_date, status, title)
    VALUES (?, ?, ?, ?, ?, ?)
    `, [
      data.order_id,
      data.mother_id,
      "other",
      data.scheduled_time,
      "pending",
      data.title
    ]);
  }

  throw new Error("Invalid type");
};
const updateMotherTreatmentStatus = (id, status) => {
  return run(
    `UPDATE Mother_Treatments SET status = ? WHERE id = ?`,
    [status, id]
  );
};
const updateAppointmentStatus = (id, status) => {
  return run(
    `UPDATE Appointments SET status = ? WHERE id = ?`,
    [status, id]
  );
}

const getMotherByUserId = async (userId) => {
  console.log("Searching mother by user_id =", userId);
  const rows = await run(
    `
    SELECT m.*, u.full_name, u.email, u.phone, u.id_number
    FROM Mothers m
    JOIN Users u ON u.id = m.user_id
    WHERE m.user_id = ?
    `,
    [userId]
  );

  return rows[0]; // אמא אחת
};

const updateBaby = async (babyId, data) => {
  return run(
    `
    UPDATE Babies
    SET birth_date = ?
    WHERE id = ?
    `,
    [
      data.birth_date,
      babyId
    ]
  );
};
const createMother = async (userId) => {
  return run(
    `
    INSERT INTO Mothers (user_id)
    VALUES (?)
    `,
    [userId]
  );
};
module.exports = {
  getFullDashboardByMotherId,
  getAllMothers,
  getSchedule,
  creatMotherTask,
  getMotherByUserId,
  updateMotherTreatmentStatus,
  updateBaby,
  updateAppointmentStatus,
  createMother

};