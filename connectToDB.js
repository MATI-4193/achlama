const mysql = require("mysql2");

const conDB = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Ofakim123",
  database: "achlama"
});

conDB.connect((err) => {
  if (err) {
    console.log("❌ DB connection failed:", err.message);
    return;
  }
  console.log("✅ Connected to MySQL database: achlama");
});

module.exports = conDB;