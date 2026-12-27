const express = require('express');
const router = express.Router();
const tours = require('../data/tours');

/**
 * GET /
 * Home / Tour Listing page.
 * Supports optional query parameters:
 *   - location: filter by destination name or tour title
 *   - maxPrice: show tours priced at or below this amount (INR)
 */
router.get('/', (req, res) => {
  const locationQuery = (req.query.location || '').trim();
  const maxPriceQuery = (req.query.maxPrice || '').trim();

  let filteredTours = tours;

  if (locationQuery) {
    const keyword = locationQuery.toLowerCase();
    filteredTours = filteredTours.filter(
      (tour) =>
        tour.location.toLowerCase().includes(keyword) ||
        tour.title.toLowerCase().includes(keyword)
    );
  }

  if (maxPriceQuery) {
    const maxPrice = Number(maxPriceQuery);
    if (!Number.isNaN(maxPrice) && maxPrice >= 0) {
      filteredTours = filteredTours.filter((tour) => tour.price <= maxPrice);
    }
  }

  res.render('index', {
    title: 'Explore Tour Packages',
    tours: filteredTours,
    totalCount: tours.length,
    filters: {
      location: locationQuery,
      maxPrice: maxPriceQuery
    }
  });
});

/**
 * GET /tours/:id
 * Tour Detail page using Express URL parameters.
 * Returns HTTP 404 with a friendly error page if the tour ID is not found.
 */
router.get('/tours/:id', (req, res) => {
  const tourId = Number(req.params.id);
  const tour = tours.find((item) => item.id === tourId);

  if (!tour) {
    return res.status(404).render('404', {
      title: 'Tour Not Found',
      message: `We could not find a tour package with ID "${req.params.id}".`
    });
  }

  res.render('tour-detail', {
    title: tour.title,
    tour,
    errors: [],
    formData: {}
  });
});

module.exports = router;
