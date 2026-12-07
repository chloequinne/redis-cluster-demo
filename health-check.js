const redis = require("redis");
const client = redis.createClient({ url: "redis://localhost:7000" });
async function health() {
  await client.connect();
  const pong = await client.ping();
  console.log("Redis:", pong);
  await client.quit();
}
health();
