app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Server is running" });
});
