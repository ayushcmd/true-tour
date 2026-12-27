const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

const Tour = require('../models/Tour');
const Booking = require('../models/Booking');
const fallbackTours = require('../data/tours').map((tour) => ({
  ...tour,
  _id: String(tour.id)
}));
const { validateBookingInput } = require('../data/bookings');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * GET /api/tours
 * Public: returns all tour packages from MongoDB (supports ?location= and ?maxPrice=).
 */
router.get('/tours', async (req, res, next) => {
  try {
    const locationQuery = (req.query.location || '').trim();
    const maxPriceQuery = (req.query.maxPrice || '').trim();

    if (req.dbConnected === false) {
      let result = fallbackTours;
      if (locationQuery) {
        const kw = locationQuery.toLowerCase();
        result = result.filter(
          (t) =>
            t.location.toLowerCase().includes(kw) ||
            (t.state || '').toLowerCase().includes(kw) ||
            t.title.toLowerCase().includes(kw)
        );
      }
      if (maxPriceQuery) {
        const maxPrice = Number(maxPriceQuery);
        if (!Number.isNaN(maxPrice) && maxPrice >= 0) {
          result = result.filter((t) => t.price <= maxPrice);
        }
      }
      return res.status(200).json({ count: result.length, data: result });
    }

    const filter = {};

    if (locationQuery) {
      const regex = new RegExp(escapeRegex(locationQuery), 'i');
      filter.$or = [{ location: regex }, { title: regex }];
    }

    if (maxPriceQuery) {
      const maxPrice = Number(maxPriceQuery);
      if (!Number.isNaN(maxPrice) && maxPrice >= 0) {
        filter.price = { $lte: maxPrice };
      }
    }

    const tours = await Tour.find(filter).sort({ createdAt: 1 });
    res.status(200).json({ count: tours.length, data: tours });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/tours/:id
 * Public: returns a single tour package by MongoDB ObjectId.
 */
router.get('/tours/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    if (req.dbConnected === false) {
      const tour = fallbackTours.find((item) => item._id === id);
      if (!tour) {
        return res.status(404).json({ error: 'Tour not found.' });
      }
      return res.status(200).json({ data: tour });
    }

    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({ error: 'Tour not found.' });
    }

    const tour = await Tour.findById(id);
    if (!tour) {
      return res.status(404).json({ error: 'Tour not found.' });
    }

    res.status(200).json({ data: tour });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/tours
 * Admin only: creates a new tour package in MongoDB.
 */
router.post('/tours', authMiddleware, adminMiddleware, async (req, res, next) => {
  try {
    const { title, location, duration, price, seats, description, image } = req.body;

    const payload = {
      title,
      location,
      duration,
      price: price !== undefined ? Number(price) : undefined,
      seats: seats !== undefined ? Number(seats) : undefined,
      description
    };

    if (image && String(image).trim()) {
      payload.image = String(image).trim();
    }

    const newTour = await Tour.create(payload);
    res.status(201).json({ message: 'Tour created successfully.', data: newTour });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const details = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ error: 'Validation failed', details });
    }
    next(error);
  }
});

/**
 * GET /api/bookings
 * Authenticated: returns the logged-in user's bookings (all bookings for admins).
 */
router.get('/bookings', authMiddleware, async (req, res, next) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { user: req.user._id };
    const bookings = await Booking.find(filter).populate('tour').sort({ createdAt: -1 });
    res.status(200).json({ count: bookings.length, data: bookings });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/bookings
 * Authenticated: creates a new booking linked to req.user and reserves seats atomically.
 */
router.post('/bookings', authMiddleware, async (req, res, next) => {
  try {
    const { tourId } = req.body;

    if (!mongoose.isValidObjectId(tourId)) {
      return res.status(404).json({ error: 'Tour not found.' });
    }

    const tour = await Tour.findById(tourId);
    if (!tour) {
      return res.status(404).json({ error: 'Tour not found.' });
    }

    const errors = validateBookingInput(req.body, tour);
    if (errors.length > 0) {
      return res.status(400).json({ error: 'Validation failed', details: errors });
    }

    const travelersCount = Number(req.body.travelersCount);

    const reservedTour = await Tour.findOneAndUpdate(
      { _id: tour._id, seats: { $gte: travelersCount } },
      { $inc: { seats: -travelersCount } },
      { returnDocument: 'after' }
    );

    if (!reservedTour) {
      return res.status(400).json({
        error: 'Validation failed',
        details: ['Not enough seats available for this tour.']
      });
    }

    const newBooking = await Booking.create({
      tour: reservedTour._id,
      user: req.user._id,
      travelerName: req.body.travelerName.trim(),
      email: req.body.email.trim(),
      phone: req.body.phone.trim(),
      travelDate: new Date(req.body.travelDate.trim()),
      travelersCount,
      totalPrice: reservedTour.price * travelersCount,
      status: 'Confirmed'
    });

    const populated = await newBooking.populate('tour');
    res.status(201).json({ message: 'Booking created successfully.', data: populated });
  } catch (error) {
    next(error);
  }
});

/**
 * DELETE /api/bookings/:id
 * Authenticated: owner or admin can delete a booking and restore seats if Confirmed.
 */
router.delete('/bookings/:id', authMiddleware, async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({ error: 'Booking not found.' });
    }

    const booking = await Booking.findById(id);
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found.' });
    }

    const isOwner = booking.user && booking.user.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'You can only delete your own bookings.' });
    }

    await Booking.findByIdAndDelete(id);

    if (booking.status === 'Confirmed') {
      await Tour.findByIdAndUpdate(booking.tour, {
        $inc: { seats: booking.travelersCount }
      });
    }

    res.status(200).json({ message: 'Booking deleted successfully.', data: booking });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
