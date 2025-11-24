const express = require("express");
const router = express.Router();
const { logsmoke, getallsmokelog } = require("../controllers/smokecontroller");
const { getHealthanalysis } = require("../controllers/smokecontroller");
const { protect } = require("../middleware/middleware");

router.post("/", protect, logsmoke);

router.get("/", protect, getallsmokelog);

router.get("/analysis", protect, getHealthanalysis);

module.exports = router;
