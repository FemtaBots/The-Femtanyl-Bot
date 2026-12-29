# FemtaNews Bot ᗢ — website

A responsive static landing page for an unofficial Femtanyl release-alert Discord bot.

## Run locally

Open `index.html` in a browser. No build step or package install is needed.

For a local web server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Before launch

1. Open `script.js`.
2. Find `handleInviteClick()` under `DISCORD INVITE PLACEHOLDER`.
3. Add your Discord OAuth2 authorization redirect inside that function. All visible add-to-Discord buttons use this handler and intentionally do nothing until you add the redirect.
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

The site shows an awaiting-connection state until a real endpoint is configured. It does not invent release events or claim to monitor new music when no service is connected. The Discord invite buttons are placeholders by design.

## GitHub Pages

The site uses plain HTML, CSS, and JavaScript. In the repository settings, enable GitHub Pages and select the `main` branch with the root folder as the publishing source.

## Design notes

- Custom angular cat-like mascot graphic drawn as inline SVG; it is not official Token artwork.
- Hot pink, acid yellow, electric blue, photocopy grain, angular stickers, mono labels, and music-zine typography.
- Responsive mobile navigation, working anchor links, expandable FAQ, and reduced-motion support.
- Optional status API for a future live feed.

## Disclaimer

Unofficial fan project. Not affiliated with, endorsed by, or managed by Femtanyl or their representatives. Artist names and related marks belong to their respective owners.
