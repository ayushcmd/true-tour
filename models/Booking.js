const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    tour: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Tour',
      required: [true, 'A tour reference is required']
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },
    travelerName: {
      type: String,
      required: [true, 'Traveler name is required'],
      trim: true,
      minlength: [2, 'Traveler name must be at least 2 characters']
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter a valid email address']
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true
    },
    travelDate: {
      type: Date,
      required: [true, 'Travel date is required']
    },
    travelersCount: {
      type: Number,
      required: [true, 'Number of travelers is required'],
      min: [1, 'Number of travelers must be at least 1'],
      validate: {
        validator: Number.isInteger,
        message: 'Number of travelers must be a whole number'
      }
    },
    totalPrice: {
      type: Number,
      required: [true, 'Total price is required'],
      min: [0, 'Total price cannot be negative']
    },
    status: {
      type: String,
      enum: ['Confirmed', 'Cancelled'],
      default: 'Confirmed'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
