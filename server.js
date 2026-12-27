// Load environment variables from .env file into process.env
require('dotenv').config();

const path = require('path');
const express = require('express');

const requestLogger = require('./middleware/logger');
const tourRoutes = require('./routes/tourRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const apiRoutes = require('./routes/apiRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine setup (EJS)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Body parsers for HTML forms (urlencoded) and JSON API requests
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static files from /public (CSS, images, client JS)
app.use(express.static(path.join(__dirname, 'public')));

// Custom request-logging middleware
app.use(requestLogger);

// Mount modular routes
app.use('/', tourRoutes);
app.use('/bookings', bookingRoutes);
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

// Start the Express server
app.listen(PORT, () => {
  console.log(`true-tour server running at http://localhost:${PORT}`);
});
