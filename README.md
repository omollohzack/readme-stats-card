# README Stats Card

Built in Nairobi, for developers building in public — wherever you are.

I wanted profile cards I actually own. The hosted ones kept rate-limiting,
going down, or showing someone else's branding on my page. So this is my own
take: a **stats card** and a **typing-text SVG** with your own lines,
generated inside *your* repo by a GitHub Action. No third-party server to go
down, no rate-limit surprises, nothing to pay for. Fork it, make it yours.

<p align="center">
  <img src="./assets/typing-demo.svg" alt="AI Engineer & Full-Stack Developer — Building LLM Apps & AI Agents — Open Source Contributor" />
</p>
<p align="center">
  <img src="./assets/demo.svg" alt="omollohzack GitHub stats" />
</p>

**Try the generator:** https://raw.githack.com/omollohzack/readme-stats-card/main/index.html

## Quick start (2 minutes)

1. In your profile repo (`your-username/your-username`), add
   `.github/workflows/card.yml`:

```yaml
name: Update README card
on:
  schedule: [{cron: "0 0 * * *"}]
  workflow_dispatch:
permissions: {contents: write}
jobs:
  card:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: omollohzack/readme-stats-card@main
        with:
          username: your-username
          theme: dark            # or light
          typing-lines: "Hello, I'm …;I build …;Open source contributor"
      - run: |
          git config user.name "github-actions[bot]"
          git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
          git add assets/
          git diff --cached --quiet || git commit -m "Update README card"
          git push
```

2. Run it once from the **Actions** tab, then embed in your README:

```markdown
<p align="center"><img src="./assets/typing.svg" alt="typing intro" /></p>
<p align="center"><img src="./assets/card.svg" alt="GitHub stats" /></p>
```

The card refreshes daily: total stars, public repos, followers, top language.

## Self-hosted API (optional)

Prefer a live URL you control? Deploy this repo to Vercel
(free Hobby plan) and embed:

```markdown
![stats](https://YOUR-DEPLOYMENT.vercel.app/api/card?username=your-username&theme=dark)
![typing](https://YOUR-DEPLOYMENT.vercel.app/api/typing?lines=Hello;World&color=00C853&size=24)
```

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/omollohzack/readme-stats-card)

Typing params: `lines` (`;`-separated), `color` (hex, no `#`), `size`,
`duration` (ms per line), `pause` (ms), `width`, `font`.
Card params: `username`, `theme` (`dark`/`light`), `accent` (hex, no `#`).

## Support

If this card is on your profile, a star helps — and if it saved you time,
consider sponsoring: https://github.com/sponsors/omollohzack ❤

Built by [Odiwuor Zacharia Omollo](https://github.com/omollohzack) · MIT
