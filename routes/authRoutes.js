const express = require('express');
const router = express.Router();

const User = require('../models/User');
const { COOKIE_NAME, signToken, getCookieOptions } = require('../middleware/auth');

function wantsJson(req) {
  return req.is('application/json') || (req.headers.accept || '').includes('application/json');
}

// Allow only relative same-origin redirect paths (prevents open redirects)
function getSafeRedirect(nextUrl) {
  if (typeof nextUrl === 'string' && nextUrl.startsWith('/') && !nextUrl.startsWith('//')) {
    return nextUrl;
  }
  return '/';
}

/**
 * GET /auth/register
 * Renders the registration form.
 */
router.get('/register', (req, res) => {
  if (req.user) return res.redirect('/');
  res.render('register', {
    title: 'Create Account',
    errors: [],
    formData: {}
  });
});

/**
 * POST /auth/register
 * Registers a new standard user account and issues an HTTP-only JWT cookie.
 */
router.post('/register', async (req, res, next) => {
  try {
    const name = (req.body.name || '').trim();
    const email = (req.body.email || '').trim().toLowerCase();
    const password = req.body.password || '';
    const errors = [];

    if (name.length < 2) errors.push('Name must be at least 2 characters.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Please enter a valid email address.');
    if (password.length < 6) errors.push('Password must be at least 6 characters.');

    if (errors.length === 0) {
      const existing = await User.findOne({ email });
      if (existing) errors.push('An account with that email already exists.');
    }

    if (errors.length > 0) {
      if (wantsJson(req)) {
        return res.status(400).json({ error: 'Validation failed', details: errors });
      }
      return res.status(400).render('register', {
        title: 'Create Account',
        errors,
        formData: { name, email }
      });
    }

    // Always assign "user" role on public signup
    const user = await User.create({ name, email, password, role: 'user' });
    const token = signToken(user);
    res.cookie(COOKIE_NAME, token, getCookieOptions());

    if (wantsJson(req)) {
      return res.status(201).json({
        message: 'Account created successfully.',
        user: { id: user._id, name: user.name, email: user.email, role: user.role }
      });
    }

    return res.redirect('/');
  } catch (error) {
    next(error);
  }
});

/**
 * GET /auth/login
 * Renders the login form.
 */
router.get('/login', (req, res) => {
  if (req.user) return res.redirect('/');
  res.render('login', {
    title: 'Log In',
    errors: [],
    formData: {},
    nextUrl: getSafeRedirect(req.query.next)
  });
});

/**
 * POST /auth/login
 * Authenticates a user by email and password and issues an HTTP-only JWT cookie.
 */
router.post('/login', async (req, res, next) => {
  try {
    const email = (req.body.email || '').trim().toLowerCase();
    const password = req.body.password || '';
    const nextUrl = getSafeRedirect(req.body.next);

    const user = email ? await User.findOne({ email }) : null;
    const isMatch = user ? await user.comparePassword(password) : false;

    if (!user || !isMatch) {
      const errorMsg = 'Invalid email or password.';
      if (wantsJson(req)) {
        return res.status(401).json({ error: errorMsg });
      }
      return res.status(401).render('login', {
        title: 'Log In',
        errors: [errorMsg],
        formData: { email },
        nextUrl
      });
    }

    const token = signToken(user);
    res.cookie(COOKIE_NAME, token, getCookieOptions());

    if (wantsJson(req)) {
      return res.status(200).json({
        message: 'Logged in successfully.',
        user: { id: user._id, name: user.name, email: user.email, role: user.role }
      });
    }

    return res.redirect(nextUrl);
  } catch (error) {
    next(error);
  }
});

/**
 * POST /auth/logout
 * Clears the JWT authentication cookie.
 */
router.post('/logout', (req, res) => {
  res.clearCookie(COOKIE_NAME);
  if (wantsJson(req)) {
    return res.status(200).json({ message: 'Logged out successfully.' });
  }
  return res.redirect('/');
});

module.exports = router;
