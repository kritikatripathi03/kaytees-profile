import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    order: { type: Number, required: true },
    role: { type: String, required: true },
    company: { type: String, required: true },
    period: { type: String, required: true },
    location: { type: String },
    isCurrent: { type: Boolean },
    highlights: { type: [String], required: true },
  },
  { versionKey: false },
);

export const ExperienceModel = mongoose.model('Experience', experienceSchema);
