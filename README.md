# Pure — Beyond the Bean

A full-stack e-commerce site for Pure (coffee, matcha, granola), built with:

- **Backend**: Node.js + Express + SQLite (`node:sqlite`), JWT auth, image uploads
- **Frontend**: React (Vite) + React Router

## Project Structure

```
pure-app/
├── server/      # Express API (port 4000)
│   └── uploads/ # Product photos uploaded via admin
└── client/      # React app (port 5173 in dev)
```

## Running locally

### 1. Backend

```bash
cd server
npm install
npm start
```

Runs on `http://localhost:4000`. On first run it creates `db/pure.db` (or
`$DATA_DIR/pure.db` if set), seeds an admin account and 16 starter products.

**Default admin login:**
- Email: `admin@pure.om`
- Password: `admin123`

⚠️ **Change this password before going live** — log in, go to "My Account",
and use the "Change Password" form.

Optional: copy `.env.example` to `.env` to customize `JWT_SECRET`,
`CORS_ORIGIN`, `DATA_DIR`, `PORT`.

### 2. Frontend

```bash
cd client
npm install
npm run dev
```

Runs on `http://localhost:5173`. Talks to the API at `http://localhost:4000/api`
by default — copy `.env.example` to `.env` and set `VITE_API_URL` to override.

## Deploying to production

See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for a step-by-step guide to deploying
the backend to Railway and the frontend to Vercel.

## What's built so far

- **Public site**: Home, Shop (filter by Coffee/Matcha/Granola), About, Contact
- **Customer accounts**: Register, Login, Order history, Change Password
- **Cart**: Persistent basket (localStorage), checkout creates a real order
- **Checkout**: Collects name/phone/location, validates stock server-side,
  decrements stock automatically, marks items out-of-stock at zero
- **Product images**: Admin can upload a photo per product (JPEG/PNG/WEBP/GIF,
  max 5MB); falls back to an emoji icon if no photo is set
- **Admin panel** (`/admin`, requires admin login):
  - Dashboard: stock + order overview
  - Products: add / edit / delete / toggle in-stock / upload photos
  - Orders: view all orders, update status (pending/paid/delivered/cancelled)
    and payment status (unpaid/paid)

## Not yet built (next steps)

- **Online payments** — currently "pay on delivery" only. We'll integrate a
  payment provider (e.g. Thawani, Stripe) into the checkout flow together.
- **Email notifications** for orders

## Security notes before going live

- Set a strong `JWT_SECRET` environment variable on the server
- Change the seeded admin password (via "My Account" → "Change Password")
- Consider rate-limiting the login/register endpoints
- For high-traffic production, consider migrating from SQLite to PostgreSQL
