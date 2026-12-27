const mongoose = require('mongoose');

const DEFAULT_TOUR_IMAGE =
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80';

const tourSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Tour title is required'],
      trim: true,
      minlength: [3, 'Tour title must be at least 3 characters']
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true
    },
    state: {
      type: String,
      trim: true,
      default: 'India'
    },
    category: {
      type: String,
      enum: ['Beaches', 'Mountains', 'Heritage', 'Nature', 'Spiritual'],
      default: 'Nature'
    },
    duration: {
      type: String,
      required: [true, 'Duration is required'],
      trim: true
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [1, 'Price must be a positive number']
    },
    seats: {
      type: Number,
      required: [true, 'Available seats count is required'],
      min: [0, 'Seats cannot be negative'],
      validate: {
        validator: Number.isInteger,
        message: 'Seats must be a whole number'
      }
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      minlength: [10, 'Description must be at least 10 characters']
    },
    image: {
      type: String,
      trim: true,
      default: DEFAULT_TOUR_IMAGE
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Tour', tourSchema);
