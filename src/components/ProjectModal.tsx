import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141413]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#fafaf8] border border-[#e6e4dd] shadow-2xl p-6 sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-6 mb-6">
          <div>
            <p className="text-xs font-medium text-[#57534e] mb-2">
              {project.index} · {project.categoryLabel} · {project.year}
            </p>
            <h2
              id="project-modal-title"
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]"
            >
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-[#57534e] mt-1">{project.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="shrink-0 w-10 h-10 rounded-lg border border-[#e6e4dd] bg-white text-[#141413] hover:bg-[#f3f2ee] transition-colors flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b45309]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mb-8">
          <ProjectVisual projectId={project.id} />
        </div>

        <div className="space-y-8">
          <div>
            <h3 className="text-sm font-semibold text-[#141413] mb-2">Overview</h3>
            <p className="text-[15px] leading-relaxed text-[#44403c] max-w-[65ch]">
              {project.summary}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#141413] mb-3">Key Implementation Highlights</h3>
            <ul className="space-y-2.5 border-t border-[#e6e4dd] pt-3">
              {project.details.map((item, idx) => (
                <li
                  key={idx}
                  className="text-[15px] leading-relaxed text-[#44403c] pb-2.5 border-b border-[#eceae4] last:border-b-0 flex gap-3"
                >
                  <span className="font-mono text-xs text-[#b45309] tabular-nums pt-1 shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.comparison && (
            <div>
              <h3 className="text-sm font-semibold text-[#141413] mb-3">
                {project.comparison.title}
              </h3>
              <div className="overflow-x-auto rounded-xl border border-[#e6e4dd] bg-white">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#e6e4dd] bg-[#f3f2ee]/70">
                      {project.comparison.headers.map((header) => (
                        <th
                          key={header}
                          className="py-3 px-4 font-semibold text-[#141413] whitespace-nowrap"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {project.comparison.rows.map((row) => (
                      <tr
                        key={row.criterion}
                        className="border-b border-[#eceae4] last:border-b-0"
                      >
                        <td className="py-3 px-4 font-medium text-[#141413]">{row.criterion}</td>
                        <td className="py-3 px-4 text-[#57534e]">{row.optionA}</td>
                        <td className="py-3 px-4 text-[#44403c]">{row.optionB}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-[#e6e4dd] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-[#57534e]">
              <span className="font-medium text-[#141413]">Technologies:</span> {project.technologies}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg bg-[#141413] text-[#fafaf8] text-sm font-medium hover:bg-[#292524] transition-colors whitespace-nowrap shrink-0"
            >
              Back to Projects
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
