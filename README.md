# true-tour — Tour and Travel Booking System

A full-stack **Tour and Travel Booking System** built with **Node.js, Express, MongoDB (Mongoose), EJS, and Tailwind CSS** as part of the **IBM & NASSCOM PBEL Web Development Internship**.

---

## Features
- **Tour Discovery:** Browse curated tour packages with search and filtering by destination or maximum price.
- **Detailed Package View:** Clean tour detail pages with dynamic SEO / Open Graph metadata, seat availability, and live total-price preview.
- **Secure Authentication & RBAC:** Signup, login, and logout using `bcryptjs` password hashing and HTTP-only JWT cookies (`user` vs `admin` roles).
- **Booking Management:** Authenticated users can reserve seats (with atomic MongoDB updates to prevent overbooking), view their bookings, and cancel to restore seats.
- **Admin Dashboard:** Admin-only panel (`/admin`) with summary KPIs, full Tour CRUD (Create, Edit, Delete), and customer booking status controls (`Confirmed` / `Cancelled`).
- **RESTful JSON API:** Clean `/api/tours` and `/api/bookings` endpoints with validation, proper HTTP status codes, and role protection.
- **Request Logging & Health Check:** Custom request logger middleware and a `/health` endpoint for deployment monitoring.

---

## Tech Stack
- **Backend:** Node.js, Express 5, custom middleware
- **Database:** MongoDB & Mongoose
- **Authentication:** `jsonwebtoken`, `bcryptjs`, `cookie-parser`
- **Frontend:** EJS templates, Tailwind CSS (CDN), Vanilla JavaScript
- **Configuration:** `dotenv`

---

## Project Structure
```text
true-tour/
├── config/
│   └── db.js                 # MongoDB connection helper
├── data/
│   ├── tours.js              # Sample tour data for seeding
│   └── bookings.js           # Shared booking input validator
├── middleware/
│   ├── auth.js               # JWT cookie auth & RBAC middleware
│   └── logger.js             # Custom request-logging middleware
├── models/
│   ├── Tour.js               # Tour Mongoose schema
│   ├── Booking.js            # Booking Mongoose schema (refs Tour & User)
│   └── User.js               # User Mongoose schema (bcrypt hook)
├── public/
│   └── css/styles.css        # Minimal custom styles
├── routes/
│   ├── tourRoutes.js         # Public tour listing & detail pages
│   ├── authRoutes.js         # Register, login, logout routes
│   ├── bookingRoutes.js      # Protected booking form, list, cancel
│   ├── adminRoutes.js        # Admin dashboard & tour CRUD
│   └── apiRoutes.js          # JSON REST API (/api/tours, /api/bookings)
├── views/
│   ├── partials/
│   │   ├── header.ejs        # SEO meta tags + dynamic navbar
│   │   └── footer.ejs
│   ├── index.ejs             # Home / tour listing
│   ├── tour-detail.ejs       # Tour detail + booking form
│   ├── bookings.ejs          # My Bookings page
│   ├── login.ejs             # Login page
│   ├── register.ejs          # Signup page
│   ├── admin.ejs             # Admin dashboard
│   ├── admin-tour-form.ejs   # Create / edit tour form
│   └── 404.ejs               # Friendly 404 / error page
├── render.yaml               # Render deployment blueprint
├── seed.js                   # Database seed script
├── server.js                 # Express entry point
├── .env.example              # Environment variable template
└── TASK_PROGRESS.md          # Development progress log
```

---

## Local Setup

1. **Clone the repository and install dependencies:**
   ```bash
   git clone https://github.com/ayushcmd/true-tour.git
   cd true-tour
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```
   Update `.env` with your MongoDB connection string (`MONGO_URI`) and a strong random `JWT_SECRET`.

3. **Seed sample tour packages:**
   ```bash
   npm run seed
   ```

4. **Start the server:**
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000).

5. **Promote a user to Admin (optional):**
   Register normally at `/auth/register`, then run this in `mongosh` (or MongoDB Compass):
   ```js
   db.users.updateOne({ email: "you@example.com" }, { $set: { role: "admin" } })
   ```

---

## REST API Reference

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/health` | Public | Server & MongoDB health check |
| `GET` | `/api/tours` | Public | List tours (supports `?location=` & `?maxPrice=`) |
| `GET` | `/api/tours/:id` | Public | Get single tour by ID |
| `POST` | `/api/tours` | Admin | Create a new tour package |
| `GET` | `/api/bookings` | Auth | List own bookings (all bookings for admin) |
| `POST` | `/api/bookings` | Auth | Create a booking (reserves seats atomically) |
| `DELETE` | `/api/bookings/:id` | Owner / Admin | Delete a booking and restore seats |
| `POST` | `/auth/register` | Public | Register a new `user` account |
| `POST` | `/auth/login` | Public | Authenticate & receive HTTP-only JWT cookie |
| `POST` | `/auth/logout` | Public | Clear authentication cookie |

---

## Deployment (Render / Railway)

1. Push the repository to GitHub.
2. Create a free MongoDB cluster on **MongoDB Atlas** and copy the connection string.
3. On **Render**, connect this repo (it auto-detects [render.yaml](./render.yaml)):
   - Build command: `npm install`
   - Start command: `npm start`
   - Health check path: `/health`
   - Set `MONGO_URI` to your Atlas URI (`JWT_SECRET` is auto-generated).
4. Run `npm run seed` once against your Atlas URI (or add sample tours from `/admin`).

---

## Screenshots
> Add screenshots of the Home page, Tour Detail & Booking Form, My Bookings, and Admin Dashboard here after deployment.

---

## Presentation & Viva Q&A Guide

**1. Why use MongoDB and Mongoose?**
Tour packages and bookings fit naturally as JSON-like documents. Mongoose adds schemas, validation rules, `ObjectId` references (`Booking.tour`, `Booking.user`), and lifecycle hooks (such as automatic password hashing).

**2. How do you prevent overbooking if two users book the last seat simultaneously?**
Booking routes use an atomic MongoDB update:
`Tour.findOneAndUpdate({ _id, seats: { $gte: travelersCount } }, { $inc: { seats: -travelersCount } })`
MongoDB checks seat availability and decrements the count in a single atomic operation.

**3. How does authentication work, and why HTTP-only cookies?**
On login/signup, the server signs a JWT containing the user's ID and role, and stores it in an `HttpOnly`, `SameSite=Lax` cookie (`secure: true` in production). Because JavaScript cannot read an `HttpOnly` cookie, it mitigates XSS token theft.

**4. How is Role-Based Access Control (RBAC) enforced?**
`attachUser` decodes the JWT on every request. `authMiddleware` requires a logged-in user (redirecting HTML pages or returning `401` JSON), while `adminMiddleware` verifies `req.user.role === 'admin'` (returning `403` otherwise). Public signup always forces `role: 'user'`.

**5. Why separate `routes/`, `models/`, `middleware/`, and `views/`?**
Following a clean MVC-style separation makes each module easy to read, test, debug, and explain without mixing database logic, authentication checks, and HTML templates.
