const usersModel = require("../Models/usersModel");
const mothersModel = require("../Models/mothersModel");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const JWT_SECRET = "super_secret_key";

// ================= REGISTER =================
const register = async (req, res) => {
  try {
    const { full_name, email, password, phone, id_number } = req.body;

    const existing = await usersModel.getUserByEmail(email);
    if (existing) return res.status(400).send("User already exists");

    const hash = await bcrypt.hash(password, 10);

    const result = await usersModel.createUser({
      full_name,
      email,
      id_number,
      role: "mother",
      phone
    });

    const userId = result.insertId;

    await usersModel.savePassword(userId, hash);

    const motherRes = await mothersModel.createMother(userId);
    const mother = await mothersModel.getMotherByUserId(userId);

    const token = jwt.sign(
      { id: userId, role: "mother" },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.send({
      user: {
        id: userId,
        mother_id: mother.id,
        full_name,
        email,
        role: "mother"
      },
      token
    });

  } catch (err) {
    console.log(err);
    res.status(500).send(err.message);
  }
};

// ================= LOGIN =================
const login = async (req, res) => {
  try {
    const { id_number, password } = req.body;

    const user = await usersModel.findByIdNumber(id_number);
    if (!user) return res.status(404).send("User not found");

    // 🔴 בדיקת משתמש פעיל
    if (!user.is_active) {
      return res.status(403).send("Your account has been disabled. Contact admin.");
    }

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(401).send("Wrong password");

    const mother = await mothersModel.getMotherByUserId(user.id);

    const token = jwt.sign(
      { id: user.id, role: user.role },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    delete user.password_hash;

    res.send({
      user: {
        id: user.id,
        role: user.role,
        mother_id: mother?.id || null
      },
      token
    });

  } catch (err) {
    console.log(err);
    res.status(500).send("Server error");
  }
};

module.exports = {
register,
login
};
