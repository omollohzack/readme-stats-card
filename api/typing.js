import { renderTyping } from '../lib/card.js';
export default function handler(req, res) {
  const q = req.query;
  const lines = String(q.lines || 'Hello, world!').split(';');
  res.setHeader('Content-Type', 'image/svg+xml');
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.status(200).send(renderTyping(lines, q));
}
