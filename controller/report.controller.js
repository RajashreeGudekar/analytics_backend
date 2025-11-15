const db = require("../config/db");

exports.getStats = async (req, res) => {
  const { site_id, date } = req.query;

  if (!site_id || !date) {
    return res.status(400).json({ error: "site_id and date required" });
  }

  try {
    const [totalViews] = await db.execute(
      "SELECT COUNT(*) AS total FROM events WHERE site_id=? AND DATE(timestamp)=?",
      [site_id, date]
    );

    const [uniqueUsers] = await db.execute(
      "SELECT COUNT(DISTINCT user_id) AS unique_users FROM events WHERE site_id=? AND DATE(timestamp)=?",
      [site_id, date]
    );

    const [topPaths] = await db.execute(
      `SELECT path, COUNT(*) AS views
       FROM events
       WHERE site_id=? AND DATE(timestamp)=?
       GROUP BY path
       ORDER BY views DESC
       LIMIT 10`,
      [site_id, date]
    );

    res.json({
      site_id,
      date,
      total_views: totalViews[0].total,
      unique_users: uniqueUsers[0].unique_users,
      top_paths: topPaths,
    });
  } catch (err) {
    console.error("DB Error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};
