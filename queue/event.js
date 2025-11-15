const Queue = require("bull");

const eventQueue = new Queue("event-queue", {
  redis: { host: "127.0.0.1", port: 6379 },
});

module.exports = eventQueue;
