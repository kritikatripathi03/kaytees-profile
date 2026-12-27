import { Router } from 'express';
import { z } from 'zod';
import { isDatabaseConnected } from '../config/db.js';
import { contactRateLimiter } from '../middleware/rateLimiter.js';
import { ContactMessageModel } from '../models/ContactMessage.js';

export const contactRouter = Router();

// Strips ASCII control characters while optionally preserving newlines for multi-line messages.
function stripControlChars(value: string, allowNewlines: boolean): string {
  let result = '';
  for (const char of value) {
    const code = char.charCodeAt(0);
    const isLineBreak = code === 10 || code === 13;
    const isControl = (code >= 0 && code < 32) || code === 127;
    if (!isControl || (allowNewlines && isLineBreak)) {
      result += char;
    }
  }
  return result;
}

function sanitizeSingleLine(value: string): string {
  return stripControlChars(value, false).replace(/\s+/g, ' ').trim();
}

function sanitizeMessage(value: string): string {
  return stripControlChars(value, true).replace(/\r\n/g, '\n').trim();
}

const contactSchema = z.object({
  name: z
    .string()
    .transform(sanitizeSingleLine)
    .pipe(
      z
        .string()
        .min(2, 'Please enter your name (at least 2 characters).')
        .max(100, 'Name must be 100 characters or fewer.'),
    ),
  email: z
    .string()
    .transform((value) => sanitizeSingleLine(value).toLowerCase())
    .pipe(
      z
        .string()
        .email('Please enter a valid email address.')
        .max(254, 'Email address is too long.'),
    ),
  message: z
    .string()
    .transform(sanitizeMessage)
    .pipe(
      z
        .string()
        .min(10, 'Please write a short message (at least 10 characters).')
        .max(2000, 'Message must be 2000 characters or fewer.'),
    ),
});

contactRouter.post('/', contactRateLimiter, async (req, res, next) => {
  const parsed = contactSchema.safeParse(req.body);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? 'form');
      if (!fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }

    res.status(400).json({
      error: 'Validation failed',
      message: 'Please fix the highlighted fields and try again.',
      fieldErrors,
    });
    return;
  }

  if (!isDatabaseConnected()) {
    res.status(503).json({
      error: 'Database unavailable',
      message:
        'Message storage is temporarily unavailable. Please email kritika.tripathi03@gmail.com directly.',
    });
    return;
  }

  try {
    await ContactMessageModel.create(parsed.data);

    res.status(201).json({
      status: 'ok',
      message: 'Thanks for reaching out! Your message has been received.',
    });
  } catch (error) {
    next(error);
  }
});
