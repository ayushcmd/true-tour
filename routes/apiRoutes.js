const express = require('express');
const router = express.Router();

const tours = require('../data/tours');
const { bookings, getNextBookingId, validateBookingInput } = require('../data/bookings');

// Helper to compute next tour ID in memory
function getNextTourId() {
  return tours.length > 0 ? Math.max(...tours.map((t) => t.id)) + 1 : 1;
}

/**
 * GET /api/tours
 * Returns all tour packages in JSON (supports optional ?location= and ?maxPrice=).
 */
router.get('/tours', (req, res) => {
  const locationQuery = (req.query.location || '').trim().toLowerCase();
  const maxPriceQuery = (req.query.maxPrice || '').trim();

  let result = tours;

  if (locationQuery) {
    result = result.filter(
      (tour) =>
        tour.location.toLowerCase().includes(locationQuery) ||
        tour.title.toLowerCase().includes(locationQuery)
    );
  }

  if (maxPriceQuery) {
    const maxPrice = Number(maxPriceQuery);
    if (!Number.isNaN(maxPrice) && maxPrice >= 0) {
      result = result.filter((tour) => tour.price <= maxPrice);
    }
  }

  res.status(200).json({ count: result.length, data: result });
});

/**
 * GET /api/tours/:id
 * Returns a single tour package by ID.
 */
router.get('/tours/:id', (req, res) => {
  const tourId = Number(req.params.id);
  const tour = tours.find((item) => item.id === tourId);

  if (!tour) {
    return res.status(404).json({ error: 'Tour not found.' });
  }

  res.status(200).json({ data: tour });
});

/**
 * POST /api/tours
 * Creates a new tour package in memory.
 */
router.post('/tours', (req, res) => {
  const { title, location, duration, price, seats, description, image } = req.body;
  const errors = [];

  if (!title || String(title).trim().length < 3) {
    errors.push('Title is required (at least 3 characters).');
  }
  if (!location || String(location).trim().length < 2) {
    errors.push('Location is required.');
  }
  if (!duration || String(duration).trim().length < 2) {
    errors.push('Duration is required.');
  }
  if (price === undefined || Number.isNaN(Number(price)) || Number(price) <= 0) {
    errors.push('Price must be a positive number.');
  }
  if (seats === undefined || !Number.isInteger(Number(seats)) || Number(seats) < 1) {
    errors.push('Seats must be a positive integer.');
  }
  if (!description || String(description).trim().length < 10) {
    errors.push('Description is required (at least 10 characters).');
  }

  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation failed', details: errors });
  }

  const newTour = {
    id: getNextTourId(),
    title: String(title).trim(),
    location: String(location).trim(),
    duration: String(duration).trim(),
    price: Number(price),
    seats: Number(seats),
    description: String(description).trim(),
    image:
      image && String(image).trim()
        ? String(image).trim()
        : 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80'
  };

  tours.push(newTour);
  res.status(201).json({ message: 'Tour created successfully.', data: newTour });
});

/**
 * GET /api/bookings
 * Returns all bookings in JSON.
 */
router.get('/bookings', (req, res) => {
  res.status(200).json({ count: bookings.length, data: bookings });
});

/**
 * POST /api/bookings
 * Creates a new booking in memory after validation.
 */
router.post('/bookings', (req, res) => {
  const tourId = Number(req.body.tourId);
  const tour = tours.find((item) => item.id === tourId);

  if (!tour) {
    return res.status(404).json({ error: 'Tour not found.' });
  }

  const errors = validateBookingInput(req.body, tour);
  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation failed', details: errors });
  }

  const travelersCount = Number(req.body.travelersCount);
  const newBooking = {
    id: getNextBookingId(),
    tourId: tour.id,
    tourTitle: tour.title,
    tourLocation: tour.location,
    travelerName: req.body.travelerName.trim(),
    email: req.body.email.trim(),
    phone: req.body.phone.trim(),
    travelDate: req.body.travelDate.trim(),
    travelersCount,
    totalPrice: tour.price * travelersCount,
    status: 'Confirmed',
    createdAt: new Date().toISOString()
  };

  tour.seats -= travelersCount;
  bookings.push(newBooking);

  res.status(201).json({ message: 'Booking created successfully.', data: newBooking });
});

/**
 * DELETE /api/bookings/:id
 * Deletes a booking by ID and restores seats if it was Confirmed.
 */
router.delete('/bookings/:id', (req, res) => {
  const bookingId = Number(req.params.id);
  const index = bookings.findIndex((item) => item.id === bookingId);

  if (index === -1) {
    return res.status(404).json({ error: 'Booking not found.' });
  }

  const [removed] = bookings.splice(index, 1);

  if (removed.status === 'Confirmed') {
    const tour = tours.find((item) => item.id === removed.tourId);
    if (tour) {
      tour.seats += removed.travelersCount;
    }
  }

  res.status(200).json({ message: 'Booking deleted successfully.', data: removed });
});

module.exports = router;
