import mongoose from 'mongoose';

const educationItemSchema = new mongoose.Schema(
  {
    degree: { type: String, required: true },
    institution: { type: String, required: true },
    location: { type: String },
    period: { type: String, required: true },
    score: { type: String, required: true },
    highlight: { type: String },
  },
  { _id: false },
);

const publicationItemSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    authors: { type: String },
    venue: { type: String, required: true },
    venueBadge: { type: String, required: true },
    details: { type: String, required: true },
    role: { type: String },
    linkPlaceholder: { type: String, required: true },
  },
  { _id: false },
);

const awardItemSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    badge: { type: String, required: true },
    title: { type: String, required: true },
    organization: { type: String, required: true },
    date: { type: String },
    note: { type: String },
  },
  { _id: false },
);

const educationProfileSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    education: { type: [educationItemSchema], required: true },
    publications: { type: [publicationItemSchema], required: true },
    awards: { type: [awardItemSchema], required: true },
  },
  { versionKey: false },
);

export const EducationModel = mongoose.model('EducationProfile', educationProfileSchema);
