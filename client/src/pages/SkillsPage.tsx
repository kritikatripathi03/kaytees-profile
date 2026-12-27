import skillsJson from '../data/skills.json';
import { SectionBand } from '../components/layout/SectionBand.tsx';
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
    <div>
      {/* Band 1: Sunset glow header + loadout summary */}
      <SectionBand variant="sunset-glow" ariaLabel="Skills summary">
        <SectionHeading
          kicker="inventory_pack"
          title="Skills"
          subtitle="Core languages, frameworks, cloud infrastructure, AI/ML tools, and engineering fundamentals."
          as="h1"
        />

        <PixelFrame
          tone="alt"
          className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4"
        >
          <p className="font-pixel text-xs sm:text-sm text-[var(--accent-highlight)]">
            &gt; Equipped Loadout
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <PixelTag label={`${skillGroups.length} Categories`} />
            <PixelTag label={`${totalSkills} Skills`} accent />
          </div>
        </PixelFrame>
      </SectionBand>

      {/* Band 2: Grass strip 3-column inventory grid with subtle offset cards */}
      <SectionBand variant="grass" ariaLabel="Skill categories">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7 items-start">
          {skillGroups.map((group, index) => (
            <div
              key={group.id}
              className={`${index % 3 === 1 ? 'xl:mt-6' : ''} ${
                group.id === 'fundamentals' ? 'md:col-span-2 xl:col-span-1' : ''
              }`}
            >
              <PixelWindow
                title={`${group.category.toLowerCase().replace(/[^a-z0-9]+/g, '_')}.inv`}
                className="h-full"
                bodyClassName="p-5 sm:p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-pixel text-sm text-[var(--text-primary)]">
                    {group.category}
                  </h2>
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
            </div>
          ))}
        </div>
      </SectionBand>
    </div>
  );
}
