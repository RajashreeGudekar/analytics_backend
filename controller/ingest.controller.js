const db = require("../config/db");

exports.captureEvent = async (req, res) => {
  const { site_id, event_type, path, user_id, timestamp } = req.body;

  if (!site_id || !event_type || !timestamp) {
    return res.status(400).json({ error: "site_id, event_type, timestamp required" });
  }

  try {
    await db.execute(
      `INSERT INTO events (site_id, event_type, path, user_id, timestamp)
       VALUES (?, ?, ?, ?, ?)`,
      [site_id, event_type, path || "", user_id || "", timestamp]
    );

    res.json({ success: true, message: "Event stored successfully" });
  } catch (err) {
    console.error("DB Error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};
