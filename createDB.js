const mysql = require("mysql2");

function createDB() {
  return new Promise((resolve, reject) => {
    const con = mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "Ofakim123",
    
    });

    con.connect((err) => {
      if (err) {
        console.log("❌ Connection error:", err.message);
        return reject(err);
      }

      console.log("✅ Connected");

      con.query("CREATE DATABASE IF NOT EXISTS achlama", (err) => {
        if (err) {
          console.log("❌ DB error:", err.message);
          return reject(err);
        }

        console.log("✅ Database achlama ready");

        con.end();
        resolve();
      });
    });
  });
}
createDB()
module.exports = createDB;