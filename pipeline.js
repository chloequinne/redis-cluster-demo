async function bulkInsert(client, items) {
  const multi = client.multi();
  items.forEach((item, i) => multi.set(`item:${i}`, JSON.stringify(item)));
  return multi.exec();
}
