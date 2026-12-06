# Our Theatre Collective: Programme Overview and Impact Framework (V2)

Animated presentation deck for Our Theatre Collective (OTC), Bengaluru.

- `index.html`: the deck (Netlify entry point). `deck-v2.html` is the same deck for the claude.ai artifact.
- `deck.js`, `deck.css`: the deck runner. Each slide runs in its own frame from `slides/`.
- `slides/01-opening` to `slides/09-the-plan`: the slides and their media.

## Run locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

A plain static site with no build step. On Netlify, publish this folder as it is (see `netlify.toml`).
