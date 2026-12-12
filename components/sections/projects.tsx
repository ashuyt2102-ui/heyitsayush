"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import { projects } from "@/lib/data";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<string>("ALL");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selected, setSelected] = useState<(typeof projects.items)[number] | null>(null);

  const filtered =
    activeFilter === "ALL"
      ? projects.items
      : activeFilter === "WEBSITE"
        ? projects.items.filter((p) => p.madeWebsite)
        : projects.items.filter((p) => p.category === activeFilter);

  const openProject = useCallback((p: typeof projects.items[number]) => {
    setSelected(p);
    setIsModalOpen(true);
  }, []);

  return (
    <section id="projects" className="section overflow-hidden" data-lenis-prevent>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 items-start justify-between mb-16">
          <div>
            <span className="section-label">{projects.label}</span>
            <motion.h2
              className="section-headline"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {projects.headline}
            </motion.h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {projects.filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`text-[11px] uppercase tracking-wider font-medium py-1.5 px-4 rounded-none border transition-all ${
                  activeFilter === f
                    ? "bg-champagne text-black border-champagne"
                    : "border-white/10 text-off-white/60 hover:text-champagne hover:border-champagne"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8"
          style={{ gridAutoRows: "clamp(240px, 65vw, 420px)" }}
        >
          {filtered.map((project) => (
            <motion.div
              key={project.id}
              layoutId={`proj-${project.id}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="project-card-3d group cursor-pointer relative overflow-hidden"
              onClick={() => openProject(project)}
            >
              <div className="project-card-depth absolute inset-0">
                <div className="absolute inset-0 bg-transparent z-0" />
                <div className="absolute inset-0 z-10 noise opacity-20" />
                <div className="absolute inset-0 z-[5] flex items-center justify-center px-8">
                  <span className="text-[clamp(3rem,8vw,5.5rem)] font-serif font-bold text-off-white/[0.035] text-center leading-none">
                    {project.title}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent z-20" />
                <div className="absolute inset-0 z-30 flex items-end p-8">
                  <div>
                    <span className="text-champagne text-[10px] font-semibold tracking-wider uppercase block mb-2 opacity-80 group-hover:opacity-100 transition-opacity">
                      {project.madeWebsite ? "CREATIVE + WEBSITE" : project.category}
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-off-white mb-2 group-hover:text-champagne transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-off-white/60">
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      <span>View project</span>
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 z-40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-10 h-10 rounded-none border border-white/20 bg-charcoal/60 backdrop-blur flex items-center justify-center hover:bg-white/10 hover:border-white/40 transition-all">
                    <X className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      <AnimatePresence>
        {isModalOpen && selected ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-charcoal/95 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          >
            <div className="absolute top-6 right-6 z-[61] w-8 h-8 flex items-center justify-center hover:bg-white/10 transition-colors">
              <X
                className="w-5 h-5"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsModalOpen(false);
                }}
              />
            </div>
            <div className="relative z-10 w-full max-w-5xl mx-auto p-5 sm:p-8 lg:p-16 min-h-full flex flex-col">
              <div className="relative aspect-video bg-charcoal mb-6 sm:mb-10 overflow-hidden border border-white/5">
                <div className="absolute inset-0 opacity-15 noise" />
              </div>
              <span className="text-champagne text-[11px] uppercase tracking-wider font-semibold block mb-4">
                {selected.madeWebsite ? "CREATIVE + WEBSITE MADE BY ME" : "CREATIVE WORK"}
              </span>
              <h2 className="text-[clamp(2.5rem,10vw,4.5rem)] font-serif font-bold text-off-white mb-6 sm:mb-8 leading-[1.05]">
                {selected.title}
              </h2>
              <p className="text-base sm:text-lg text-muted-grey leading-relaxed max-w-2xl mb-8 sm:mb-12">
                {selected.description}
              </p>
              <div className="mt-auto pt-8 sm:pt-12 border-t border-white/5 flex flex-col sm:flex-row gap-6 sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-4">
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="text-xs font-semibold tracking-wider uppercase text-off-white hover:text-champagne transition-colors"
                  >
                    Back to projects
                  </button>
                  <a
                    href={selected.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold tracking-wider uppercase text-champagne hover:text-off-white transition-colors"
                  >
                    Visit website
                  </a>
                </div>
                <a
                  href="#contact"
                  className="btn-primary"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsModalOpen(false);
                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Start a conversation
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
      </div>
    </section>
  );
}
