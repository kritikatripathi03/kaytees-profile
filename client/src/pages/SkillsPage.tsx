import skillsJson from '../data/skills.json';
import { usePortfolioData } from '../hooks/usePortfolioData.ts';
import type { SkillGroup } from '../types/skill.ts';
import { PixelFrame } from '../components/ui/PixelFrame.tsx';
import { PixelTag } from '../components/ui/PixelTag.tsx';
import { PixelWindow } from '../components/ui/PixelWindow.tsx';
import { SectionHeading } from '../components/ui/SectionHeading.tsx';

const fallbackSkills: SkillGroup[] = skillsJson;

export function SkillsPage() {
  const skillGroups = usePortfolioData<SkillGroup[]>('/api/skills', fallbackSkills);
  const totalSkills = skillGroups.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <div className="space-y-10">
      <SectionHeading
        kicker="inventory_pack"
        title="Skills"
        subtitle="Core languages, frameworks, cloud infrastructure, AI/ML tools, and engineering fundamentals."
        as="h1"
      />

      {/* Quick inventory summary derived directly from the data */}
      <PixelFrame
        tone="alt"
        className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4"
      >
        <p className="font-pixel text-xs text-[var(--accent-highlight)]">&gt; Equipped Loadout</p>
        <div className="flex flex-wrap items-center gap-3">
          <PixelTag label={`${skillGroups.length} Categories`} />
          <PixelTag label={`${totalSkills} Skills`} accent />
        </div>
      </PixelFrame>

      {/* Grouped inventory panels */}
      <div className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((group) => (
          <PixelWindow
            key={group.id}
            title={`${group.category.toLowerCase().replace(/[^a-z0-9]+/g, '_')}.inv`}
            className="h-full"
            bodyClassName="p-5 sm:p-6 space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-pixel text-sm text-[var(--text-primary)]">{group.category}</h2>
              <span className="font-pixel text-[0.6rem] text-[var(--accent-primary)]">
                [{group.items.length}]
              </span>
            </div>

            <ul className="flex flex-wrap gap-2.5" aria-label={`${group.category} skills`}>
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="transition-transform duration-100 hover:-translate-y-0.5"
                >
                  <PixelTag label={skill} />
                </li>
              ))}
            </ul>
          </PixelWindow>
        ))}
      </div>
    </div>
  );
}
