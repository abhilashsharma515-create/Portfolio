import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { Navbar, NAV_LINKS } from './components/Navbar';
import { HeroInteractiveShowcase, ProjectCardVisual } from './components/ProjectVisuals';
import { DocumentModal, ProjectDetailModal } from './components/DocumentModal';
import { ContactSection } from './components/ContactSection';
import {
  CERTIFICATIONS,
  EDUCATION,
  KEY_METRICS,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  type DocumentPreview,
  type ProjectItem,
} from './data/portfolioData';

type ProjectFilter = 'all' | 'ai-systems' | 'systems' | 'data';

const PROJECT_FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai-systems', label: 'AI & GIS' },
  { id: 'systems', label: 'Systems' },
  { id: 'data', label: 'Data' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('about');
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('all');
  const [previewDoc, setPreviewDoc] = useState<DocumentPreview | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Track active navigation link cleanly on scroll
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const filteredProjects =
    projectFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === projectFilter);

  const openResumePreview = () => {
    setPreviewDoc({
      title: `${PROFILE.name} — Resume`,
      subtitle: 'B.Tech AI & ML · REVA University · Full-Stack & Machine Learning',
      pdfUrl: PROFILE.resumeAssetPath,
      downloadName: PROFILE.resumeDownloadName,
    });
  };

  return (
    <div className="min-h-screen bg-[#080C14] text-slate-100 relative">
      {/* Subtle top ambient radial highlight within 10% cyan accent budget */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_65%_50%_at_50%_-12%,rgba(14,165,233,0.14),transparent)]"
      />

      <Navbar activeSection={activeSection} />

      <main className="relative">
        {/* Hero / Introduction Section */}
        <section id="about" className="relative bg-architectural-grid border-b border-slate-800/70">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Column: Editorial Typographic Hierarchy */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-slate-400 mb-5">
                  <span className="text-cyan-400">REVA University, Bengaluru</span>
                  <span aria-hidden="true">·</span>
                  <span>B.Tech AI &amp; ML (2025 – 2029)</span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.45rem] font-bold tracking-tight text-slate-50 leading-[1.08]">
                  {PROFILE.name}
                </h1>

                <p className="mt-4 text-lg sm:text-xl font-medium text-cyan-300/95 leading-snug max-w-2xl">
                  {PROFILE.headline}
                </p>

                <p className="mt-5 text-base text-slate-300 leading-relaxed max-w-xl">
                  {PROFILE.intro}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>View Projects</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href={PROFILE.resumeHref}
                    download={PROFILE.resumeDownloadName}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-slate-100 bg-slate-900/70 hover:bg-slate-800/80 border border-slate-700/90 hover:border-cyan-400/45 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>

                  <button
                    type="button"
                    onClick={openResumePreview}
                    className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Eye className="w-4 h-4" aria-hidden="true" />
                    <span>Preview PDF</span>
                  </button>
                </div>

                {/* Direct quiet profile links */}
                <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-slate-400">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>github.com/abhilashsharma515-create</span>
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>linkedin.com/in/abhilashsharmaa</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Interactive Engineering Showcase */}
              <div className="lg:col-span-5">
                <HeroInteractiveShowcase />
              </div>
            </div>

            {/* Full-Width Quantitative Key Metrics Row below Hero Split */}
            <div className="mt-12 sm:mt-14 glass-surface rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-800/80">
              {KEY_METRICS.map((metric) => (
                <div key={metric.label} className="px-6 py-5">
                  <p className="font-mono text-2xl font-medium text-slate-100 tabular-nums">
                    {metric.value}
                  </p>
                  <p className="text-sm font-medium text-slate-200 mt-1">{metric.label}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{metric.context}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education & Verified Certifications Section */}
        <section id="education" className="py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-mono text-cyan-400 mb-2">01. Education &amp; Credentials</p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-100">
                Academic foundation &amp; coursework
              </h2>
              <p className="text-sm sm:text-base text-slate-400 mt-3 leading-relaxed">
                Grounded in computer science fundamentals, machine learning theory, and verified
                data engineering certifications.
              </p>
            </div>

            <div className="space-y-6">
              {EDUCATION.map((item) => (
                <article
                  key={item.id}
                  className="glass-surface rounded-2xl p-6 sm:p-8"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-slate-400">
                        <span className="text-cyan-400">{item.period}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.location}</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-semibold text-slate-100 mt-2">
                        {item.institution}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-300 mt-1">{item.degree}</p>
                    </div>

                    <div className="md:text-right shrink-0">
                      <p className="text-xs text-slate-400">{item.gradeLabel}</p>
                      <p className="font-mono text-xl font-medium text-cyan-300 tabular-nums mt-0.5">
                        {item.gradeValue}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-3xl">
                    {item.summary}
                  </p>

                  {item.coursework && (
                    <div className="mt-6 pt-6 border-t border-slate-800/80">
                      <p className="text-xs font-mono text-slate-400 mb-3">Relevant Coursework</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2.5">
                        {item.coursework.map((course, index) => (
                          <div
                            key={course}
                            className="flex items-baseline gap-2.5 text-sm text-slate-200"
                          >
                            <span className="font-mono text-xs text-cyan-400/80 tabular-nums">
                              0{index + 1}
                            </span>
                            <span>{course}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </div>

            {/* Verified Certifications Directory (Backed by User-Attached Certificate PDFs) */}
            <div className="mt-12">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
                <div>
                  <h3 className="text-lg font-semibold text-slate-100">
                    Verified Certifications
                  </h3>
                  <p className="text-sm text-slate-400 mt-0.5">
                    Click any certificate to preview the original credential PDF directly.
                  </p>
                </div>
                <p className="text-xs font-mono text-slate-500 tabular-nums">
                  {CERTIFICATIONS.length} Credentials
                </p>
              </div>

              <div className="glass-surface rounded-2xl divide-y divide-slate-800/80">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.id}
                    className="p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-900/45 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-slate-400">
                        <span className="text-cyan-400">{cert.issuer}</span>
                        {cert.courseCode && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{cert.courseCode}</span>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{cert.date}</span>
                      </div>
                      <h4 className="text-sm sm:text-base font-medium text-slate-100 mt-1">
                        {cert.title}
                      </h4>
                      <p className="text-xs text-slate-400 mt-1">{cert.detail}</p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewDoc({
                            title: cert.title,
                            subtitle: `${cert.issuer} · ${cert.date}`,
                            pdfUrl: cert.pdfUrl,
                            downloadName: cert.downloadName,
                            verifyUrl: cert.verifyUrl,
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-100 border border-slate-700/90 hover:border-cyan-400/50 hover:text-cyan-300 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <FileText className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                        <span>View Certificate</span>
                      </button>

                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-cyan-300 transition-colors whitespace-nowrap"
                      >
                        <span>Verify</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Technical Skills Section */}
        <section id="skills" className="py-20 sm:py-24 border-t border-slate-800/70">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-mono text-cyan-400 mb-2">02. Technical Skills</p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-100">
                Languages, frameworks &amp; engineering tools
              </h2>
              <p className="text-sm sm:text-base text-slate-400 mt-3 leading-relaxed">
                Structured across systems programming, full-stack web engineering, Python data
                analysis, and modern deployment tooling.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SKILL_CATEGORIES.map((category, idx) => (
                <div
                  key={category.id}
                  className="glass-surface glass-surface-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div className="pb-4 border-b border-slate-800/80 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-100">
                        0{idx + 1}. {category.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">{category.subtitle}</p>
                    </div>
                    <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
                      {category.skills.length} items
                    </span>
                  </div>

                  <ul className="pt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center justify-between py-1.5 border-b border-slate-800/60 text-sm text-slate-200 hover:text-cyan-300 transition-colors"
                      >
                        <span>{skill}</span>
                        <span
                          aria-hidden="true"
                          className="font-mono text-[10px] text-slate-600"
                        >
                          —
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 sm:py-24 border-t border-slate-800/70">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-mono text-cyan-400 mb-2">03. Selected Projects</p>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-100">
                  Systems, AI platforms &amp; data software
                </h2>
                <p className="text-sm sm:text-base text-slate-400 mt-3 leading-relaxed">
                  Real-world engineering builds spanning disaster early-warning AI, low-level C
                  raster graphics, and cricket match analytics.
                </p>
              </div>

              {/* Interactive segmented filter control */}
              <div
                className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#0D1422] border border-slate-800/90 self-start md:self-auto"
                role="group"
                aria-label="Filter projects by domain"
              >
                {PROJECT_FILTERS.map((filter) => {
                  const isSelected = projectFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      onClick={() => setProjectFilter(filter.id)}
                      aria-pressed={isSelected}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isSelected
                          ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/35'
                          : 'text-slate-400 hover:text-slate-200 border border-transparent'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="glass-surface glass-surface-hover rounded-2xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <ProjectCardVisual type={project.visualType} />

                    <div className="p-6">
                      <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                        <span className="text-cyan-400">{project.index}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{project.context}</span>
                      </div>

                      <h3 className="text-xl font-semibold text-slate-100 mt-2.5">
                        {project.title}
                      </h3>

                      <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-slate-800/80 space-y-4">
                    <p className="text-xs font-mono text-slate-400 leading-relaxed">
                      {project.techStack.join(' · ')}
                    </p>

                    <div className="flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300 hover:text-cyan-200 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>Architecture Details</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 border border-slate-700/90 hover:border-cyan-400/50 hover:text-cyan-300 rounded-lg transition-colors whitespace-nowrap"
                      >
                        <Github className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Dedicated Resume Banner Section */}
        <section id="resume" className="py-20 sm:py-24 border-t border-slate-800/70">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="glass-surface rounded-2xl p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <p className="text-xs font-mono text-cyan-400 mb-2">04. Resume</p>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-100">
                  Curriculum Vitae &amp; Engineering Profile
                </h2>
                <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                  First-year B.Tech AI &amp; ML undergraduate at REVA University (9.19 CGPA) with
                  hands-on project delivery in Smart India Hackathon (GEOVISION AI), systems
                  programming in C, full-stack web engineering, and IBM / Udemy Python analytics
                  credentials.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-slate-400">
                  <span>Updated 2026</span>
                  <span aria-hidden="true">·</span>
                  <span>PDF Format</span>
                  <span aria-hidden="true">·</span>
                  <span>1 Page</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                <a
                  href={PROFILE.resumeHref}
                  download={PROFILE.resumeDownloadName}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Full Resume</span>
                </a>
                <button
                  type="button"
                  onClick={openResumePreview}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-slate-100 border border-slate-700 hover:border-cyan-400/50 hover:text-cyan-300 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Eye className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                  <span>Preview in Browser</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <ContactSection />
      </main>

      {/* Clean Minimalist Footer */}
      <footer className="border-t border-slate-800/80 bg-[#060910]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <p className="text-sm font-medium text-slate-200">{PROFILE.name}</p>
            <p className="text-xs text-slate-500 mt-1">
              &copy; {new Date().getFullYear()} {PROFILE.name}. Built in Bengaluru.
            </p>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-slate-400 hover:text-cyan-300 transition-colors"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-slate-400 hover:text-cyan-300 transition-colors"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send email"
              className="text-slate-400 hover:text-cyan-300 transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
            <span aria-hidden="true" className="h-4 w-px bg-slate-800" />
            <a
              href="#about"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-cyan-300 transition-colors whitespace-nowrap"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

      {/* Accessible Modals */}
      <DocumentModal document={previewDoc} onClose={() => setPreviewDoc(null)} />
      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
