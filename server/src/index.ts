import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { connectDatabase } from './config/db.js';
import { allowedOrigins, env } from './config/env.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { contactRouter } from './routes/contact.js';
import { healthRouter } from './routes/health.js';
import { portfolioRouter } from './routes/portfolio.js';

const app = express();

// Trust the first proxy (Render/Vercel) so rate limiting uses the real client IP in Stage 10.
app.set('trust proxy', 1);

// Security headers (X-Content-Type-Options, frame protection, etc.)
app.use(helmet());

// Strict CORS allowlist — only explicitly listed frontend origins may read API responses.
app.use(
  cors({
    origin(origin, callback) {
      // Allow non-browser requests with no Origin header (e.g., curl, health checks).
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error('Origin not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
  }),
);

// Cap JSON payload size to prevent oversized request bodies.
app.use(express.json({ limit: '10kb' }));

app.use('/api/health', healthRouter);
app.use('/api/contact', contactRouter);
app.use('/api', portfolioRouter);

app.use(notFoundHandler);
app.use(errorHandler);

async function startServer() {
  await connectDatabase();

  app.listen(env.PORT, () => {
    console.log(
      `API server listening on http://localhost:${env.PORT} (allowed origins: ${allowedOrigins.join(', ')})`,
    );
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
