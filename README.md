# Medvale

Medvale combines self-paced medical revision with live multiplayer games. The React client uses Vite and Socket.IO. The Express server runs matches and connects to Supabase for account and study data.

## Local development

Use Node.js 22 or 24 and npm. From the project root, install the locked dependencies.

```sh
npm ci --prefix client
npm ci --prefix server
```

Set the following entry in `client/.env.local` before starting Vite. Without this override, the client defaults to the deployed API. Keep local environment files out of version control.

```dotenv
VITE_SERVER_URL=http://localhost:3002
```

Run `npm run dev:server` and `npm run dev:client` in separate terminals. Open [localhost:5173](http://localhost:5173). The server defaults to port 3002. Without Supabase and Google OAuth configuration, use guest play and the server's local question fallback. Some modes require a populated database.

## Checks

- `npm test` runs the client and server suites with Node's test runner.
- `npm run check` runs both suites and builds the client for production.
- `npm --prefix client test` and `npm --prefix server test` run one suite at a time.

To check multiplayer manually, use two separate browser profiles and distinct guest names. Cancel a PvP quick join and verify that no lobby appears. Create a lobby, join by code in the second profile, change the question source and confirm that both players see the change. Start a duel and check that both players receive the same question.

## Code map

| Location | Responsibility |
| --- | --- |
| `client/src/main.jsx` | Routes, global providers and page boundaries |
| `client/src/App.jsx` | Game phases, match state and screen composition |
| `client/src/app/` | Launch links, profile loading, lobby requests, socket listeners and timers |
| `client/src/components/play/` | Online game catalogue, question sources, match options and lobby code |
| `client/src/components/dashboard/` | Shared dashboard sections, data loading, dropdowns and daily rewards |
| `client/src/auth.js` and `client/src/socket.js` | Account cache, HTTP session and shared socket connection |
| `server/index.js` | Express endpoints, socket handlers and match coordination |

Socket listeners share a connection with friend invitations. Register game listeners through `gameEvents` and dispose only the handlers owned by that screen. Create, join and quick join all use `createLobbySession`. The server acknowledges the request before broadcasting the first lobby update.
