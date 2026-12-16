# clash-royale-draft

A web-based app that emulates Clash Royale's seasonal Draft game mode. Two players enter their player tags, their cards are fetched, and they take turns picking from shuffled card choices to build a deck.

## How the draft works

1. Each player enters their Clash Royale player tag (without the `#`).
2. The app loads each player's card collection from the backend.
3. Players alternately choose one card from the options presented until both decks are complete.

## Running it

The frontend needs the [CRD-Backend](https://github.com/raujimenez/CRD-Backend) service running (it proxies the official Clash Royale API and needs a `CLASH_TOKEN`).

```sh
# 1. backend (see its README)
export CLASH_TOKEN=your-token
./mvnw spring-boot:run        # http://localhost:8080

# 2. frontend
npm install
npm start                     # http://localhost:3000
```

### Configuration

| Variable | Default | Purpose |
| --- | --- | --- |
| `REACT_APP_API_URL` | `http://localhost:8080` | Base URL of CRD-Backend. Set at build time, e.g. `REACT_APP_API_URL=https://api.example.com npm run build`. See `.env.example`. |

If you serve the frontend from a different origin than `http://localhost:3000`, set `CORS_ALLOWED_ORIGINS` on the backend.

## Scripts

- `npm start` – dev server
- `npm run build` – production build in `build/`
- `npm test` – tests
