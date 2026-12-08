const redis = require("redis");
async function main() {
  const sub = redis.createClient();
  const pub = redis.createClient();
  await sub.connect(); await pub.connect();
  await sub.subscribe("news", (msg) => console.log("Received:", msg));
  await pub.publish("news", "Hello subscribers!");
}
main();
