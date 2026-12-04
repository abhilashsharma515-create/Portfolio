import { useEffect } from 'react';
import { Download, ExternalLink, Github, X } from 'lucide-react';
import type { DocumentPreview, ProjectItem } from '../data/portfolioData';

interface DocumentModalProps {
  document: DocumentPreview | null;
  onClose: () => void;
}

export function DocumentModal({ document: doc, onClose }: DocumentModalProps) {
  useEffect(() => {
    if (!doc) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    const previousOverflow = window.document.body.style.overflow;
    window.document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.document.body.style.overflow = previousOverflow;
    };
  }, [doc, onClose]);

  if (!doc) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="doc-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl h-[86vh] rounded-2xl bg-[#0D1320] border border-slate-800 flex flex-col overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-slate-800/90">
          <div className="min-w-0">
            <h3 id="doc-modal-title" className="text-base font-semibold text-slate-100 truncate">
              {doc.title}
            </h3>
            <p className="text-xs text-slate-400 truncate mt-0.5">{doc.subtitle}</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {doc.verifyUrl && (
              <a
                href={doc.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-200 border border-slate-700 rounded-lg hover:border-cyan-400/50 hover:text-cyan-300 transition-colors whitespace-nowrap"
              >
                <span>Verify</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            <a
              href={doc.pdfUrl}
              download={doc.downloadName}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close document preview"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="flex-1 bg-[#080C14] relative">
          <iframe
            src={doc.pdfUrl}
            title={doc.title}
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
}

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    const previousOverflow = window.document.body.style.overflow;
    window.document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-[#0D1320] border border-slate-800 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-800/90">
          <div>
            <p className="text-xs font-mono text-cyan-400">
              {project.index} · {project.context} · {project.year}
            </p>
            <h3 id="project-modal-title" className="text-xl font-semibold text-slate-100 mt-1">
              {project.title}
            </h3>
            <p className="text-sm text-slate-400 mt-0.5">{project.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-300">
            {project.description}
          </p>

          <div>
            <h4 className="text-xs font-mono text-slate-400 mb-3">Engineering Highlights</h4>
            <ul className="space-y-3">
              {project.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="text-sm leading-relaxed text-slate-300 flex items-start gap-3"
                >
                  <span className="font-mono text-xs text-cyan-400 mt-0.5 shrink-0 tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-slate-800/90">
            <p className="text-xs text-slate-400 mb-2">Technology Stack</p>
            <p className="text-xs font-mono text-slate-200 leading-relaxed">
              {project.techStack.join('  ·  ')}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors whitespace-nowrap"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span>View on GitHub</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-slate-100 border border-slate-800 hover:border-slate-700 rounded-lg transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
