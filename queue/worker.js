const eventQueue = require("./eventQueue");
const db = require("../config/db");

eventQueue.process(async (job) => {
  const event = job.data;
  console.log("Job received:", event);

  try {
    await db.execute(
      `INSERT INTO events (site_id, event_type, path, user_id, timestamp)
       VALUES (?, ?, ?, ?, ?)`,
      [
        event.site_id,
        event.event_type,
        event.path || "",
        event.user_id || "",
        event.timestamp,
      ]
    );
    console.log("Event inserted into DB");
  } catch (err) {
    console.error("Worker DB Error:", err);
  }
});
