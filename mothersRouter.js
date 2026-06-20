const express = require("express");
const router = express.Router();

const mothersController = require("../Controllers/mothersController");

// 👩 list
router.get("/all", mothersController.getAllMothers);

// 👩 dashboard
router.get("/:id/dashboard", mothersController.getDashboard);

// 📅 schedule
router.get("/:id/schedule", mothersController.getSchedule);

// 💊 tasks
router.post("/:id/task", mothersController.creatMotherTask);

router.put("/:id/status", mothersController.updateMotherTreatmentStatus);
// 👶 update baby
router.put("/baby/:id", mothersController.updateBaby);

module.exports = router;