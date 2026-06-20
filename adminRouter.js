const express = require("express");
const router = express.Router();

const adminController = require("../Controllers/adminController");

router.get("/users", adminController.getAllUsers);
router.put(  "/users/:id", adminController.updateUser );
router.post("/users",adminController.creatUser);
// 🏠 חדרים
router.get("/rooms", adminController.getRooms);
router.post("/rooms", adminController.creatRoom);
router.put("/rooms/:id/status", adminController.updateStatus);
// router.put("/rooms/:id/program", adminController.updateRoomProgram);
// 💊 טיפולים
router.get("/treatments", adminController.getTreatments);
router.post("/treatments", adminController.creatTreatment);
router.put("/treatments/:id", adminController.updateTreatment);

router.get( "/orders/active", adminController.getActiveOrders);
 router.get(  "/orders/history",  adminController.getHistoryOrders);
module.exports = router;