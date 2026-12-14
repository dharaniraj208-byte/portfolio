import React, { useEffect } from 'react';
import { Download, Mail, MapPin, Phone, Printer, X } from 'lucide-react';
import {
  EDUCATION,
  LEADERSHIP_PRINCIPLES,
  PROFILE,
  PROJECTS,
  RESUME_PDF_PATH,
  SOFT_SKILLS,
  SPOKEN_LANGUAGES,
  TECHNICAL_SKILLS,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141413]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-[#fafaf8] border border-[#e6e4dd] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-[#e6e4dd] bg-white shrink-0 print:hidden">
          <div className="min-w-0">
            <h2
              id="resume-modal-title"
              className="text-base sm:text-lg font-semibold text-[#141413] truncate"
            >
              {PROFILE.name} — Resume
            </h2>
            <p className="text-xs text-[#57534e] truncate">
              {PROFILE.degreeShort} · {PROFILE.academicWindow} · {PROFILE.location}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#e6e4dd] bg-white text-[#141413] text-xs font-medium hover:bg-[#f3f2ee] transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <a
              href={RESUME_PDF_PATH}
              download="Dharani_Raj_M_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#141413] text-[#fafaf8] text-xs font-medium hover:bg-[#292524] transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="w-9 h-9 rounded-lg border border-[#e6e4dd] bg-white text-[#141413] hover:bg-[#f3f2ee] transition-colors flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b45309]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Rendered Resume Sheet */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-[#efede8]">
          <div className="mx-auto max-w-[780px] rounded-xl bg-white border border-[#e2e0d8] shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-12">
            {/* Sidebar Column */}
            <aside className="md:col-span-4 bg-[#1c232d] text-[#f5f5f4] p-6 space-y-6">
              <div>
                <div className="w-16 h-16 rounded-full bg-[#2a3442] border-2 border-[#f59e0b] flex items-center justify-center mb-4">
                  <span className="font-serif text-xl font-medium text-[#fbbf24]">
                    {PROFILE.initials}
                  </span>
                </div>
                <p className="text-[11px] font-semibold tracking-wider text-[#fbbf24] uppercase mb-2">
                  Contact
                </p>
                <div className="space-y-2.5 text-xs text-[#e7e5e4]">
                  <p className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#fbbf24] shrink-0" />
                    <span className="tabular-nums">{PROFILE.phone}</span>
                  </p>
                  <p className="flex items-start gap-2 break-all">
                    <Mail className="w-3.5 h-3.5 text-[#fbbf24] shrink-0 mt-0.5" />
                    <span>{PROFILE.email}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#fbbf24] shrink-0" />
                    <span>{PROFILE.location}</span>
                  </p>
                  <p className="pt-1 text-[#cbd5e1] break-all">
                    {PROFILE.linkedinLabel}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#334155] pt-5">
                <p className="text-[11px] font-semibold tracking-wider text-[#fbbf24] uppercase mb-3">
                  Technical Skills
                </p>
                <div className="space-y-3 text-xs">
                  {TECHNICAL_SKILLS.map((skill) => (
                    <div key={skill.category}>
                      <p className="font-semibold text-white mb-0.5">{skill.category}</p>
                      <p className="text-[#cbd5e1] leading-relaxed">{skill.items}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#334155] pt-5">
                <p className="text-[11px] font-semibold tracking-wider text-[#fbbf24] uppercase mb-2">
                  Soft Skills
                </p>
                <p className="text-xs text-[#cbd5e1] leading-relaxed">
                  {SOFT_SKILLS.join(' · ')}
                </p>
              </div>

              <div className="border-t border-[#334155] pt-5">
                <p className="text-[11px] font-semibold tracking-wider text-[#fbbf24] uppercase mb-2">
                  Languages
                </p>
                <ul className="space-y-1 text-xs text-[#e7e5e4]">
                  {SPOKEN_LANGUAGES.map((lang) => (
                    <li key={lang.name} className="flex justify-between gap-2">
                      <span>{lang.name}</span>
                      <span className="text-[#94a3b8]">{lang.note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* Main Content Column */}
            <div className="md:col-span-8 p-6 sm:p-8 space-y-6 text-[#141413]">
              <header className="border-b-2 border-[#f59e0b] pb-4">
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1c232d]">
                  {PROFILE.name.toUpperCase()}
                </h3>
                <p className="text-xs sm:text-sm text-[#57534e] mt-1">{PROFILE.role}</p>
              </header>

              <section>
                <h4 className="text-xs font-bold tracking-wider uppercase text-[#1c232d] border-b border-[#e6e4dd] pb-1.5 mb-2.5">
                  Professional Summary
                </h4>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#44403c]">
                  {PROFILE.summary}
                </p>
              </section>

              <section>
                <h4 className="text-xs font-bold tracking-wider uppercase text-[#1c232d] border-b border-[#e6e4dd] pb-1.5 mb-3">
                  Education
                </h4>
                <div className="space-y-3">
                  {EDUCATION.map((edu) => (
                    <div key={edu.period} className="flex flex-col sm:flex-row sm:items-start justify-between gap-1">
                      <div>
                        <p className="text-xs sm:text-[13px] font-semibold text-[#141413]">
                          {edu.degree}
                          {edu.status ? ` — ${edu.status}` : ''}
                        </p>
                        <p className="text-xs text-[#57534e]">
                          {edu.institution}, {edu.location}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] text-[#57534e] tabular-nums whitespace-nowrap shrink-0">
                        {edu.period}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h4 className="text-xs font-bold tracking-wider uppercase text-[#1c232d] border-b border-[#e6e4dd] pb-1.5 mb-3">
                  Projects
                </h4>
                <div className="space-y-3.5">
                  {PROJECTS.map((project) => (
                    <div key={project.id}>
                      <p className="text-xs sm:text-[13px] font-semibold text-[#141413]">
                        {project.title}{' '}
                        <span className="font-normal text-[#b45309]">| {project.categoryLabel}</span>
                      </p>
                      <p className="text-xs text-[#44403c] leading-relaxed mt-0.5">
                        {project.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h4 className="text-xs font-bold tracking-wider uppercase text-[#1c232d] border-b border-[#e6e4dd] pb-1.5 mb-2.5">
                  Strengths (Leadership Principles)
                </h4>
                <p className="text-xs leading-relaxed text-[#44403c]">
                  {LEADERSHIP_PRINCIPLES.map((p, idx) => (
                    <span key={p.index}>
                      <strong className="text-[#141413]">{p.title}</strong> — {p.description.toLowerCase().replace(/\.$/, '')}
                      {idx < LEADERSHIP_PRINCIPLES.length - 1 ? ' · ' : '.'}
                    </span>
                  ))}
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
