const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

const Tour = require('../models/Tour');
const Booking = require('../models/Booking');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// All /admin routes require an authenticated admin user
router.use(authMiddleware, adminMiddleware);

const NOTICE_MESSAGES = {
  'tour-created': { type: 'success', text: 'Tour package created successfully.' },
  'tour-updated': { type: 'success', text: 'Tour package updated successfully.' },
  'tour-deleted': { type: 'info', text: 'Tour package deleted.' },
  'status-updated': { type: 'success', text: 'Booking status updated.' },
  'not-found': { type: 'error', text: 'The requested record could not be found.' },
  'insufficient-seats': {
    type: 'error',
    text: 'Cannot re-confirm booking because not enough seats are available.'
  }
};

function extractTourPayload(body) {
  const payload = {
    title: (body.title || '').trim(),
    location: (body.location || '').trim(),
    duration: (body.duration || '').trim(),
    price: Number(body.price),
    seats: Number(body.seats),
    description: (body.description || '').trim()
  };

  if (body.image && String(body.image).trim()) {
    payload.image = String(body.image).trim();
  }

  return payload;
}

/**
 * GET /admin
 * Renders the Admin Dashboard with KPIs, tour management, and all customer bookings.
 */
router.get('/', async (req, res, next) => {
  try {
    const [tours, bookings] = await Promise.all([
      Tour.find().sort({ createdAt: -1 }),
      Booking.find().populate('tour').populate('user', 'name email').sort({ createdAt: -1 })
    ]);

    const confirmedBookings = bookings.filter((b) => b.status === 'Confirmed');
    const revenue = confirmedBookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0);

    res.render('admin', {
      title: 'Admin Dashboard',
      tours,
      bookings,
      stats: {
        totalTours: tours.length,
        totalBookings: bookings.length,
        confirmedBookings: confirmedBookings.length,
        revenue
      },
      notice: NOTICE_MESSAGES[req.query.msg] || null
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /admin/tours/new
 * Renders the form to create a new tour package.
 */
router.get('/tours/new', (req, res) => {
  res.render('admin-tour-form', {
    title: 'Add Tour Package',
    isEdit: false,
    actionUrl: '/admin/tours',
    tour: {},
    errors: []
  });
});

/**
 * POST /admin/tours
 * Creates a new tour package in MongoDB.
 */
router.post('/tours', async (req, res, next) => {
  const payload = extractTourPayload(req.body);
  try {
    await Tour.create(payload);
    res.redirect('/admin?msg=tour-created');
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map((err) => err.message);
      return res.status(400).render('admin-tour-form', {
        title: 'Add Tour Package',
        isEdit: false,
        actionUrl: '/admin/tours',
        tour: payload,
        errors
      });
    }
    next(error);
  }
});

/**
 * GET /admin/tours/:id/edit
 * Renders the pre-filled form to edit an existing tour package.
 */
router.get('/tours/:id/edit', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.redirect('/admin?msg=not-found');
    }

    const tour = await Tour.findById(id);
    if (!tour) {
      return res.redirect('/admin?msg=not-found');
    }

    res.render('admin-tour-form', {
      title: `Edit ${tour.title}`,
      isEdit: true,
      actionUrl: `/admin/tours/${tour._id}`,
      tour,
      errors: []
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /admin/tours/:id
 * Updates an existing tour package in MongoDB.
 */
router.post('/tours/:id', async (req, res, next) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.redirect('/admin?msg=not-found');
  }

  const payload = extractTourPayload(req.body);
  try {
    const updated = await Tour.findByIdAndUpdate(id, payload, {
      runValidators: true,
      returnDocument: 'after'
    });

    if (!updated) {
      return res.redirect('/admin?msg=not-found');
    }

    res.redirect('/admin?msg=tour-updated');
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map((err) => err.message);
      return res.status(400).render('admin-tour-form', {
        title: 'Edit Tour Package',
        isEdit: true,
        actionUrl: `/admin/tours/${id}`,
        tour: { _id: id, ...payload },
        errors
      });
    }
    next(error);
  }
});

/**
 * POST /admin/tours/:id/delete
 * Deletes a tour package from MongoDB.
 */
router.post('/tours/:id/delete', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.redirect('/admin?msg=not-found');
    }

    const deleted = await Tour.findByIdAndDelete(id);
    if (!deleted) {
      return res.redirect('/admin?msg=not-found');
    }

    res.redirect('/admin?msg=tour-deleted');
  } catch (error) {
    next(error);
  }
});

/**
 * POST /admin/bookings/:id/status
 * Updates a booking status ("Confirmed" <-> "Cancelled") and adjusts tour seats safely.
 */
router.post('/bookings/:id/status', async (req, res, next) => {
  try {
    const { id } = req.params;
    const nextStatus = req.body.status;

    if (!mongoose.isValidObjectId(id) || !['Confirmed', 'Cancelled'].includes(nextStatus)) {
      return res.redirect('/admin?msg=not-found');
    }

    const booking = await Booking.findById(id);
    if (!booking) {
      return res.redirect('/admin?msg=not-found');
    }

    if (booking.status !== nextStatus) {
      if (nextStatus === 'Cancelled') {
        // Restore seats back to the tour
        await Tour.findByIdAndUpdate(booking.tour, {
          $inc: { seats: booking.travelersCount }
        });
      } else {
        // Re-confirming: only proceed if enough seats remain
        const reserved = await Tour.findOneAndUpdate(
          { _id: booking.tour, seats: { $gte: booking.travelersCount } },
          { $inc: { seats: -booking.travelersCount } },
          { returnDocument: 'after' }
        );
        if (!reserved) {
          return res.redirect('/admin?msg=insufficient-seats');
        }
      }

      booking.status = nextStatus;
      await booking.save();
    }

    res.redirect('/admin?msg=status-updated');
  } catch (error) {
    next(error);
  }
});

module.exports = router;
