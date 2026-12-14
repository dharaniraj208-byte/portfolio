import React, { useState, useMemo } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import {
  EDUCATION,
  HERO_METRICS,
  LEADERSHIP_PRINCIPLES,
  PROFILE,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  RESUME_PDF_PATH,
  SOFT_SKILLS,
  SPOKEN_LANGUAGES,
  TECHNICAL_SKILLS,
} from './data/portfolioData';
import { ProjectVisual } from './components/ProjectVisual';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'systems', label: 'Systems & C' },
  { id: 'data', label: 'Data & AI' },
  { id: 'concept', label: 'Concept' },
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Contact form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'error' | 'ready'>('idle');
  const [formError, setFormError] = useState('');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback: leave mailto link clickable
      setCopiedEmail(false);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = senderName.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMsg = messageBody.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMsg) {
      setFormStatus('error');
      setFormError('Please fill in your name, email, and message.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setFormStatus('error');
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError('');
    setFormStatus('ready');

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Hi Dharani,\n\n${trimmedMsg}\n\nFrom: ${trimmedName}\nReply to: ${trimmedEmail}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-[#fafaf8] text-[#141413] flex flex-col">
      {/* Top Bar — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-[#fafaf8]/90 backdrop-blur-md border-b border-[#e6e4dd]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-semibold tracking-tight text-[#141413] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b45309]"
          >
            {PROFILE.name}
          </a>

          {/* Zone 2: Concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534e]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#b45309] hover:after:w-full after:transition-all after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-[#141413] text-[#fafaf8] text-xs font-medium hover:bg-[#292524] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b45309]"
            >
              View Resume
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-10 h-10 rounded-lg border border-[#e6e4dd] bg-white text-[#141413] flex items-center justify-center shrink-0"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#e6e4dd] bg-[#fafaf8] px-5 py-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 text-sm font-medium text-[#141413] border-b border-[#eceae4] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setResumeOpen(true);
                }}
                className="w-full py-2.5 px-4 rounded-lg bg-[#141413] text-[#fafaf8] text-sm font-medium"
              >
                View Resume
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Hero Split */}
        <section id="about" className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 pb-16 sm:pt-20 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Column: Editorial Headline & Lead */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs sm:text-sm font-medium text-[#57534e] mb-5">
                {PROFILE.location} · {PROFILE.degreeShort}
              </p>

              <h1
                className="font-display font-semibold tracking-tight text-[#141413] leading-[1.06] mb-6"
                style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)' }}
              >
                Building scalable, customer-focused software from first principles.
              </h1>

              <p className="text-[15.5px] sm:text-base leading-[1.68] text-[#44403c] max-w-[60ch] mb-8">
                {PROFILE.summary}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#141413] text-[#fafaf8] text-sm font-medium hover:bg-[#292524] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b45309]"
                >
                  <span>Explore Projects</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={RESUME_PDF_PATH}
                  download="Dharani_Raj_M_Resume.pdf"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#d6d3cb] bg-white text-[#141413] text-sm font-medium hover:border-[#141413] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b45309]"
                >
                  <Download className="w-4 h-4 text-[#b45309]" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>

            {/* Right Column: Monograph Profile Card */}
            <div className="lg:col-span-5 flex">
              <div className="w-full rounded-2xl bg-[#161614] text-[#fafaf8] p-7 sm:p-9 flex flex-col justify-between border border-[#292524]">
                <div className="flex items-start justify-between gap-4">
                  <div className="w-16 h-16 rounded-xl bg-[#262420] border border-[#3a3630] flex items-center justify-center shrink-0">
                    <span className="font-serif text-2xl font-medium tracking-tight text-[#fbbf24]">
                      {PROFILE.initials}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-[#a8a29e] text-right tabular-nums leading-relaxed">
                    Class of 2029
                    <br />
                    SRM TRP · Trichy
                  </p>
                </div>

                <div className="my-10 space-y-4">
                  <p className="font-serif italic text-xl sm:text-[22px] leading-snug text-[#f5f5f4]">
                    “Strong foundations in data structures, operating systems, and clean modular logic — driven by curiosity and ownership.”
                  </p>
                </div>

                <div className="border-t border-[#2d2a25] pt-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="text-[#a8a29e] mb-1">Core Focus</p>
                      <p className="text-[#f5f5f4] font-medium">Systems &amp; Data Mining</p>
                    </div>
                    <div>
                      <p className="text-[#a8a29e] mb-1">Primary Target</p>
                      <p className="text-[#f5f5f4] font-medium">SDE Internship</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-medium text-[#fbbf24] hover:text-[#fcd34d] transition-colors inline-flex items-center gap-1 whitespace-nowrap"
                    >
                      <span>LinkedIn Profile</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setResumeOpen(true)}
                      className="text-xs font-medium text-[#d6d3d1] hover:text-white transition-colors underline underline-offset-4 whitespace-nowrap"
                    >
                      Preview PDF
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-column summary strip below hero split */}
          <div className="mt-14 pt-8 border-t border-[#e6e4dd] grid grid-cols-2 md:grid-cols-4 gap-8">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label}>
                <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413] tabular-nums">
                  {metric.value}
                </p>
                <p className="text-xs sm:text-sm text-[#57534e] mt-1">{metric.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Subtle editorial section divider */}
        <div className="border-y border-[#e6e4dd] bg-[#f3f2ee]/60 py-3.5 overflow-hidden">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-6 text-xs text-[#57534e] whitespace-nowrap overflow-x-auto no-scrollbar">
            <span>Selected Works</span>
            <span aria-hidden="true">·</span>
            <span>Data Structures &amp; Algorithms</span>
            <span aria-hidden="true">·</span>
            <span>Operating Systems</span>
            <span aria-hidden="true">·</span>
            <span>Association Rule Mining</span>
            <span aria-hidden="true">·</span>
            <span>C / C++ / Java / Python</span>
          </div>
        </div>

        {/* Projects Section */}
        <section id="projects" className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-medium text-[#b45309] mb-2">Selected Work</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413]">
                Engineering Projects &amp; Case Studies
              </h2>
            </div>

            {/* Interactive Category Filter Segmented Control */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#efede8] border border-[#e6e4dd] overflow-x-auto no-scrollbar max-w-full"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setActiveFilter(option.id)}
                    aria-pressed={isActive}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b45309] ${
                      isActive
                        ? 'bg-white text-[#141413] shadow-xs'
                        : 'text-[#57534e] hover:text-[#141413]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {filteredProjects.map((project) => {
              const spanWide = activeFilter === 'all' && project.featuredWide;
              return (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Open case study for ${project.title}`}
                  className={`group rounded-2xl bg-white border border-[#e6e4dd] hover:border-[#b45309]/60 transition-all duration-200 p-6 sm:p-7 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b45309] ${
                    spanWide ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div>
                    <div className="mb-6 transition-transform duration-300 group-hover:-translate-y-0.5">
                      <ProjectVisual projectId={project.id} compact={!spanWide} />
                    </div>

                    <div className="flex items-center justify-between gap-4 mb-2">
                      <p className="text-xs text-[#57534e] font-medium">
                        {project.index} · {project.categoryLabel} · {project.year}
                      </p>
                      <ArrowUpRight className="w-4 h-4 text-[#78716c] group-hover:text-[#b45309] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#141413] mb-2">
                      {project.title}
                    </h3>

                    <p
                      className={`text-[15px] leading-relaxed text-[#44403c] ${
                        spanWide ? 'max-w-[72ch]' : ''
                      }`}
                    >
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#eceae4] flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-[#57534e]">{project.technologies}</p>
                    <span className="text-xs font-medium text-[#b45309] group-hover:underline underline-offset-4 whitespace-nowrap">
                      Read Case Study
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Technical Skills & Core Capabilities */}
        <section id="skills" className="border-t border-[#e6e4dd] bg-white">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 sm:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-4">
                <p className="text-xs font-medium text-[#b45309] mb-2">Capabilities</p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413] mb-4">
                  Technical Stack &amp; Foundations
                </h2>
                <p className="text-[15px] leading-relaxed text-[#57534e] max-w-[38ch]">
                  Grounded in core computer science principles, structured programming languages, and analytical problem-solving.
                </p>
              </div>

              <div className="lg:col-span-8">
                <div className="divide-y divide-[#e6e4dd] border-y border-[#e6e4dd]">
                  {TECHNICAL_SKILLS.map((group) => (
                    <div
                      key={group.category}
                      className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                    >
                      <h3 className="sm:col-span-4 text-sm font-semibold text-[#141413]">
                        {group.category}
                      </h3>
                      <div className="sm:col-span-8">
                        <p className="text-[15px] font-medium text-[#141413] mb-1">
                          {group.items}
                        </p>
                        <p className="text-sm text-[#57534e]">{group.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xs font-semibold text-[#141413] mb-3">
                      Soft Skills
                    </h3>
                    <p className="text-sm leading-relaxed text-[#44403c]">
                      {SOFT_SKILLS.join(' · ')}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-[#141413] mb-3">
                      Languages Spoken
                    </h3>
                    <div className="space-y-1.5 text-sm">
                      {SPOKEN_LANGUAGES.map((lang) => (
                        <div key={lang.name} className="flex items-center justify-between border-b border-[#eceae4] pb-1.5 last:border-b-0">
                          <span className="text-[#141413] font-medium">{lang.name}</span>
                          <span className="text-[#57534e] text-xs">{lang.note}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Engineering Principles / Strengths */}
        <section className="border-t border-[#e6e4dd] bg-[#fafaf8]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 sm:py-24">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-medium text-[#b45309] mb-2">Working Style</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413]">
                Guiding Principles &amp; Strengths
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
              {LEADERSHIP_PRINCIPLES.map((principle) => (
                <div key={principle.index} className="border-t border-[#d6d3cb] pt-5">
                  <p className="font-mono text-xs text-[#b45309] tabular-nums mb-2">
                    {principle.index}.
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#141413] mb-2">
                    {principle.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#57534e]">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education Timeline */}
        <section id="education" className="border-t border-[#e6e4dd] bg-white">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 sm:py-24">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-medium text-[#b45309] mb-2">Academic Background</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413]">
                Education
              </h2>
            </div>

            <div className="divide-y divide-[#e6e4dd] border-y border-[#e6e4dd]">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.period}
                  className="py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
                >
                  <p className="md:col-span-3 font-mono text-sm text-[#57534e] tabular-nums">
                    {edu.period}
                  </p>
                  <div className="md:col-span-9">
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-[#141413] leading-snug">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-[#57534e] mt-1.5">
                      {edu.institution}, {edu.location}
                      {edu.status ? ` · ${edu.status}` : ''}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="border-t border-[#e6e4dd] bg-[#fafaf8]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 sm:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Direct Contact Info */}
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-[#b45309] mb-2">Get in Touch</p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413] mb-4">
                  Open to Software Engineering Internships &amp; Collaborations.
                </h2>
                <p className="text-[15px] leading-relaxed text-[#57534e] mb-8 max-w-[42ch]">
                  Reach out directly via email or LinkedIn to discuss internship opportunities, technical projects, or learning collaborations.
                </p>

                <div className="space-y-4 border-t border-[#e6e4dd] pt-6">
                  <div className="flex items-center justify-between gap-4">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-3 text-sm font-medium text-[#141413] hover:text-[#b45309] transition-colors min-w-0 truncate"
                    >
                      <Mail className="w-4 h-4 text-[#78716c] shrink-0" />
                      <span className="truncate">{PROFILE.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#e6e4dd] bg-white text-xs font-medium text-[#141413] hover:border-[#141413] transition-colors shrink-0 whitespace-nowrap"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#15803d]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <a
                    href={PROFILE.phoneHref}
                    className="flex items-center gap-3 text-sm font-medium text-[#141413] hover:text-[#b45309] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#78716c] shrink-0" />
                    <span className="tabular-nums">{PROFILE.phone}</span>
                  </a>

                  <div className="flex items-center gap-3 text-sm text-[#57534e]">
                    <MapPin className="w-4 h-4 text-[#78716c] shrink-0" />
                    <span>{PROFILE.location}</span>
                  </div>

                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 pt-2 text-sm font-medium text-[#b45309] hover:text-[#92400e] transition-colors"
                  >
                    <span>{PROFILE.linkedinLabel}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              </div>

              {/* Quick Inquiry Form */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleContactSubmit}
                  noValidate
                  className="rounded-2xl bg-white border border-[#e6e4dd] p-6 sm:p-8 space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#141413] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={senderName}
                        onChange={(e) => {
                          setSenderName(e.target.value);
                          if (formStatus !== 'idle') setFormStatus('idle');
                        }}
                        placeholder="Jane Doe"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#d6d3cb] bg-[#fafaf8] text-sm text-[#141413] placeholder:text-[#a8a29e] focus:outline-none focus:border-[#b45309] focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#141413] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={senderEmail}
                        onChange={(e) => {
                          setSenderEmail(e.target.value);
                          if (formStatus !== 'idle') setFormStatus('idle');
                        }}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#d6d3cb] bg-[#fafaf8] text-sm text-[#141413] placeholder:text-[#a8a29e] focus:outline-none focus:border-[#b45309] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#141413] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={messageBody}
                      onChange={(e) => {
                        setMessageBody(e.target.value);
                        if (formStatus !== 'idle') setFormStatus('idle');
                      }}
                      placeholder="Share details about an internship role, project collaboration, or question."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#d6d3cb] bg-[#fafaf8] text-sm text-[#141413] placeholder:text-[#a8a29e] focus:outline-none focus:border-[#b45309] focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  {formStatus === 'error' && (
                    <p className="text-xs font-medium text-[#b91c1c]" role="alert">
                      {formError}
                    </p>
                  )}

                  {formStatus === 'ready' && (
                    <p className="text-xs font-medium text-[#15803d]" role="status">
                      Opening your email client with this message addressed to {PROFILE.email}.
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-[#78716c]">
                      Opens your default email client pre-addressed to Dharani.
                    </p>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-lg bg-[#141413] text-[#fafaf8] text-sm font-medium hover:bg-[#292524] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b45309]"
                    >
                      Send Message
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#e6e4dd] bg-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#57534e]">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </p>
          <div className="flex items-center gap-6">
            <a href="#projects" className="hover:text-[#141413] transition-colors whitespace-nowrap">
              Projects
            </a>
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="hover:text-[#141413] transition-colors whitespace-nowrap"
            >
              Resume PDF
            </button>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#141413] transition-colors whitespace-nowrap"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
