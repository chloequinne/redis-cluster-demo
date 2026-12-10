async function setWithTTL(client, key, value, ttlSeconds) {
  await client.set(key, value, { EX: ttlSeconds });
}
async function getTTL(client, key) {
  return client.ttl(key);
}
