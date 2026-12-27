import rateLimit from 'express-rate-limit';

/*
 * Limits each IP address to 5 contact submissions per 15-minute window.
 * Runs before validation and MongoDB writes to keep spam traffic cheap.
 */
export const contactRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    error: 'Too many requests',
    message: 'You have sent several messages recently. Please wait 15 minutes and try again.',
  },
});
