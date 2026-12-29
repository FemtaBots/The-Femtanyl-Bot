# FEMTA//PING — website

A responsive, static landing page for an unofficial Femtanyl release-alert Discord bot concept.

## Preview locally

Open `index.html` in a browser. No build step or package install is needed.

For a local web server, run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Before publishing

1. Open `script.js`.
2. Find the `handleInviteClick()` function under `DISCORD INVITE PLACEHOLDER`.
3. Add your Discord OAuth2 authorization redirect inside that function. All visible “Add to Discord” / “Get the bot” buttons use this handler and intentionally do nothing until you add the logic.
4. Optionally set `statusApi` in `config.js` to a JSON endpoint that returns live status data.

Example status response:

```json
{
  "status": "Monitoring",
  "title": "No new signal yet.",
  "message": "The release feed is being checked.",
  "meta": {
    "feed": "Connected",
    "latency": "2 min",
    "mood": "Impatient"
  }
}
```

The site intentionally shows an offline / awaiting-connection state until a real endpoint is configured. It does not invent release events or claim to be monitoring Femtanyl when no service is connected. The Discord invite buttons are inert placeholders by design; no authorization URL or redirect is configured.

## GitHub Pages

This is plain HTML, CSS, and JavaScript. Put the contents of this folder in the repository's published folder (usually the root), then enable GitHub Pages in the repository settings.

## Design notes

- Original custom cat-like graphic drawn as inline SVG; it is not official Token artwork.
- Hot pink, acid yellow, electric blue, photocopy grain, angular stickers, mono labels, and dense music-zine typography.
- Responsive mobile navigation, working anchor links, expandable FAQ, a clearly marked Discord invite click-handler placeholder, reduced-motion support, and optional status API.
- Official artist links point to Femtanyl's Bandcamp, YouTube, and Linktree.

## Disclaimer

Unofficial fan project. Not affiliated with, endorsed by, or managed by Femtanyl or their representatives. Artist names and related marks belong to their respective owners.
