const express = require("express");
const router = express.Router();

const ordersController = require("../Controllers/OrdersController");

router.post("/", ordersController.createOrder);

router.get(
  "/active/:id",
  ordersController.getActiveOrder
);

router.put(
  "/:id/cancel",
  ordersController.cancelOrder
);
router.get("/active", ordersController.getAllActiveOrders);
module.exports = router;