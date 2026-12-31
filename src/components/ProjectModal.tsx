import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { ProjectArtwork } from './ScrapbookArt';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectModal({ project, onClose, onPrev, onNext }: ProjectModalProps) {
  const [playhead, setPlayhead] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setPlayhead(0);
    setIsPlaying(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose, onPrev, onNext]);

  useEffect(() => {
    if (!isPlaying || !project) return;
    const id = window.setInterval(() => {
      setPlayhead((prev) => {
        if (prev >= 100) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 2;
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [isPlaying, project]);

  if (!project) return null;

  const activeCut = project.timelineCuts
    ?.slice()
    .reverse()
    .find((cut) => playhead >= cut.pct);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#140A2B]/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FFFDF8] rounded-[24px] border-[3px] border-[#1B1033] shadow-[0_24px_60px_rgba(12,4,30,0.6)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-[#FBD249] border-b-[2.5px] border-[#1B1033]">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1B1033] tabular-nums">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.meta}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#FFFDF8] border-2 border-[#1B1033] text-[#1B1033] hover:bg-[#FF6B2B] hover:text-[#FFF6DF] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Visual stage */}
        <div className="relative h-56 sm:h-72 border-b-[2.5px] border-[#1B1033] overflow-hidden">
          <ProjectArtwork variant={project.artworkVariant} />
          {project.timelineCuts && (
            <div className="absolute bottom-3 left-3 right-3 bg-[#1B1033]/92 backdrop-blur-sm rounded-xl p-3 border-2 border-[#FFF6DF]/25 flex flex-col gap-2">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#FF6B2B] text-[#FFF6DF] font-display font-semibold text-xs hover:bg-[#FF7F47] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {isPlaying ? 'Pause' : 'Preview Cuts'}
                </button>

                <span className="font-mono-accent text-xs text-[#FBD249] truncate tabular-nums">
                  {activeCut ? `${activeCut.time} · ${activeCut.label}` : '00:00 · Ready'}
                </span>
              </div>

              <input
                type="range"
                min={0}
                max={100}
                value={playhead}
                aria-label="Timeline cut preview scrubber"
                onChange={(e) => setPlayhead(Number(e.target.value))}
                className="w-full accent-[#FBD249] cursor-pointer"
              />

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-[11px] text-[#FFF6DF]/80 tabular-nums">
                {project.timelineCuts.map((cut) => (
                  <button
                    key={cut.label}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setPlayhead(cut.pct);
                    }}
                    className={`text-left px-2 py-1 rounded-md transition-colors truncate cursor-pointer ${
                      activeCut?.label === cut.label
                        ? 'bg-[#FBD249] text-[#1B1033] font-semibold'
                        : 'hover:bg-white/10'
                    }`}
                  >
                    {cut.time} {cut.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h3
              id="modal-project-title"
              className="font-display font-bold text-2xl sm:text-3xl text-[#1B1033] mb-2.5"
            >
              {project.title}
            </h3>
            <p className="text-[15px] sm:text-base leading-relaxed text-[#1B1033]/80">
              {project.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-[#1B1033]/12">
            <div>
              <p className="font-display font-semibold text-xs uppercase tracking-[0.12em] text-[#4E2D94] mb-1">
                Role
              </p>
              <p className="text-[15px] font-medium text-[#1B1033]">{project.role}</p>
            </div>
            <div>
              <p className="font-display font-semibold text-xs uppercase tracking-[0.12em] text-[#4E2D94] mb-1">
                Tools
              </p>
              <p className="text-[15px] font-medium text-[#1B1033]">{project.tools.join(' · ')}</p>
            </div>
          </div>

          <div className="bg-[#EEE7FF] rounded-2xl p-4 sm:p-5 border border-[#1B1033]/15">
            <p className="font-display font-semibold text-xs uppercase tracking-[0.12em] text-[#3B2072] mb-1">
              Outcome
            </p>
            <p className="text-[15px] leading-relaxed text-[#1B1033]">{project.outcome}</p>
            {project.liveNote && (
              <p className="text-xs text-[#3B2072] mt-2 font-medium">{project.liveNote}</p>
            )}
          </div>

          {/* Prev / Next navigation */}
          <div className="flex items-center justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border-2 border-[#1B1033] bg-[#FFF6DF] hover:bg-[#FBD249] text-[#1B1033] font-display font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border-2 border-[#1B1033] bg-[#3B2072] hover:bg-[#4E2D94] text-[#FFF6DF] font-display font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Next Project
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
