import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    order: { type: Number, required: true },
    title: { type: String, required: true },
    screenLabel: { type: String, required: true },
    description: { type: String, required: true },
    tags: { type: [String], required: true },
    liveUrl: { type: String },
    livePlaceholder: { type: String },
    repoUrl: { type: String },
    repoPlaceholder: { type: String },
    isPlaceholder: { type: Boolean },
  },
  { versionKey: false },
);

export const ProjectModel = mongoose.model('Project', projectSchema);
