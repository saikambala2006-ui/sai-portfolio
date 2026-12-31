import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_PROJECTS, type ProjectItem } from '../data/projects';
import { ProjectArtwork } from './ScrapbookArt';

type FilterValue = 'All' | 'Video Editing' | 'Vibe Coding';

const FILTERS: FilterValue[] = ['All', 'Video Editing', 'Vibe Coding'];

interface WorksSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function WorksSection({ onSelectProject }: WorksSectionProps) {
  const [filter, setFilter] = useState<FilterValue>('All');

  const visibleProjects =
    filter === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === filter);

  return (
    <section
      id="works"
      className="relative paper-grain-cream py-20 sm:py-24 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-[1160px] mx-auto">
        {/* Section header + interactive segmented filter control */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="font-display font-semibold text-sm tracking-[0.14em] uppercase text-[#6743B8] mb-2">
              Selected Works
            </p>
            <h2
              className="font-display font-bold text-[clamp(2.2rem,4.5vw,3.4rem)] leading-[1.02] text-[#1B1033]"
              style={{ textWrap: 'balance' }}
            >
              Reels &amp; web builds fresh off the timeline
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="inline-flex items-center gap-1 p-1.5 bg-[#ECE4CE] rounded-2xl border-[2.5px] border-[#1B1033] self-start md:self-auto"
          >
            {FILTERS.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item)}
                  className={`font-display font-semibold text-sm px-4 py-2 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#3B2072] text-[#FFF6DF] shadow-sm'
                      : 'text-[#1B1033]/80 hover:text-[#1B1033] hover:bg-[#FFFDF8]/60'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrapbook Bento showcase grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
          {visibleProjects.map((project, index) => {
            const isFeatured = filter === 'All' && index === 0;
            const tiltClass =
              index % 3 === 0
                ? 'hover:-rotate-[1deg]'
                : index % 3 === 1
                  ? 'hover:rotate-[1deg]'
                  : 'hover:-rotate-[0.6deg]';

            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Open ${project.title} project details`}
                className={`group relative flex flex-col bg-[#FFFDF8] rounded-[20px] border-[2.5px] border-[#1B1033] shadow-[0_8px_0_rgba(27,16,51,0.12),0_18px_30px_-14px_rgba(27,16,51,0.28)] overflow-hidden transition-transform duration-200 hover:-translate-y-1.5 ${tiltClass} cursor-pointer focus-visible:ring-4 focus-visible:ring-[#FF6B2B]/50 ${
                  isFeatured ? 'lg:col-span-2' : ''
                }`}
              >
                {/* Decorative translucent tape strip */}
                <div
                  aria-hidden="true"
                  className="washi-tape absolute -top-2.5 left-1/2 -translate-x-1/2 w-20 h-5 rotate-[-2deg] z-20 pointer-events-none"
                />

                {/* Artwork plate */}
                <div
                  className={`relative border-b-[2.5px] border-[#1B1033] overflow-hidden ${
                    isFeatured ? 'h-56 sm:h-72' : 'h-48 sm:h-52'
                  }`}
                >
                  <ProjectArtwork variant={project.artworkVariant} />
                </div>

                {/* Card content (clean unboxed metadata — zero static pills) */}
                <div className="flex flex-col flex-1 p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#4E2D94] mb-2 tabular-nums">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.meta}</span>
                  </div>

                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-[#1B1033] leading-snug">
                      {project.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full border-2 border-[#1B1033] bg-[#FBD249] text-[#1B1033] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#FF6B2B] group-hover:text-[#FFF6DF]"
                    >
                      <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                    </span>
                  </div>

                  <p className="text-[15px] leading-relaxed text-[#1B1033]/75 mb-4 max-w-[60ch]">
                    {project.summary}
                  </p>

                  <div className="mt-auto pt-3 border-t border-[#1B1033]/10 flex items-center justify-between gap-2 text-xs text-[#1B1033]/65 font-medium">
                    <span className="truncate">{project.tools.join(' · ')}</span>
                    <span className="text-[#3B2072] font-semibold shrink-0 whitespace-nowrap group-hover:underline">
                      View details
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
