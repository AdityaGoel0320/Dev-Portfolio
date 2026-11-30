# Portfolio Project Guide

Personal developer portfolio with a React single-page frontend and a separate Express contact API. There is no root package or shared install; each directory has its own package-lock.json.

## Find the right code

- `frontend/src/main.jsx` mounts React with `BrowserRouter`; `frontend/src/App.jsx` defines `/`, `/about`, `/contact`, `/skills`, `/resume`, `/experience`, `/projects`, and `/admin`.
- `frontend/src/layout/Layout.jsx` provides the shared navbar, footer, floating menu, and route animations; reusable UI lives in `frontend/src/components/`. Keep page transitions responsive.
- Route content lives in `frontend/src/pages/`. About also renders the Skills page. The Resume page embeds a Google Drive file.
- `frontend/src/data/oldproject.js`, `experience.js`, and `skills.js` feed their corresponding pages. `project.js` is not imported by the current pages. Some page content is hardcoded in the page itself.
- Shared links are in `frontend/src/constant.js`; static images are in `frontend/public/images/`. Global CSS, DaisyUI configuration, and the light palette's Tailwind color overrides are in `frontend/src/index.css` (including remapped white, black, and neutral tokens).
- `backend/server.js` contains the entire Express API. `frontend/vercel.json` rewrites routes to `index.html` for SPA navigation.

## Run and verify

Run commands in the indicated directory, not the repository root:

- Frontend: `cd frontend`, `npm ci`, `npm run dev`. Use `npm run build` and `npm run lint` to check changes; `npm run preview` serves the production build.
- Backend: `cd backend`, `npm ci`, `npm run backend` (nodemon), or `node server.js`. The backend defaults to port 9000. Its `npm test` is a failing placeholder, not a test suite.
- For SMTP, set `PORTFOLIO_EMAIL` and `PORTFOLIO_APP_PASSWORD` in `backend/.env`; `PORT` is optional. Never commit credentials. Backend `GET /` is a health check, and `POST /api/contact` requires JSON fields `name`, `email`, `phone`, and `message`.

## Integration and conventions

- The contact page currently submits directly to Formspree via `@formspree/react`, not to the Express API. `backendUrl` in `constant.js` does not connect the form. Preserve this distinction unless explicitly changing the integration.
- Backend CORS allows the configured localhost and production origins in `server.js`; update deliberately when changing frontend deployment origins.
- `/admin` is a public client-side page that polls hardcoded external service endpoints while mounted; it is not an authenticated backend admin interface.
- The frontend uses JavaScript/JSX, Tailwind CSS v4 with DaisyUI, Framer Motion, React Router, and icon libraries. Follow the existing visual and component patterns. Font Awesome is loaded in `frontend/index.html`.
- Start with the relevant route, component, data file, or API handler; search narrowly before reading larger files. Avoid scanning generated dependencies, build output, lockfiles, or assets unless needed.
- Run the most relevant available checks for the change and report failures. No automated test suite is configured. Update this guide when architecture, commands, integrations, or key file locations change; keep it concise and avoid duplicating source data.