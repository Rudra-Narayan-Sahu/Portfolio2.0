import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiExternalLink, FiGithub, FiX, FiCheck } from 'react-icons/fi';
import { projects, projectCategories } from '../constants/data';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.filterGroup === activeFilter);

  return (
    <section
      id="projects"
      className="relative px-5 sm:px-10 md:px-12 lg:px-16 py-12 md:py-16 border-t border-white/[0.04]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header & Category Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#F5F3F0]">
              Featured Works
            </h2>
            <p className="text-xs sm:text-sm text-[#9E968E] mt-1.5">
              Real-world applications across Agentic AI, Full-Stack Systems, and Computer Vision.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {projectCategories.map((cat) => {
              const active = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveFilter(cat.id)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-[4px] border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#E2632A] border-[#E2632A] text-white'
                      : 'bg-transparent border-[#E2632A]/25 text-[#9E968E] hover:border-[#E2632A]/70 hover:text-[#F5F3F0]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards Grid matching img-1 Featured Works */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((project) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-[#1D1A18] border border-[#E2632A]/30 hover:border-[#E2632A] hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(226,99,42,0.08)] rounded-[4px] p-5 flex flex-col justify-between transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-medium text-[#9E968E] truncate">
                    {project.category}
                  </span>
                  <span
                    className={`px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-[3px] shrink-0 ${
                      project.status === 'Deployed'
                        ? 'bg-[#E2632A]/20 text-[#E2632A]'
                        : project.status === 'Ongoing'
                          ? 'bg-amber-500/15 text-amber-300'
                          : 'bg-white/[0.06] text-[#B5AEA7]'
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold text-[#F5F3F0] group-hover:text-white transition-colors">
                  {project.title}
                </h3>

                <p className="mt-2 text-xs text-[#A69F97] leading-[1.65] line-clamp-3">
                  {project.shortDesc}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 text-[10px] text-[#B5AEA7] bg-[#141110] border border-white/[0.06] rounded-[3px]"
                    >
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 4 && (
                    <span className="px-2 py-0.5 text-[10px] text-[#9E968E]">
                      +{project.tech.length - 4}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#E2632A] hover:bg-[#EF733B] text-white text-xs font-medium rounded-[4px] transition-colors"
                  >
                    View live
                    <FiExternalLink size={12} />
                  </a>
                ) : null}

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-[4px] transition-colors cursor-pointer ${
                    project.live
                      ? 'border border-[#E2632A]/40 text-[#F5F3F0] hover:border-[#E2632A] hover:text-[#E2632A]'
                      : 'bg-[#E2632A] hover:bg-[#EF733B] text-white'
                  }`}
                >
                  View details
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="pointer-events-auto w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#1C1917] border border-[#E2632A]/50 rounded-lg p-6 sm:p-8 shadow-2xl space-y-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className="text-xs font-medium text-[#E2632A]">
                        {selectedProject.category}
                      </span>
                      <span className="px-2 py-0.5 text-[10px] font-semibold uppercase rounded bg-white/[0.06] text-[#D6CFC8]">
                        {selectedProject.status}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#F5F3F0]">
                      {selectedProject.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                    className="p-2 text-[#9E968E] hover:text-white border border-white/10 rounded cursor-pointer"
                  >
                    <FiX size={18} />
                  </button>
                </div>

                <p className="text-sm text-[#B5AEA7] leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="p-4 bg-[#141110] border-l-2 border-[#E2632A] rounded-r">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E2632A] mb-1">
                    My Contribution
                  </p>
                  <p className="text-xs sm:text-sm text-[#D6CFC8] leading-relaxed">
                    {selectedProject.contribution}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#F5F3F0] mb-2.5">
                    Key Features
                  </p>
                  <ul className="space-y-2">
                    {selectedProject.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#9E968E]"
                      >
                        <FiCheck className="text-[#E2632A] mt-0.5 shrink-0" size={14} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#F5F3F0] mb-2.5">
                    Technology Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 text-xs bg-[#141110] border border-[#E2632A]/25 text-[#D6CFC8] rounded-[4px]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex flex-wrap gap-3">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-[4px] border border-white/15 text-xs font-medium text-[#F5F3F0] hover:border-[#E2632A] hover:text-[#E2632A] transition-colors"
                  >
                    <FiGithub size={14} />
                    GitHub Repository
                  </a>
                  {selectedProject.live && (
                    <a
                      href={selectedProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-[4px] bg-[#E2632A] hover:bg-[#EF733B] text-xs font-medium text-white transition-colors"
                    >
                      <FiExternalLink size={14} />
                      Open Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
