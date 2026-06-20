const db = require("../DB/connectToDB");

function run(sql, values = []) {

  return new Promise((resolve, reject) => {

    db.query(sql, values, (err, res) => {

      if (err) {
        return reject(err);
      }

      resolve(res);
    });

  });
}

// ================= LOGIN =================
const findByIdNumber = async (id_number) => {

  const result = await run(
    `
SELECT
Users.*,
Passwords.password_hash
FROM Users

JOIN Passwords
  ON Users.id = Passwords.user_id

WHERE Users.id_number = ?
`,
    [id_number]

  );

  return result[0];
};

// ================= EMAIL CHECK =================
const getUserByEmail = async (email) => {

  const result = await run(
    `     SELECT *
    FROM Users
    WHERE email = ?
    `,
    [email]
  );

  return result[0];
};

// ================= CREATE USER =================
const createUser = async (data) => {

  const result = await run(
    `     INSERT INTO Users
    (
      full_name,
      email,
      id_number,
      role,
      phone
    )
    VALUES (?, ?, ?, ?, ?)
    `,
    [
      data.full_name,
      data.email,
      data.id_number,
      data.role,
      data.phone
    ]
  );

  return result;
};

// ================= SAVE PASSWORD =================
const savePassword = async (
  user_id,
  password_hash
) => {

  return run(
    `INSERT INTO Passwords
    (
      user_id,
      password_hash
    )
    VALUES (?, ?)
    `,
    [
      user_id,
      password_hash
    ]
  );
};

module.exports = {
  findByIdNumber,
  getUserByEmail,
  createUser,
  savePassword
};
