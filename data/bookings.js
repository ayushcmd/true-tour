/**
 * In-memory bookings store and shared validation helper for Step 3.
 * Will be migrated to MongoDB with Mongoose in Step 4.
 */
const bookings = [];
let nextBookingId = 1;

function getNextBookingId() {
  return nextBookingId++;
}

/**
 * Validates booking fields for both the HTML form (POST /bookings)
 * and the JSON REST API (POST /api/bookings).
 * Returns an array of readable error strings (empty array = valid).
 */
function validateBookingInput(input, tour) {
  const errors = [];

  if (!tour) {
    errors.push('Selected tour package does not exist.');
    return errors;
  }

  const travelerName = (input.travelerName || '').trim();
  const email = (input.email || '').trim();
  const phone = (input.phone || '').trim();
  const travelDate = (input.travelDate || '').trim();
  const travelersCount = Number(input.travelersCount);

  if (travelerName.length < 2) {
    errors.push('Traveler name must be at least 2 characters.');
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    errors.push('Please enter a valid email address.');
  }

  const phoneDigits = phone.replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.push('Please enter a valid phone number (10-15 digits).');
  }

  if (!travelDate || Number.isNaN(Date.parse(travelDate))) {
    errors.push('Please choose a valid travel date.');
  } else {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const chosen = new Date(travelDate);
    if (chosen < today) {
      errors.push('Travel date cannot be in the past.');
    }
  }

  if (!Number.isInteger(travelersCount) || travelersCount < 1) {
    errors.push('Number of travelers must be at least 1.');
  } else if (travelersCount > tour.seats) {
    errors.push(`Only ${tour.seats} seat(s) available for this tour.`);
  }

  return errors;
}

module.exports = {
  bookings,
  getNextBookingId,
  validateBookingInput
};
