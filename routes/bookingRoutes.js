const express = require('express');
const router = express.Router();

const tours = require('../data/tours');
const { bookings, getNextBookingId, validateBookingInput } = require('../data/bookings');

/**
 * GET /bookings
 * Renders the "My Bookings" page showing all bookings (newest first).
 */
router.get('/', (req, res) => {
  const sortedBookings = [...bookings].sort((a, b) => b.id - a.id);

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
    bookings: sortedBookings,
    notice
  });
});

/**
 * POST /bookings
 * Handles booking form submission from the Tour Detail page.
 */
router.post('/', (req, res) => {
  const tourId = Number(req.body.tourId);
  const tour = tours.find((item) => item.id === tourId);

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

  // Reserve seats on the in-memory tour
  tour.seats -= travelersCount;
  bookings.push(newBooking);

  res.redirect('/bookings?success=1');
});

/**
 * POST /bookings/:id/cancel
 * Cancels an existing booking and restores seats back to the tour.
 */
router.post('/:id/cancel', (req, res) => {
  const bookingId = Number(req.params.id);
  const booking = bookings.find((item) => item.id === bookingId);

  if (!booking) {
    return res.redirect('/bookings?error=notfound');
  }

  if (booking.status === 'Confirmed') {
    booking.status = 'Cancelled';
    const tour = tours.find((item) => item.id === booking.tourId);
    if (tour) {
      tour.seats += booking.travelersCount;
    }
  }

  res.redirect('/bookings?cancelled=1');
});

module.exports = router;
