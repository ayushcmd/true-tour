<div align="center">
  <img src="./public/favicon.svg" width="76" height="76" alt="true-tour Horizon Logo" />

  <h1>true-tour</h1>
  <p><strong>Curated Tour &amp; Travel Booking System Across India</strong></p>
  <p>Built for the <strong>IBM &amp; NASSCOM PBEL Web Development Internship</strong></p>

  <p>
    <a href="https://true-tour-chi.vercel.app">
      <img src="https://img.shields.io/badge/Live_Demo-Vercel-14532D?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo on Vercel" />
    </a>
    <img src="https://img.shields.io/badge/Node.js-Express_5-15803D?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js and Express" />
    <img src="https://img.shields.io/badge/MongoDB-Mongoose-0F3F22?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB and Mongoose" />
    <img src="https://img.shields.io/badge/UI-EJS_%2B_Tailwind-C2410C?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="EJS and Tailwind CSS" />
    <img src="https://img.shields.io/badge/Auth-JWT_%2B_RBAC-9A3412?style=for-the-badge&logo=jsonwebtokens&logoColor=white" alt="JWT and RBAC" />
  </p>

  <p>
    <a href="#features">Features</a> &bull;
    <a href="#architecture">Architecture</a> &bull;
    <a href="#local-setup">Local Setup</a> &bull;
    <a href="#rest-api">REST API</a> &bull;
    <a href="#deployment">Deployment</a> &bull;
    <a href="#author">Author</a>
  </p>
</div>

---

## Overview

**true-tour** is a full-stack tour discovery and booking web application showcasing **20 curated iconic destinations** across North, South, East, West, Central, and Northeast India. It pairs a custom **Earth & Wanderlust** visual identity (forest green `#14532D`, warm cream `#FAF9F6`, terracotta `#C2410C`, Fraunces + Inter typography) with locally hosted, visually verified landmark photography, secure JWT cookie authentication, atomic seat booking, and a role-protected Admin Dashboard.

