const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = n => n >= 1000 ? (n/1000).toFixed(1).replace(/\.0$/,'') + 'k' : String(n ?? 0);

export async function fetchStats(username, token) {
  const h = { 'User-Agent': 'readme-stats-card', Accept: 'application/vnd.github+json' };
  if (token) h.Authorization = `Bearer ${token}`;
  const u = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { headers: h });
  if (!u.ok) throw new Error(`GitHub user ${username}: ${u.status}`);
  const user = await u.json();
  let stars = 0; const langs = {};
  for (let page = 1; page <= 3; page++) {
    const r = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&page=${page}&type=owner`, { headers: h });
    if (!r.ok) break;
    const repos = await r.json();
    for (const repo of repos) {
      if (!repo.fork) stars += repo.stargazers_count || 0;
      if (repo.language) langs[repo.language] = (langs[repo.language] || 0) + 1;
    }
    if (repos.length < 100) break;
  }
  const topLang = Object.entries(langs).sort((a,b)=>b[1]-a[1])[0]?.[0] || '—';
  return { login: user.login, name: user.name || user.login, followers: user.followers,
    following: user.following, repos: user.public_repos, gists: user.public_gists,
    stars, topLang, joined: new Date(user.created_at).getFullYear() };
}

export function renderCard(s, { theme = 'dark', accent } = {}) {
  const dark = theme !== 'light';
  const bg = dark ? '#0d1117' : '#ffffff', fg = dark ? '#e6edf3' : '#1f2328';
  const muted = dark ? '#8b949e' : '#656d76', border = dark ? '#30363d' : '#d0d7de';
  const ac = /^#[0-9a-fA-F]{6}$/.test(accent || '') ? accent : '#00c853';
  const rows = [
    ['★', 'Total stars', fmt(s.stars)], ['⬢', 'Public repos', fmt(s.repos)],
    ['👥', 'Followers', fmt(s.followers)], ['⌘', 'Top language', s.topLang],
  ];
  const rowSvg = rows.map(([icon,label,val],i)=>`
    <text x="28" y="${86+i*28}" class="icon">${icon}</text>
    <text x="52" y="${86+i*28}" class="label">${esc(label)}</text>
    <text x="467" y="${86+i*28}" text-anchor="end" class="value">${esc(val)}</text>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="495" height="205" viewBox="0 0 495 205" role="img" aria-label="${esc(s.name)} GitHub stats">
  <style>.title{font:600 18px 'Segoe UI',Ubuntu,sans-serif;fill:${ac}}.label{font:14px 'Segoe UI',Ubuntu,sans-serif;fill:${fg}}.value{font:600 14px 'Segoe UI',Ubuntu,sans-serif;fill:${fg}}.icon{font:14px sans-serif;fill:${ac}}.sub{font:12px 'Segoe UI',Ubuntu,sans-serif;fill:${muted}}</style>
  <rect x="0.5" y="0.5" width="494" height="204" rx="10" fill="${bg}" stroke="${border}"/>
  <text x="28" y="38" class="title">${esc(s.name)}'s GitHub Stats</text>
  <text x="467" y="38" text-anchor="end" class="sub">@${esc(s.login)} · since ${s.joined}</text>
  <line x1="28" y1="52" x2="467" y2="52" stroke="${border}"/>${rowSvg}
  <text x="467" y="196" text-anchor="end" class="sub">readme-stats-card by @omollohzack</text>
</svg>`;
}

export function renderTyping(lines, { color = '00C853', size = 24, duration = 2800, pause = 900, width = 640, font = 'Fira Code' } = {}) {
  const clean = (Array.isArray(lines) ? lines : [lines]).map(l => String(l).slice(0, 120)).filter(Boolean);
  if (!clean.length) clean.push('Hello, world!');
  const col = /^[0-9a-fA-F]{6}$/.test(color) ? '#' + color : '#00C853';
  const sz = Math.min(60, Math.max(10, +size || 24));
  const dur = Math.min(10000, Math.max(500, +duration || 2800));
  const pau = Math.min(5000, Math.max(0, +pause || 0));
  const w = Math.min(1200, Math.max(200, +width || 640));
  const h = Math.round(sz * 1.6);
  const cycle = clean.length * (dur + pau);
  // Each line: type in (clip width 0->full), hold, delete. SMIL so it animates inside GitHub READMEs.
  const groups = clean.map((line, i) => {
    const start = i * (dur + pau);
    const typeEnd = start + dur * 0.55, holdEnd = start + dur, end = start + dur + pau;
    const pct = t => (t / cycle * 100).toFixed(3);
    const textW = Math.min(w - 20, Math.ceil(line.length * sz * 0.62));
    const x = Math.round((w - textW) / 2);
    return `<clipPath id="c${i}"><rect x="${x}" y="0" height="${h}" width="0">
      <animate attributeName="width" dur="${cycle}ms" repeatCount="indefinite"
        values="0;0;${textW};${textW};0;0" keyTimes="0;${pct(start)/100};${pct(typeEnd)/100};${pct(holdEnd)/100};${pct(end)/100};1"/></rect></clipPath>
    <text x="${x}" y="${Math.round(h*0.68)}" clip-path="url(#c${i})" class="t">${esc(line)}</text>
    <rect y="${Math.round(h*0.25)}" width="3" height="${sz}" fill="${col}">
      <animate attributeName="x" dur="${cycle}ms" repeatCount="indefinite"
        values="${x};${x};${x+textW};${x+textW};${x};${x}" keyTimes="0;${pct(start)/100};${pct(typeEnd)/100};${pct(holdEnd)/100};${pct(end)/100};1"/>
      <animate attributeName="opacity" dur="${cycle}ms" repeatCount="indefinite"
        values="0;1;1;0" keyTimes="0;${pct(start)/100};${pct(end)/100};1"/></rect>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(clean.join(' — '))}">
  <style>.t{font:${sz}px '${esc(font.replace(/[^a-zA-Z0-9 ]/g,''))}',monospace;fill:${col}}</style>${groups}
</svg>`;
}
