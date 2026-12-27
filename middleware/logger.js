/**
 * Custom Request Logger Middleware
 * Logs the timestamp, HTTP method, and requested URL for every incoming request.
 */
function requestLogger(req, res, next) {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next(); // Pass control to the next middleware or route handler
}

module.exports = requestLogger;
