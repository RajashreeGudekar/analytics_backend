const express = require("express");
const cors = require("cors");
const app = express();

const ingestRoutes = require("./routes/ingest.routes");
const reportRoutes = require("./routes/report.routes");

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api", ingestRoutes);
app.use("/api", reportRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Server is running" });
});

// Start server
app.listen(5000, () => console.log("Server running on port 5000"));
