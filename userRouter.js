const express = require("express");

const router = express.Router();

const usersController = require("../Controllers/usersController");
console.log("LOGIN ROUTE LOADED");
console.log(usersController);
router.post("/login", usersController.login);
router.post("/register", usersController.register);
router.get("/", (req, res) => {
  res.send("LOGIN GET WORKS");
});

module.exports = router;