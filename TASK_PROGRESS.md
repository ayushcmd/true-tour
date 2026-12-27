# true-tour — Task Progress Tracker

- **Project:** Tour and Travel Booking System (`true-tour`)
- **Internship:** IBM & NASSCOM PBEL Web Development Internship
- **Repo:** [https://github.com/ayushcmd/true-tour](https://github.com/ayushcmd/true-tour)
- **Current Stage:** Step 1 — Initial Setup
- **Active Branch:** `main`
- **Last Updated:** 2026-12-27

---

## Roadmap Checklist

### Step 1: Git Setup & Initial Scaffold (`main`)
- [x] Initialize Git & configure local user/email/origin
- [x] Create `package.json`, `.gitignore`, `.env.example`, `README.md`, `TASK_PROGRESS.md`
- [x] Create minimal Express `server.js` and verify server runs
- [x] Push `initial commit` to `main`

### Step 2: Core Tour Pages, Tailwind UI, Middleware & URL Params
- [ ] Add custom request-logging middleware
- [ ] Create sample tour data & modular routes/views structure
- [ ] Build Home/Tours listing page (`GET /`) with Tailwind CSS
- [ ] Build Tour Detail page (`GET /tours/:id`) + 404 handling
- [ ] Open & merge PR to `main`

### Step 3: Booking Flow & REST API (In-Memory)
- [ ] Build booking form & validation (`POST /bookings`)
- [ ] Build Bookings list & cancel flow (`GET /bookings`)
- [ ] Build JSON REST API endpoints (`/api/tours`, `/api/bookings`)
- [ ] Open & merge PR to `main`

### Step 4: MongoDB & Mongoose Integration
- [ ] Configure MongoDB connection (`config/db.js`)
- [ ] Create `Tour` and `Booking` Mongoose schemas
- [ ] Add `seed.js` script for sample tours
- [ ] Migrate routes & API to full MongoDB CRUD
- [ ] Open & merge PR to `main`

### Step 5: JWT Authentication & Role-Based Access
- [ ] Create `User` model with password hashing (`bcryptjs`)
- [ ] Implement Register, Login, Logout with JWT cookies
- [ ] Add `authMiddleware` & `adminMiddleware`
- [ ] Link bookings to authenticated users
- [ ] Open & merge PR to `main`

### Step 6: Admin Dashboard & Full Tour CRUD
- [ ] Build Admin Dashboard (`GET /admin`)
- [ ] Add Create / Edit / Delete Tour Package flows
- [ ] Add Admin view & status toggle for all bookings
- [ ] Open & merge PR to `main`

### Step 7: SEO, Deployment Prep & Final Docs
- [ ] Add dynamic meta tags & semantic HTML for SEO
- [ ] Add global error handler & deployment config
- [ ] Finalize `README.md` with setup, API docs, and viva/presentation notes
- [ ] Open & merge PR to `main`

---

## Progress Log
| Date | Step | Branch / PR | Summary of Changes | Verified |
|---|---|---|---|---|
| 2026-12-27 | Step 1 | `main` (`initial commit`) | Initialized Git repo, installed `express`, `ejs`, `dotenv`, created scaffold files (`server.js`, `.gitignore`, `.env.example`, `README.md`, `TASK_PROGRESS.md`). Verified `GET /` returns HTTP 200. | Yes |
