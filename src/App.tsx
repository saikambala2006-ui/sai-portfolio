import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { ProjectModal } from './components/ProjectModal';
import { TornPaperHorizontal } from './components/ScrapbookArt';
import { WorksSection } from './components/WorksSection';
import { PORTFOLIO_PROJECTS, type ProjectItem } from './data/projects';

const MARQUEE_ITEMS = [
  'VIDEO EDITING',
  'VIBE CODING',
  'MOTION CUTS',
  'INTERACTIVE WEB',
  "SAI'S PORTFOLIO",
];

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectRelative = useCallback(
    (direction: -1 | 1) => {
      if (!selectedProject) return;
      const idx = PORTFOLIO_PROJECTS.findIndex((p) => p.id === selectedProject.id);
      if (idx === -1) return;
      const nextIdx = (idx + direction + PORTFOLIO_PROJECTS.length) % PORTFOLIO_PROJECTS.length;
      setSelectedProject(PORTFOLIO_PROJECTS[nextIdx]);
    },
    [selectedProject]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF5E8] text-[#1B1033]">
      <main className="flex-1">
        {/* 4:3 Playful Scrapbook Hero */}
        <HeroSection onNavigate={handleNavigate} />

        {/* Playful tape marquee ribbon separating Hero and Works */}
        <div
          aria-hidden="true"
          className="relative bg-[#FBD249] border-y-[3px] border-[#1B1033] py-3 overflow-hidden select-none"
        >
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                className="flex items-center gap-8 pr-8 font-display font-bold text-sm sm:text-base tracking-[0.16em] text-[#1B1033]"
              >
                {MARQUEE_ITEMS.map((item) => (
                  <span key={`${dup}-${item}`} className="inline-flex items-center gap-8 whitespace-nowrap">
                    <span>{item}</span>
                    <span className="text-[#FF6B2B]">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Selected Works Showcase */}
        <WorksSection onSelectProject={setSelectedProject} />

        {/* Rough torn-paper edge transition into About Me */}
        <TornPaperHorizontal topColor="#FAF5E8" bottomColor="#3B2072" />

        {/* About Me Spread */}
        <AboutSection />

        {/* Rough torn-paper edge transition into Contact */}
        <TornPaperHorizontal topColor="#3B2072" bottomColor="#FAF5E8" />

        {/* Contact Spread */}
        <ContactSection />
      </main>

      {/* Clean minimal footer */}
      <footer className="paper-grain-violet text-[#FFF6DF]/85 border-t-[3px] border-[#1B1033] py-8 px-5 sm:px-8 lg:px-12">
        <div className="max-w-[1160px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p className="font-display font-semibold text-[#FFF6DF]">
            &copy; 2026 Sai&rsquo;s Portfolio
          </p>
          <nav aria-label="Footer navigation" className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => handleNavigate('top')}
              className="hover:text-[#FBD249] transition-colors cursor-pointer whitespace-nowrap"
            >
              Top
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('works')}
              className="hover:text-[#FBD249] transition-colors cursor-pointer whitespace-nowrap"
            >
              Works
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('about')}
              className="hover:text-[#FBD249] transition-colors cursor-pointer whitespace-nowrap"
            >
              About Me
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('contact')}
              className="hover:text-[#FBD249] transition-colors cursor-pointer whitespace-nowrap"
            >
              Contact
            </button>
          </nav>
        </div>
      </footer>

      {/* Project Lightbox Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPrev={() => handleSelectRelative(-1)}
        onNext={() => handleSelectRelative(1)}
      />
    </div>
  );
}
