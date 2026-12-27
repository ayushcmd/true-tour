const jwt = require('jsonwebtoken');
const User = require('../models/User');

const COOKIE_NAME = 'token';

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not set. Add it to your .env file (see .env.example).');
  }
  return secret;
}

/**
 * Signs a JWT containing the user's ID and role.
 */
function signToken(user) {
  return jwt.sign(
    { id: user._id.toString(), role: user.role },
    getJwtSecret(),
    { expiresIn: '7d' }
  );
}

/**
 * Cookie options for HTTP-only JWT authentication.
 */
function getCookieOptions() {
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
  };
}

/**
 * Global middleware that attaches the authenticated user (if any)
 * to req.user and res.locals.currentUser for EJS templates.
 */
async function attachUser(req, res, next) {
  res.locals.currentUser = null;
  req.user = null;

  const token = req.cookies && req.cookies[COOKIE_NAME];
  if (!token || req.dbConnected === false) return next();

  try {
    const decoded = jwt.verify(token, getJwtSecret());
    const user = await User.findById(decoded.id).select('-password');
    if (user) {
      req.user = user;
      res.locals.currentUser = user;
    } else {
      res.clearCookie(COOKIE_NAME);
    }
  } catch (err) {
    res.clearCookie(COOKIE_NAME);
  }

  next();
}

/**
 * Protects routes that require a logged-in user.
 * Returns 401 JSON for /api/* routes, or redirects HTML pages to /auth/login.
 */
function authMiddleware(req, res, next) {
  if (req.user) return next();

  if (req.originalUrl.startsWith('/api/')) {
    return res.status(401).json({ error: 'Authentication required. Please log in.' });
  }

  const nextUrl = encodeURIComponent(req.originalUrl || '/');
  return res.redirect(`/auth/login?next=${nextUrl}`);
}

/**
 * Restricts routes to users with the "admin" role.
 */
function adminMiddleware(req, res, next) {
  if (req.user && req.user.role === 'admin') return next();

  if (req.originalUrl.startsWith('/api/')) {
    return res.status(403).json({ error: 'Admin access required.' });
  }

  return res.status(403).render('404', {
    statusCode: 403,
    title: 'Access Denied',
    message: 'You do not have permission to view this page.'
  });
}

module.exports = {
  COOKIE_NAME,
  signToken,
  getCookieOptions,
  attachUser,
  authMiddleware,
  adminMiddleware
};
