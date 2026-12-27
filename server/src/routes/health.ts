import { Router } from 'express';
import { isDatabaseConnected } from '../config/db.js';

export const healthRouter = Router();

healthRouter.get('/', (_req, res) => {
  const connected = isDatabaseConnected();
  res.json({
    status: 'ok',
    database: connected ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  });
});
