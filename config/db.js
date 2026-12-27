const mongoose = require('mongoose');

// Cache connection across serverless invocations (Vercel) and repeated imports
let cached = globalThis.__mongooseCache;
if (!cached) {
  cached = globalThis.__mongooseCache = { conn: null, promise: null, retryAfter: 0, lastError: null };
}

/**
 * Connects the application to MongoDB using MONGO_URI from environment variables.
 * Reuses an existing connection when already connected, and briefly backs off after
 * failures so fallback responses stay instant instead of waiting on timeouts.
 */
async function connectDB() {
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (cached.retryAfter && Date.now() < cached.retryAfter) {
    throw cached.lastError || new Error('MongoDB temporarily unavailable.');
  }

  const uri = process.env.MONGO_URI;
  if (!uri) {
    throw new Error('MONGO_URI is not set. Add it to your environment variables (see .env.example).');
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, { serverSelectionTimeoutMS: 5000 })
      .then((mongooseInstance) => {
        cached.retryAfter = 0;
        cached.lastError = null;
        console.log(`MongoDB connected: ${mongooseInstance.connection.host}`);
        return mongooseInstance;
      })
      .catch((err) => {
        cached.promise = null;
        cached.lastError = err;
        cached.retryAfter = Date.now() + 30 * 1000; // Wait 30s before retrying
        throw err;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

module.exports = connectDB;
