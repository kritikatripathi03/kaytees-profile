import mongoose from 'mongoose';

const skillGroupSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    order: { type: Number, required: true },
    category: { type: String, required: true },
    items: { type: [String], required: true },
  },
  { versionKey: false },
);

export const SkillGroupModel = mongoose.model('SkillGroup', skillGroupSchema);
