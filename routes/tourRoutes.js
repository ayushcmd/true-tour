const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

const Tour = require('../models/Tour');
const fallbackTours = require('../data/tours').map((tour) => ({
  ...tour,
  _id: String(tour.id)
}));

const CATEGORIES = ['Beaches', 'Mountains', 'Heritage', 'Nature', 'Spiritual'];

// Helper to escape user input before building a RegExp
function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function filterFallbackTours({ locationQuery, maxPriceQuery, categoryQuery }) {
  let result = fallbackTours;

  if (locationQuery) {
    const keyword = locationQuery.toLowerCase();
    result = result.filter(
      (t) =>
        t.location.toLowerCase().includes(keyword) ||
        (t.state || '').toLowerCase().includes(keyword) ||
        t.title.toLowerCase().includes(keyword)
    );
  }

  if (maxPriceQuery) {
    const maxPrice = Number(maxPriceQuery);
    if (!Number.isNaN(maxPrice) && maxPrice >= 0) {
      result = result.filter((t) => t.price <= maxPrice);
    }
  }

  if (categoryQuery && CATEGORIES.includes(categoryQuery)) {
    result = result.filter((t) => t.category === categoryQuery);
  }

  return result;
}

/**
 * GET /
 * Home / Tour Listing page.
 * Uses MongoDB when connected, or gracefully falls back to data/tours.js for preview.
 */
router.get('/', async (req, res, next) => {
  try {
    const locationQuery = (req.query.location || '').trim();
    const maxPriceQuery = (req.query.maxPrice || '').trim();
    const categoryQuery = (req.query.category || '').trim();

    let filteredTours;
    let totalCount;

    if (req.dbConnected !== false) {
      const filter = {};

      if (locationQuery) {
        const regex = new RegExp(escapeRegex(locationQuery), 'i');
        filter.$or = [{ location: regex }, { state: regex }, { title: regex }];
      }

      if (maxPriceQuery) {
        const maxPrice = Number(maxPriceQuery);
        if (!Number.isNaN(maxPrice) && maxPrice >= 0) {
          filter.price = { $lte: maxPrice };
        }
      }

      if (categoryQuery && CATEGORIES.includes(categoryQuery)) {
        filter.category = categoryQuery;
      }

      [filteredTours, totalCount] = await Promise.all([
        Tour.find(filter).sort({ createdAt: 1 }),
        Tour.countDocuments()
      ]);
    } else {
      filteredTours = filterFallbackTours({ locationQuery, maxPriceQuery, categoryQuery });
      totalCount = fallbackTours.length;
    }

    res.render('index', {
      title: 'Explore Incredible India',
      metaDescription:
        'Discover curated tour packages across every region of India — beaches, mountains, heritage, nature, and spiritual journeys with true-tour.',
      tours: filteredTours,
      totalCount,
      categories: CATEGORIES,
      filters: {
        location: locationQuery,
        maxPrice: maxPriceQuery,
        category: categoryQuery
      }
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /tours/:id
 * Tour Detail page. Supports MongoDB ObjectId when connected, or local tour ID in fallback mode.
 */
router.get('/tours/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    let tour = null;

    if (req.dbConnected !== false) {
      if (mongoose.isValidObjectId(id)) {
        tour = await Tour.findById(id);
      }
    } else {
      tour = fallbackTours.find((item) => item._id === id) || null;
    }

    if (!tour) {
      return res.status(404).render('404', {
        statusCode: 404,
        title: 'Tour Not Found',
        message: `We could not find a tour package with ID "${id}".`
      });
    }

    res.render('tour-detail', {
      title: tour.title,
      metaDescription: `${tour.duration} in ${tour.location} starting at INR ${tour.price.toLocaleString('en-IN')}. ${tour.description.slice(0, 120)}`,
      metaImage: tour.image,
      tour,
      errors: [],
      formData: {}
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
