# Smart Campus AI

The Next.js frontend for the Smart Campus AI lost-and-found platform.

## Run locally

1. Configure and start the FastAPI backend and PostgreSQL database.
2. Copy `.env.example` to `.env.local` and set `API_BASE_URL` to the backend API root (for example, `http://127.0.0.1:8000/api/v1`).
3. Install frontend dependencies with `npm install`, then start the app with `npm run dev`.

The app proxies authentication and item requests to FastAPI through same-origin Next.js Route Handlers. The JWT is held in an HttpOnly, SameSite=Lax cookie and is not exposed to browser JavaScript. `AUTH_COOKIE_MAX_AGE_SECONDS` should match the backend access-token lifetime; it defaults to the backend's current 30-minute setting.

The frontend uses the existing FastAPI contracts:

- `POST /auth/register`, `POST /auth/login`, and `GET /auth/me`
- `GET /items/`, `POST /items/`, `GET /items/{item_id}`, and `GET /items/{item_id}/matches`

Lost/found reports require authentication because the existing backend item routes require a bearer token. Item search filters the authenticated item list by title, description, category, and location; status filtering uses the backend's `status_filter` query parameter.
