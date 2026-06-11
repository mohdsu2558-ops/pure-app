# Deploying Pure — Railway (backend) + Vercel (frontend)

This guide walks through publishing the site so it's live on the internet.
You'll end up with two URLs:

- **Backend API** on Railway, e.g. `https://pure-api-production.up.railway.app`
- **Frontend** on Vercel, e.g. `https://pure-beyond-the-bean.vercel.app`

You can connect a custom domain to either (or both) later.

---

## 0. Push the code to GitHub

Both Railway and Vercel deploy from a Git repository.

1. Create a new **GitHub repository** (e.g. `pure-app`).
2. From the project root:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/pure-app.git
   git push -u origin main
   ```

The repo should contain both `server/` and `client/` folders at the root.

---

## 1. Deploy the Backend to Railway

### 1.1 Create the project

1. Go to [railway.com](https://railway.com) and sign in with GitHub.
2. Click **New Project** → **Deploy from GitHub repo** → select `pure-app`.
3. Railway will detect it as a monorepo. When configuring the service:
   - **Root Directory**: `server`
   - Railway will auto-detect Node.js (Nixpacks) and run `npm install` then `npm start`.

### 1.2 Add a persistent volume

The database (`pure.db`) and uploaded product images need to survive redeploys.

1. In your service, open the **Settings** tab → **Volumes** (or right-click the
   service on the project canvas → **Add Volume**).
2. Set the **mount path** to `/app/data`.
3. Railway will redeploy the service automatically.

### 1.3 Set environment variables

In the service's **Variables** tab, add:

| Variable      | Value                                                              |
|----------------|---------------------------------------------------------------------|
| `JWT_SECRET`   | A long random string (generate with `openssl rand -hex 32`)        |
| `DATA_DIR`     | `/app/data`                                                          |
| `CORS_ORIGIN`  | Your Vercel URL, e.g. `https://pure-beyond-the-bean.vercel.app`     |
| `PORT`         | `4000` (Railway sets this automatically too — fine to omit)         |

> You can leave `CORS_ORIGIN` unset for the very first deploy, get your
> Vercel URL in step 2, then come back and add it.

### 1.4 Generate a public domain

1. Go to **Settings** → **Networking** → **Generate Domain**.
2. Railway gives you a URL like `https://pure-api-production.up.railway.app`.
3. Test it: visit `https://YOUR-RAILWAY-URL/api/health` — you should see `{"status":"ok"}`.

### 1.5 Verify the database seeded correctly

Check the **Deploy Logs** — on first boot you should see:
```
Seeded admin user: admin@pure.om / admin123
Seeded products
Pure API server running on http://localhost:4000
```

⚠️ **Immediately change the admin password** — see "Post-deploy security" below.

---

## 2. Deploy the Frontend to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **Add New** → **Project** → select `pure-app`.
3. Configure:
   - **Root Directory**: `client`
   - **Framework Preset**: Vite (auto-detected)
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `dist` (default)
4. Add an **Environment Variable**:
   - `VITE_API_URL` = `https://YOUR-RAILWAY-URL/api` (from step 1.4, with `/api` appended)
5. Click **Deploy**.

Vercel gives you a URL like `https://pure-beyond-the-bean.vercel.app`.

### 2.1 Connect the two

Go back to Railway → your service → **Variables** → set/update:
```
CORS_ORIGIN=https://pure-beyond-the-bean.vercel.app
```
Railway will redeploy automatically. This allows the frontend to call the API.

---

## 3. Test the live site

1. Visit your Vercel URL.
2. Browse the shop, add items to cart, place a test order.
3. Log in as admin (`admin@pure.om` / the password you set) at `/login`,
   then visit `/admin` to manage products and orders.
4. Try uploading a product photo in the admin panel — it should persist
   even after Railway redeploys (thanks to the volume).

---

## Post-deploy security checklist

- [ ] **Change the admin password.** Easiest way for now: log in as
  `admin@pure.om` / `admin123`, then ask me to add a "change password" page —
  or temporarily add a one-off admin endpoint to update it, then remove it.
- [ ] **Set a strong `JWT_SECRET`** (done in step 1.3 — don't reuse the dev default).
- [ ] **Confirm `CORS_ORIGIN`** is set to your real frontend URL (not left open).
- [ ] Consider adding a custom domain (Vercel: Project → Domains; Railway:
  Service → Settings → Networking → Custom Domain).

---

## Updating the live site later

Any push to `main` on GitHub will automatically redeploy both Railway and
Vercel. For local testing before pushing, run both `server` and `client`
locally as described in the main `README.md`.

---

## Notes & limitations

- **SQLite on Railway**: works well for a small shop, but only one instance
  of the backend can run at a time (no horizontal scaling) since SQLite is a
  single file on the volume. This is fine for the foreseeable future — if the
  shop grows significantly, migrating to PostgreSQL (Railway offers one-click
  Postgres) is a future option.
- **Uploaded images**: stored on the Railway volume. If you ever move the
  backend to a different host, you'll need to migrate the `uploads/` folder
  and `pure.db` file too.
- **`node:sqlite`** is an experimental Node API — it works but emits a
  warning in logs. This is expected and not an error.
