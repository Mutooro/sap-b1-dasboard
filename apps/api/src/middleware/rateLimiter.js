const rateLimit = require('express-rate-limit');

/**
 * General API rate limiter
 */
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
});

/**
 * Stricter limiter for B1 operations (expensive)
 */
const b1Limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 30, // 30 B1 requests per minute
  message: 'B1 request limit exceeded, please try again later',
});

module.exports = { apiLimiter, b1Limiter };
