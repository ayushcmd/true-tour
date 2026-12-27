// Load environment variables from .env file into process.env
require('dotenv').config();

const path = require('path');
const express = require('express');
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

// Basic error handler for unexpected server errors
app.use((err, req, res, next) => {
  console.error('Server Error:', err.message);
  if (req.originalUrl.startsWith('/api/')) {
    return res.status(500).json({ error: 'Internal server error.' });
  }
  res.status(500).render('404', {
    title: 'Something Went Wrong',
    message: 'An unexpected error occurred. Please try again shortly.'
  });
});

// Connect to MongoDB, then start the Express server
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

startServer();
