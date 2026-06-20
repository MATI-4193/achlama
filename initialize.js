const db = require("./connectToDB");
const bcrypt = require("bcrypt");

function run(sql, values = []) {
  return new Promise((resolve, reject) => {
    db.query(sql, values, (err, res) => {
      if (err) return reject(err);
      resolve(res);
    });
  });
}

async function seed() {
  try {
    console.log("🌱 Seeding database...");
    await run("SET FOREIGN_KEY_CHECKS = 0");

    await run("DELETE FROM FeedingLog");
    await run("DELETE FROM Appointments");
    await run("DELETE FROM Mother_Treatments");
    await run("DELETE FROM Babies");
    
    await run("DELETE FROM Mothers");
    await run("DELETE FROM Programs");
    await run("DELETE FROM Rooms");
    await run("DELETE FROM Treatments");
    await run("DELETE FROM Passwords");
    await run("DELETE FROM Users");
    
    await run("SET FOREIGN_KEY_CHECKS = 1");
    // 🔄 reset auto increment
    await run("ALTER TABLE Users AUTO_INCREMENT = 1");
    await run("ALTER TABLE Rooms AUTO_INCREMENT = 1");
    await run("ALTER TABLE Mothers AUTO_INCREMENT = 1");
    await run("ALTER TABLE Babies AUTO_INCREMENT = 1");
    await run("ALTER TABLE Treatments AUTO_INCREMENT = 1");
    await run("ALTER TABLE Mother_Treatments AUTO_INCREMENT = 1");

    // ================= USERS =================
    await run(`
      INSERT INTO Users (full_name, id_number, email, role, phone)
      VALUES
      ('Admin User', '111111111', 'admin@mail.com', 'admin', '0500000000'),
      ('Sarah Ochayon', '222222222', 'sarah@mail.com', 'nurse', '0501111111'),
      ('Dana Levi', '333333333', 'dana@mail.com', 'mother', '0502222222'),
      ('Maya Cohen', '444444444', 'maya@mail.com', 'mother', '0503333333')
    `);

    // ================= PASSWORDS (bcrypt!) =================
    const p1 = await bcrypt.hash("1234", 10);
    const p2 = await bcrypt.hash("5678", 10);
    const p3 = await bcrypt.hash("333333333", 10);
    const p4 = await bcrypt.hash("5690", 10);

    await run(`
  INSERT INTO Passwords (user_id, password_hash)
  VALUES
  (?, ?),
  (?, ?),
  (?, ?),
  (?, ?)
`, [1, p1, 2, p2, 3, p3, 4, p4]);
    // ================= ROOMS =================
    const rooms = await run(`
      INSERT INTO Rooms (room_number, type, status)
      VALUES
      ('101', 'single', 'occupied'),
      ('102', 'double', 'available'),
      ('103', 'suite', 'cleaning')
    `);

    // ================= PROGRAMS =================
    await run(`
      INSERT INTO Programs (name, description, duration_days, price)
      VALUES
      ('Basic', 'Basic care program', 3, 1500),
      ('Classic', 'Classic care program', 3, 2200),
      ('Premium', 'Full care program', 5, 3000)
    `);

    console.log("✅ Seed completed successfully!");
  } catch (err) {
    console.log("❌ Seed error:", err.message);
  } finally {
    db.end();
  }
}

seed();