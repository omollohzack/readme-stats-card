import { fetchStats, renderCard } from '../lib/card.js';
export default async function handler(req, res) {
  const { username = 'omollohzack', theme = 'dark', accent } = req.query;
  try {
    const svg = renderCard(await fetchStats(username, process.env.GITHUB_TOKEN), { theme, accent: accent ? '#' + accent : undefined });
    res.setHeader('Content-Type', 'image/svg+xml');
    res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600');
    res.status(200).send(svg);
  } catch (e) { res.status(404).send(String(e.message)); }
}