- **Live Preview:** [https://true-tour-chi.vercel.app](https://true-tour-chi.vercel.app)
- **Repository:** [https://github.com/ayushcmd/true-tour](https://github.com/ayushcmd/true-tour)
- **Purpose:** IBM & NASSCOM PBEL Web Development Internship capstone project

---

## Features

| Area | Capabilities |
| :--- | :--- |
| **Discovery & Search** | Filter 20 curated Indian tours by state/city/title, theme (`Beaches`, `Mountains`, `Heritage`, `Nature`, `Spiritual`), and max budget |
| **Verified Visual Assets** | 21 locally stored, visually verified landmark images in `public/images/` with attribution in [`CREDITS.md`](./public/images/CREDITS.md) |
| **Detail & Booking** | Dedicated tour pages with live total-price calculator, dynamic SEO/Open Graph meta tags, and `onerror` image fallback |
| **Auth & RBAC** | Register, login, and logout with `bcryptjs` password hashing and `HttpOnly` JWT cookies (`user` vs `admin` roles) |
| **Seat Management** | Atomic MongoDB `$inc` updates prevent overbooking; cancelling restores available seats automatically |
| **Admin Dashboard** | Role-protected `/admin` console with KPI stats, Tour CRUD (Create, Edit, Delete), and booking status controls |
| **Resilience** | Graceful read-only fallback serves the 20 local tours if MongoDB is temporarily unreachable, with 30s connection backoff |

---

## Architecture

```text
true-tour/
├── config/db.js              # Cached Mongoose connector with retry backoff
├── data/
│   ├── tours.js              # 20 curated destinations (seed + fallback source)
│   └── bookings.js           # Shared booking input validator
├── middleware/
│   ├── auth.js               # JWT cookie attachUser, auth & admin guards
│   └── logger.js             # Timestamped HTTP request logger
├── models/                   # Mongoose schemas: Tour, Booking, User
├── public/
│   ├── favicon.svg           # Horizon Sun & Wave SVG logo
│   ├── css/styles.css        # Brand palette tokens & editorial typography
│   └── images/               # Verified hero + 20 destination JPEGs + CREDITS.md
├── routes/                   # Modular routers: tour, auth, booking, admin, api
├── views/                    # EJS templates & shared header/footer partials
├── server.js                 # Express entrypoint (local & Vercel serverless)
├── seed.js                   # Populates MongoDB with the 20 tours
└── vercel.json / render.yaml # Deployment configurations
```

---

## Local Setup

```bash
# 1. Clone and install dependencies
git clone https://github.com/ayushcmd/true-tour.git
cd true-tour
npm install

# 2. Configure environment variables
cp .env.example .env
# Set MONGO_URI and JWT_SECRET inside .env

# 3. Seed MongoDB with the 20 tour packages
npm run seed

# 4. Run the application
npm start
```

Open `http://localhost:3000`. To promote a registered account to **Admin**, run in `mongosh`:

```js
db.users.updateOne({ email: "you@example.com" }, { $set: { role: "admin" } })
```

---

## REST API

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Public | Server uptime and MongoDB connection state |
| `GET` | `/api/tours` | Public | List tours (supports `?location=` and `?maxPrice=`) |
| `GET` | `/api/tours/:id` | Public | Fetch single tour details |
| `POST` | `/api/tours` | Admin | Create a new tour package |
| `GET` | `/api/bookings` | Auth | List user's own bookings (all for admin) |
| `POST` | `/api/bookings` | Auth | Create a booking with atomic seat reservation |
| `DELETE` | `/api/bookings/:id` | Owner / Admin | Delete booking and restore seats |
| `POST` | `/auth/register` | Public | Register standard `user` account |
| `POST` | `/auth/login` | Public | Sign in and receive `HttpOnly` JWT cookie |
| `POST` | `/auth/logout` | Public | Clear authentication cookie |

---

## Deployment

- **Vercel:** Configured via [`vercel.json`](./vercel.json) with `"entrypoint": "server.js"`. Set `MONGO_URI`, `JWT_SECRET`, and `NODE_ENV=production` in **Project Settings → Environment Variables**.
- **Render:** Blueprint provided in [`render.yaml`](./render.yaml) with `/health` check and auto-generated `JWT_SECRET`.

---

## Design Decisions (Presentation Notes)

- **Atomic Seat Updates:** Uses `Tour.findOneAndUpdate({ _id, seats: { $gte: count } }, { $inc: { seats: -count } })` so concurrent requests cannot overbook.
- **HttpOnly JWT Cookies:** Stored with `HttpOnly` and `SameSite=Lax` (`secure: true` in production) to defend against XSS token theft.
- **Zero-Build Frontend:** EJS + Tailwind CSS keeps the project lightweight, fast to explain, and free of complex bundler overhead.

---

## Author

<img src="https://img.shields.io/badge/Developer-ayushcmd-14532D?style=flat-square&logo=github&logoColor=white" alt="GitHub ayushcmd" />
<img src="https://img.shields.io/badge/Roll_No-24A12RES897-C2410C?style=flat-square&logo=googlescholar&logoColor=white" alt="Roll Number 24A12RES897" />
<img src="https://img.shields.io/badge/Institute-IIT_Patna-0F3F22?style=flat-square" alt="IIT Patna" />
<img src="https://img.shields.io/badge/Program-IBM_%26_NASSCOM_PBEL-15803D?style=flat-square" alt="IBM and NASSCOM PBEL Internship" />

- **Name / GitHub:** [`ayushcmd`](https://github.com/ayushcmd)
- **Roll Number:** `24a12res897`
- **Academic Email:** [`ayush_24a12res897@iitp.ac.in`](mailto:ayush_24a12res897@iitp.ac.in)
- **Project Track:** IBM & NASSCOM PBEL Web Development Internship
