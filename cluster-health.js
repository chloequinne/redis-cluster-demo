async function clusterHealth(nodes) {
  const results = [];
  for (const node of nodes) {
    try {
      const pong = await node.ping();
      results.push({ node: node.options?.url, status: pong });
    } catch (e) {
      results.push({ node: node.options?.url, status: "down" });
    }
  }
  return results;
}
