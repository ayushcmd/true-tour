const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

const Tour = require('../models/Tour');
const Booking = require('../models/Booking');
const { validateBookingInput } = require('../data/bookings');

/**
 * GET /bookings
 * Renders the "My Bookings" page showing all bookings from MongoDB (newest first).
 */
router.get('/', async (req, res, next) => {
  try {
    const bookings = await Booking.find().populate('tour').sort({ createdAt: -1 });

    let notice = null;
    if (req.query.success === '1') {
      notice = { type: 'success', text: 'Your booking has been confirmed!' };
    } else if (req.query.cancelled === '1') {
      notice = { type: 'info', text: 'Booking cancelled and seats have been released.' };
    } else if (req.query.error === 'notfound') {
      notice = { type: 'error', text: 'The requested booking could not be found.' };
    }

    res.render('bookings', {
      title: 'My Bookings',
      bookings,
      notice
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /bookings
 * Handles booking form submission from the Tour Detail page.
 */
router.post('/', async (req, res, next) => {
  try {
    const { tourId } = req.body;

    if (!mongoose.isValidObjectId(tourId)) {
      return res.status(404).render('404', {
        title: 'Tour Not Found',
        message: 'The tour you tried to book does not exist.'
      });
    }

    const tour = await Tour.findById(tourId);
    if (!tour) {
      return res.status(404).render('404', {
        title: 'Tour Not Found',
        message: 'The tour you tried to book does not exist.'
      });
    }

    const errors = validateBookingInput(req.body, tour);
    if (errors.length > 0) {
      return res.status(400).render('tour-detail', {
        title: tour.title,
        tour,
        errors,
        formData: req.body
      });
    }

    const travelersCount = Number(req.body.travelersCount);

    // Atomically decrement seats so concurrent requests cannot overbook
    const reservedTour = await Tour.findOneAndUpdate(
      { _id: tour._id, seats: { $gte: travelersCount } },
      { $inc: { seats: -travelersCount } },
      { returnDocument: 'after' }
    );

    if (!reservedTour) {
      return res.status(400).render('tour-detail', {
        title: tour.title,
        tour,
        errors: ['Not enough seats remain for this tour. Please adjust the traveler count.'],
        formData: req.body
      });
    }

    await Booking.create({
      tour: reservedTour._id,
      travelerName: req.body.travelerName.trim(),
      email: req.body.email.trim(),
      phone: req.body.phone.trim(),
      travelDate: new Date(req.body.travelDate.trim()),
      travelersCount,
      totalPrice: reservedTour.price * travelersCount,
      status: 'Confirmed'
    });

    res.redirect('/bookings?success=1');
  } catch (error) {
    next(error);
  }
});

/**
 * POST /bookings/:id/cancel
 * Cancels an existing booking and restores seats back to the tour.
 */
router.post('/:id/cancel', async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.redirect('/bookings?error=notfound');
    }

    const booking = await Booking.findById(id);
    if (!booking) {
      return res.redirect('/bookings?error=notfound');
    }

    if (booking.status === 'Confirmed') {
      booking.status = 'Cancelled';
      await booking.save();
      await Tour.findByIdAndUpdate(booking.tour, {
        $inc: { seats: booking.travelersCount }
      });
    }

    res.redirect('/bookings?cancelled=1');
  } catch (error) {
    next(error);
  }
});

module.exports = router;
