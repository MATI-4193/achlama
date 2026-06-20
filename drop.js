const mysql = require("mysql2");

function cleanDB() {
  return new Promise((resolve, reject) => {
    const con = mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "Ofakim123",
    });

    con.connect((err) => {
      if (err) return reject(err);

      con.query("DROP DATABASE IF EXISTS achlama", (err) => {
        if (err) return reject(err);

        console.log("🗑 Database dropped");

        con.end();
        resolve();
      });
    });
  });
}
cleanDB();
module.exports = cleanDB;