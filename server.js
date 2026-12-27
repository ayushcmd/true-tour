// Load environment variables from .env file into process.env
require('dotenv').config();

const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');

const connectDB = require('./config/db');
const requestLogger = require('./middleware/logger');
const { attachUser } = require('./middleware/auth');
const tourRoutes = require('./routes/tourRoutes');
const authRoutes = require('./routes/authRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const adminRoutes = require('./routes/adminRoutes');
const apiRoutes = require('./routes/apiRoutes');

const app = express();
const PORT = process.env.PORT || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Trust reverse proxy headers in production (Vercel / Render / Railway) for secure cookies
if (isProduction || process.env.VERCEL) {
  app.set('trust proxy', 1);
}

// View engine setup (EJS)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Body & cookie parsers
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

// Serve static files from /public (CSS, images, client JS)
app.use(express.static(path.join(__dirname, 'public')));

// Custom request-logging middleware
app.use(requestLogger);

// Health check endpoint for uptime monitoring and hosting platforms
app.get('/health', async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1 && process.env.MONGO_URI) {
      await connectDB();
    }
  } catch (err) {
    // Report degraded status below instead of crashing
  }
  const dbReady = mongoose.connection.readyState === 1;
  res.status(dbReady ? 200 : 503).json({
    status: dbReady ? 'ok' : 'degraded',
    database: dbReady ? 'connected' : 'disconnected',
    uptime: Math.floor(process.uptime())
  });
});

// Always initialize template locals before any middleware that might throw
app.use((req, res, next) => {
  res.locals.currentUser = null;
  next();
});

// Ensure MongoDB is connected when available; keep public pages working via fallback if offline
app.use(async (req, res, next) => {
  try {
    await connectDB();
    req.dbConnected = mongoose.connection.readyState === 1;
  } catch (error) {
    req.dbConnected = false;
    console.warn('Database unavailable, continuing in fallback mode:', error.message);
  }
  next();
});

// Attach logged-in user (if JWT cookie is valid) to req.user & EJS locals
app.use(attachUser);

// Mount modular routes
app.use('/', tourRoutes);
app.use('/auth', authRoutes);
app.use('/bookings', bookingRoutes);
app.use('/admin', adminRoutes);
app.use('/api', apiRoutes);

// Catch-all 404 handler (JSON for /api/*, EJS page otherwise)
app.use((req, res) => {
  if (req.originalUrl.startsWith('/api/')) {
    return res.status(404).json({ error: `API endpoint "${req.originalUrl}" not found.` });
  }
  res.status(404).render('404', {
    title: 'Page Not Found',
    message: `The page "${req.originalUrl}" does not exist.`
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Server Error:', isProduction ? err.message : err);

  if (res.locals.currentUser === undefined) {
    res.locals.currentUser = null;
  }
  const statusCode =
    err.statusCode || (err.name === 'ValidationError' || err.name === 'CastError' ? 400 : 500);
  const message =
    statusCode === 400
      ? 'Invalid request data. Please check your input and try again.'
      : 'An unexpected error occurred. Please try again shortly.';

  if (req.originalUrl.startsWith('/api/')) {
    return res.status(statusCode).json({ error: message });
  }
  res.status(statusCode).render('404', {
    statusCode,
    title: statusCode === 400 ? 'Invalid Request' : 'Something Went Wrong',
    message
  });
});

// Start HTTP server only when executed directly (not when imported by Vercel)
async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`true-tour server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  startServer();
}

module.exports = app;
