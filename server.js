// Load environment variables from .env file into process.env
require('dotenv').config();

const path = require('path');
const express = require('express');

const requestLogger = require('./middleware/logger');
const tourRoutes = require('./routes/tourRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine setup (EJS)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files from /public (CSS, images, client JS)
app.use(express.static(path.join(__dirname, 'public')));

// Custom request-logging middleware
app.use(requestLogger);

// Mount modular routes
app.use('/', tourRoutes);

// Catch-all 404 handler for unmatched routes
app.use((req, res) => {
  res.status(404).render('404', {
    title: 'Page Not Found',
    message: `The page "${req.originalUrl}" does not exist.`
  });
});

// Start the Express server
app.listen(PORT, () => {
  console.log(`true-tour server running at http://localhost:${PORT}`);
});
