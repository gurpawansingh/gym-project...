# Running FitForge

Use Node.js 22.12 or newer. Install both workspaces from the project root with `npm install`.

Run these commands in separate terminals.

| Command | Local address |
| --- | --- |
| `npm run dev:client` | `http://localhost:5173` |
| `npm run dev:server` | `http://localhost:5000/api/health` |

Both can start with default settings. Copy `.env.example` to `.env` for database configuration or to override the API port. Restart both processes after a port change so Vite picks up the new proxy target.

Set the optional `VITE_FITFORGE_*` values in the root `.env` to display verified office, founder, and app-store details in the footer. These settings are public. Restart Vite after changing them and rebuild for production.

## Deployment

Run `npm run build` from the project root and serve `client/dist`. Configure an SPA fallback to `index.html` for frontend routes and proxy `/api` to the Express service. Start the Express service from the project root with `npm start`.

Set the public site URL in `client/public/sitemap.xml` before publishing. Supply production environment settings through the hosting platform. See [Database](database.md) for the local PostgreSQL setup.
