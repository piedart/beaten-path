This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Production (VPS + Caddy, e.g. `torv.io`)

Public traffic should use **HTTPS on port 443** through Caddy, not the raw Node port. Flow: **Browser → Caddy (443) → `next start` (3000 on the same machine).**

1. **DNS:** `A` record for `torv.io` → your server’s public IP.
2. **Firewall:** allow **80** and **443** (and SSH). You do not need a public **3000** for the normal setup.
3. **Env** on the server (e.g. `.env.production` in the app dir, or `Environment=` in systemd):  
   `NEXT_PUBLIC_APP_URL=https://torv.io`  
   and your `SPOTIFY_CLIENT_*` keys. Rebuild after changing: `npm run build`.
4. **App (from project directory):**  
   `npm run build` then `npm run start`  
   The `start` script binds **`0.0.0.0:3000`** so Caddy can connect to the same host. If you set `HOST=127.0.0.1` in the environment, it can break external `:3000` (see below) but **Caddy** can still use `reverse_proxy 127.0.0.1:3000` to reach the app.
5. **Caddy** (`/etc/caddy/Caddyfile`):

   ```text
   torv.io {
       reverse_proxy 127.0.0.1:3000
   }
   ```

   Then: `sudo caddy fmt --overwrite /etc/caddy/Caddyfile` and `sudo systemctl reload caddy`.

6. **Verify:**  
   `curl -sI https://torv.io/api/health` → should be `200` with JSON at `https://torv.io/api/health`.

### `https://torv.io` does nothing / 502

- Caddy is not running, not reloaded, or the **Caddyfile** does not use `torv.io` + `reverse_proxy` to 3000.
- No process is listening: `ss -tlnp | grep 3000` (expect `node` / `next`).
- **Remove** a conflicting `HOST=127.0.0.1` in systemd/pm2 if the proxy cannot reach the app; or keep the proxy as `127.0.0.1:3000` and ensure `next` is up.

### `http://torv.io:3000` does not work

- By default we **do not** require opening port **3000** to the world; you use **443** and Caddy.
- If you really want **direct** access on `:3000`, open the firewall for **3000** and use `npm run start` (listens on `0.0.0.0:3000`). Still prefer `https://torv.io` for users and for Spotify redirect URIs.

## Deploy on Vercel

The easiest way to deploy this app without a VPS is the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme). See the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).
