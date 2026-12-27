import { Router } from 'express';
import type { NextFunction, Request, Response } from 'express';
import { isDatabaseConnected } from '../config/db.js';
import { EducationModel } from '../models/Education.js';
import { ExperienceModel } from '../models/Experience.js';
import { ProjectModel } from '../models/Project.js';
import { SkillGroupModel } from '../models/SkillGroup.js';

export const portfolioRouter = Router();

// Guard so API endpoints return a clear 503 if MongoDB is disconnected or asleep.
function requireDatabase(_req: Request, res: Response, next: NextFunction): void {
  if (!isDatabaseConnected()) {
    res.status(503).json({
      error: 'Database unavailable',
      message: 'Content database is currently disconnected. Please try again shortly.',
    });
    return;
  }
  next();
}

portfolioRouter.use(requireDatabase);

portfolioRouter.get('/projects', async (_req, res, next) => {
  try {
    const projects = await ProjectModel.find({}, { _id: 0, order: 0 }).sort({ order: 1 }).lean();
    res.json(projects);
  } catch (error) {
    next(error);
  }
});

portfolioRouter.get('/experience', async (_req, res, next) => {
  try {
    const items = await ExperienceModel.find({}, { _id: 0, order: 0 }).sort({ order: 1 }).lean();
    res.json(items);
  } catch (error) {
    next(error);
  }
});

portfolioRouter.get('/education', async (_req, res, next) => {
  try {
    const record = await EducationModel.findOne({ key: 'primary' }, { _id: 0, key: 0 }).lean();

    if (!record) {
      res.status(404).json({
        error: 'Not found',
        message: 'Education record has not been seeded yet.',
      });
      return;
    }

    res.json(record);
  } catch (error) {
    next(error);
  }
});

portfolioRouter.get('/skills', async (_req, res, next) => {
  try {
    const groups = await SkillGroupModel.find({}, { _id: 0, order: 0 }).sort({ order: 1 }).lean();
    res.json(groups);
  } catch (error) {
    next(error);
  }
});
