// Load environment variables from .env file into process.env
require('dotenv').config();

const express = require('express');
const app = express();

// Use PORT from .env, defaulting to 3000 if not set
const PORT = process.env.PORT || 3000;

// Basic health check route for Step 1 verification
app.get('/', (req, res) => {
  res.status(200).json({
    status: 'ok',
    app: 'true-tour',
    message: 'Tour and Travel Booking System server is running.'
  });
});

// Start the Express server
app.listen(PORT, () => {
  console.log(`true-tour server running at http://localhost:${PORT}`);
});
