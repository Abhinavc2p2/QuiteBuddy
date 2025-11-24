const express = require("express");
const router = express.Router();
const { loginUser, registeruser } = require("../controllers/authcontroller");

router.post("/register", registeruser);
router.post("/login", loginUser);

module.exports = router;
