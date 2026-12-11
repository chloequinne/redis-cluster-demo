async function monitor(client) {
  const info = await client.info("memory");
  console.log(info);
  const stats = await client.info("stats");
  console.log(stats);
}
