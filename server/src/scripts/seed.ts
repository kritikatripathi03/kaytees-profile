import { connectDatabase, disconnectDatabase } from '../config/db.js';
import { seedEducation, seedExperience, seedProjects, seedSkills } from '../data/seedData.js';
import { EducationModel } from '../models/Education.js';
import { ExperienceModel } from '../models/Experience.js';
import { ProjectModel } from '../models/Project.js';
import { SkillGroupModel } from '../models/SkillGroup.js';

async function runSeed() {
  const connected = await connectDatabase();
  if (!connected) {
    console.error('Seed aborted: set MONGODB_URI in server/.env first.');
    process.exit(1);
  }

  try {
    // Idempotent seed: clear existing portfolio collections before inserting fresh documents.
    await Promise.all([
      ProjectModel.deleteMany({}),
      ExperienceModel.deleteMany({}),
      EducationModel.deleteMany({}),
      SkillGroupModel.deleteMany({}),
    ]);

    await ProjectModel.insertMany(seedProjects);
    await ExperienceModel.insertMany(seedExperience);
    await EducationModel.create(seedEducation);
    await SkillGroupModel.insertMany(seedSkills);

    console.log(
      `Seed complete: ${seedProjects.length} projects, ${seedExperience.length} experience entries, 1 education profile, ${seedSkills.length} skill groups.`,
    );
  } finally {
    await disconnectDatabase();
  }
}

runSeed().catch((error) => {
  console.error('Seed failed:', error);
  process.exit(1);
});
