import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';
import { SafeImage } from './SafeImage';
import { ContactButton } from './ContactButton';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquire: (projectName: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onInquire,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  const images = project
    ? [project.col2Image, project.col1Images[0], project.col1Images[1]]
    : [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[32px] sm:rounded-[44px] border-2 border-[#D7E2EA]/40 bg-[#0C0C0C] p-6 sm:p-8 md:p-10 text-[#D7E2EA]"
          >
            <div className="flex items-start justify-between gap-6 mb-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/60 mb-2">
                  <span className="tabular-nums">{project.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.category}</span>
                  {project.deliverables.map((item) => (
                    <React.Fragment key={item}>
                      <span aria-hidden="true">·</span>
                      <span>{item}</span>
                    </React.Fragment>
                  ))}
                </div>
                <h3
                  id="project-modal-title"
                  className="hero-heading text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-none"
                >
                  {project.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="w-11 h-11 rounded-full border border-[#D7E2EA]/40 flex items-center justify-center text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-[28px] sm:rounded-[36px] overflow-hidden bg-[#141416] aspect-[16/9] mb-4">
              <SafeImage
                src={images[activeIndex]}
                alt={`${project.name} full preview ${activeIndex + 1}`}
                fallbackLabel={project.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-3 mb-6">
              {images.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View ${project.name} frame ${idx + 1}`}
                  className={`rounded-2xl overflow-hidden aspect-[16/9] border-2 transition-all cursor-pointer ${
                    activeIndex === idx
                      ? 'border-[#D7E2EA] opacity-100'
                      : 'border-transparent opacity-55 hover:opacity-85'
                  }`}
                >
                  <SafeImage
                    src={img}
                    alt={`${project.name} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-4 border-t border-[#D7E2EA]/15">
              <p className="text-sm sm:text-base font-light text-[#D7E2EA]/80 max-w-xl leading-relaxed">
                {project.summary}
              </p>

              <div className="flex items-center gap-3 shrink-0">
                <ContactButton
                  label="Start Similar"
                  onClick={() => {
                    const name = project.name;
                    onClose();
                    onInquire(name);
                  }}
                />
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-[#D7E2EA]/40 text-xs uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
                >
                  <span>Close</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
