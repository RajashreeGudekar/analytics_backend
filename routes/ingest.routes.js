const express = require("express");
const router = express.Router();
const { captureEvent } = require("../controller/ingest.controller");

router.post("/event", captureEvent);

module.exports = router;
