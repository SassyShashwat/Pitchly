# Server setup

## Initial admin account

Set `ADMIN_SETUP_TOKEN` in the server environment to a random secret of at least 32 bytes before starting the server. For example, generate one with `openssl rand -hex 32`; do not commit the value.

Open `/admin/setup`, enter the token and the first admin's account details, then submit. Setup is allowed only once. The endpoint is rate-limited and rejects requests after an admin account exists or the setup has completed. Remove `ADMIN_SETUP_TOKEN` from the server environment after successful setup.

Admins should sign in at `/admin/login`. Founder and investor accounts continue to use `/auth/signin`; public signup does not allow creating admin accounts.
