/**
 * Database Seed Script
 * Populates MongoDB with the initial set of sample tour packages.
 * Usage: npm run seed  (or: node seed.js)
 */
require('dotenv').config();
const mongoose = require('mongoose');

const connectDB = require('./config/db');
const Tour = require('./models/Tour');
const sampleTours = require('./data/tours');

async function seedDatabase() {
  try {
    await connectDB();

    // Strip numeric in-memory IDs so MongoDB assigns proper ObjectIds
    const toursToInsert = sampleTours.map(({ id, ...rest }) => rest);

    await Tour.deleteMany({});
    const inserted = await Tour.insertMany(toursToInsert);

    console.log(`Seeded ${inserted.length} tour packages successfully.`);
  } catch (error) {
    console.error('Seeding failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

seedDatabase();
