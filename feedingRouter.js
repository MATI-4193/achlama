const express = require("express");

const router = express.Router();

const db = require("../DB/connectToDB");

router.post("/", async (req, res) => {

  try {
    console.log("BODY:");
    console.log(req.body);
    const {
      baby_id,
      feeding_time,
      feeding_type,
      amount,
      notes
    } = req.body;
    
    await db.promise().query(
      `
      INSERT INTO FeedingLog
      (baby_id, feeding_time, feeding_type, amount, notes)
      VALUES (?, ?, ?, ?, ?)
      `,
      [
        baby_id,
        feeding_time,
        feeding_type,
        amount === "" ? null : Number(amount),
        notes || null
      ]
    );

    res.send({
      success: true
    });

  } catch (err) {

    console.log(err);

    res.status(500).send("Server error");
  }
});

module.exports = router;