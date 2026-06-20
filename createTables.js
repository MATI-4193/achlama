const conDB = require("./connectToDB");
const fs = require("fs");
const path = require("path");

function createTable(query, tableName) {
  return new Promise((resolve, reject) => {
    conDB.query(query, (err) => {
      if (err) {
        console.log(`❌ Error creating ${tableName}:`, err.message);
        return reject(err);
      }
      console.log(`✅ ${tableName} table created`);
      resolve();
    });
  });
}

async function createTables() {
  const sqlDir = path.join(__dirname, "sqlTables");

  const tableFiles = [
    "Users.sql",
    "Passwords.sql",
   
    "Programs.sql", "Rooms.sql",
    "Mothers.sql",
    "Orders.sql",
    "Babys.sql",
    "Treatments.sql",
    "Mother_Treatments.sql",
    "FeedingLog.sql",
    "Appointments.sql",
   
    "Room_Booking.sql",
    

  ];

  try {
    for (const file of tableFiles) {
      const filePath = path.join(sqlDir, file);

      const query = fs.readFileSync(filePath, "utf8");

      const tableName = file.replace(".sql", "");

      await createTable(query, tableName);
    }

    console.log("🎉 All tables created successfully!");
  } catch (err) {
    console.log("❌ Failed creating tables:", err.message);
    throw err;
  }
}
createTables()
module.exports = createTables;
