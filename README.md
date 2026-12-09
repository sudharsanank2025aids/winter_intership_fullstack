# winter_intership_fullstack

## Sign in and workspace

Start the backend with `npm start` from `backend/` and the Vite frontend with
`npm run sudharsanan` from `frontend/`. Open the frontend and register an
account. Registration signs you in and opens your workspace; returning users
can sign in at `/login`. Your session is held in an HTTP-only cookie and
continues after a page refresh. Use **Logout** to end it.

The workspace pages and their APIs require a signed-in account. Tasks are
private to the account that created them. Configure `MONGO_URI` (or `MONGO_URL`)
and `JWT_SECRET` in `backend/.env`. The AI page also requires
`OPENROUTER_API_KEY`.

## Realtime chat

Open `/chat` in two signed-in browser sessions to use public messages or direct
messages. Share your account ID with the recipient. Messages are temporary and
are not stored. When using Docker Compose, open `http://localhost:8080`.
