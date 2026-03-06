export async function fetchPolymarketMarkets() {
  try {
   const res = await fetch(
  "https://corsproxy.io/?https://gamma-api.polymarket.com/markets"
);
    const data = await res.json();

    return data.slice(0, 20).map((market) => ({
      title: market.question,
      marketProb: Math.round((market.outcomes?.[0]?.price || 0) * 100),
      volume: market.volume
    }));

  } catch (err) {
    console.error("Error fetching markets:", err);
    return [];
  }
}