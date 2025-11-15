const express = require("express");
const router = express.Router();
const { getStats } = require("../controller/report.controller");

router.get("/stats", getStats);

module.exports = router;
