# Server setup

## Vercel deployment

Set the Vercel project root directory to `server`. Configure `MONGO_URI` and
`CLIENT_URL` in the server project's environment variables; `CLIENT_URL` should
include the deployed client origin (for example, `https://pitchly-taupe.vercel.app`).
Set the client's `VITE_API_URL` to the server URL with `/api` (for example,
`https://pitchly-server.vercel.app/api`). The client also appends `/api` when the
configured URL omits it.

Uploads continue to use Multer disk storage. On Vercel they are written to `/tmp`,
which is temporary and not suitable for permanent image storage.

## Initial admin account

Set `ADMIN_SETUP_TOKEN` in the server environment to a random secret of at least 32 bytes before starting the server. For example, generate one with `openssl rand -hex 32`; do not commit the value.

Open `/admin/setup`, enter the token and the first admin's account details, then submit. Setup is allowed only once. The endpoint is rate-limited and rejects requests after an admin account exists or the setup has completed. Remove `ADMIN_SETUP_TOKEN` from the server environment after successful setup.

Admins should sign in at `/admin/login`. Founder and investor accounts continue to use `/auth/signin`; public signup does not allow creating admin accounts.
