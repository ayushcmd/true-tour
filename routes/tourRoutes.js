const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

const Tour = require('../models/Tour');

const CATEGORIES = ['Beaches', 'Mountains', 'Heritage', 'Nature', 'Spiritual'];

// Helper to escape user input before building a RegExp
function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * GET /
 * Home / Tour Listing page.
 * Supports optional query parameters:
 *   - location: filter by destination name, state, or tour title
 *   - maxPrice: show tours priced at or below this amount (INR)
 *   - category: filter by theme (Beaches, Mountains, Heritage, Nature, Spiritual)
 */
router.get('/', async (req, res, next) => {
  try {
    const locationQuery = (req.query.location || '').trim();
    const maxPriceQuery = (req.query.maxPrice || '').trim();
    const categoryQuery = (req.query.category || '').trim();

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

    const [filteredTours, totalCount] = await Promise.all([
      Tour.find(filter).sort({ createdAt: 1 }),
      Tour.countDocuments()
    ]);

    res.render('index', {
      title: 'Explore Incredible India',
      metaDescription:
        'Discover curated tour packages across every Indian state — beaches, mountains, heritage, nature, and spiritual journeys with true-tour.',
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
 * Tour Detail page using MongoDB ObjectId URL parameter.
 * Returns HTTP 404 if the ID is invalid or no matching tour exists.
 */
router.get('/tours/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).render('404', {
        title: 'Tour Not Found',
        message: `We could not find a tour package with ID "${id}".`
      });
    }

    const tour = await Tour.findById(id);

    if (!tour) {
      return res.status(404).render('404', {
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
