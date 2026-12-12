"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { creative } from "@/lib/data";
import { X, Play, Maximize, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

export default function Creative() {
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [currentVideo, setCurrentVideo] = useState<{
    id: string;
    title: string;
    client: string;
    category: string;
    video: string;
    description: string;
    contribution: string;
    image: string;
  } | null>(null);
  const openLightbox = useCallback(
    (project: typeof creative.projects[number]) => {
      setCurrentVideo({
        id: project.id,
        title: project.title,
        client: project.client,
        category: project.category,
        video: project.video,
        description: project.description,
        contribution: project.contribution,
        image: project.image,
      });
      setIsLightboxOpen(true);
    },
    [],
  );

  const filtered =
    activeCategory === "ALL"
      ? creative.projects
      : creative.projects.filter((p) => p.category === activeCategory);

  return (
    <section id="creative" className="section overflow-hidden" data-lenis-prevent>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 items-start justify-between mb-16">
          <div>
            <span className="section-label">{creative.label}</span>
            <motion.h2
              className="section-headline"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {creative.headline}
            </motion.h2>
            <motion.p
              className="section-subhead"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {creative.intro}
            </motion.p>
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {["ALL", ...creative.categories].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat === "ALL" ? "ALL" : cat)}
                className={`text-[11px] uppercase tracking-wider font-medium py-1.5 px-4 rounded-none border transition-all ${
                  activeCategory === cat
                    ? "bg-champagne text-black border-champagne"
                    : "border-white/10 text-off-white/60 hover:text-champagne hover:border-champagne"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden">
          <div
            ref={carouselRef}
            className="flex gap-5 sm:gap-8 overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar py-4"
          >
            {filtered.map((project) => (
              <VideoCard key={project.id} project={project} onOpen={openLightbox} />
            ))}
          </div>
          {filtered.length > 0 && (
            <>
              <button
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-charcoal/80 backdrop-blur flex items-center justify-center border border-white/10 hover:bg-white/5 hover:border-white/20 transition-colors hidden lg:block"
                onClick={() => carouselRef.current?.scrollBy({ left: -600, behavior: "smooth" })}
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-charcoal/80 backdrop-blur flex items-center justify-center border border-white/10 hover:bg-white/5 hover:border-white/20 transition-colors hidden lg:block"
                onClick={() => carouselRef.current?.scrollBy({ left: 600, behavior: "smooth" })}
                aria-label="Scroll right"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        <div className="mt-12 grid lg:grid-cols-3 gap-6">
          <div className="bg-charcoal border border-white/5 p-8">
            <span className="text-[10px] text-champagne uppercase tracking-wider font-semibold block mb-4">
              Creative tools
            </span>
            <ul className="flex flex-wrap gap-3 text-xs text-muted-grey">
              {creative.tools.map((t) => (
                <li key={t} className="border border-white/5 px-3 py-1.5 rounded-none hover:border-champagne hover:text-champagne transition-colors">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {isLightboxOpen && currentVideo ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-charcoal/95 backdrop-blur-sm"
            onClick={() => setIsLightboxOpen(false)}
          >
            <div className="absolute top-6 right-6 z-[61] w-8 h-8 flex items-center justify-center hover:bg-white/10 transition-colors">
              <X
                className="w-5 h-5"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsLightboxOpen(false);
                }}
              />
            </div>
            <div className="flex-1 flex items-center justify-center p-4 sm:p-8">
              <div className="relative w-full max-w-4xl aspect-video bg-charcoal overflow-hidden">
                <Image
                  src={currentVideo.image}
                  alt={currentVideo.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain"
                />
                <div className="absolute inset-0 bg-charcoal/30" />
                <button
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-16 h-16 rounded-full bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors group"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Play className="w-6 h-6 text-off-white ml-1" />
                </button>
              </div>
            </div>
            <div className="p-5 sm:p-8 lg:p-16 max-w-4xl mx-auto w-full">
              <span className="text-champagne text-[11px] uppercase tracking-wider font-semibold block mb-2">
                {currentVideo.category}
              </span>
              <h3 className="text-3xl font-serif font-bold text-off-white mb-4 leading-[1.1]">
                {currentVideo.title}
              </h3>
              {currentVideo.client && (
                <p className="text-muted-grey text-sm mb-6 uppercase tracking-[0.15em]">
                  {currentVideo.client}
                </p>
              )}
              <p className="text-muted-grey leading-relaxed mb-8 max-w-xl">
                {currentVideo.description}
              </p>
              <p className="text-xs text-off-white/50 tracking-wider uppercase mb-8 border-t border-white/5 pt-6">
                MY CONTRIBUTION: {currentVideo.contribution}
              </p>
              <button
                onClick={() => setIsLightboxOpen(false)}
                className="text-xs font-semibold tracking-wider uppercase text-off-white hover:text-champagne flex items-center gap-2 transition-colors"
              >
                Close <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
function VideoCard({
  project,
  onOpen,
}: {
  project: (typeof creative.projects)[number];
  onOpen: (p: typeof creative.projects[number]) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlay = useCallback(() => {
    videoRef.current?.play().catch(() => {});
  }, []);
  const handlePause = useCallback(() => {
    videoRef.current?.pause();
  }, []);

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="creative-card-3d min-w-0 flex-shrink-0 w-[min(84vw,420px)] lg:w-[560px] snap-start group"
      onMouseEnter={handlePlay}
      onMouseLeave={handlePause}
    >
      <div
        className="relative overflow-hidden aspect-video bg-charcoal rounded-none mb-6"
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 1024px) 84vw, 560px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 z-10 flex items-end p-4">
          <div className="flex items-center gap-2 bg-charcoal/80 backdrop-blur px-3 py-1.5 rounded-none border border-white/10">
            <Play className="w-3 h-3 text-champagne" />
            <span className="text-xs text-off-white font-medium">
              {project.category}
            </span>
          </div>
        </div>
        <button
          className="absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
          onClick={(e) => {
            e.stopPropagation();
            videoRef.current?.pause();
            onOpen(project);
          }}
        >
          <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors">
            <Maximize className="w-5 h-5 text-off-white" />
          </div>
        </button>
      </div>
      <h3 className="text-lg font-serif font-bold text-off-white mb-1 group-hover:text-champagne transition-colors cursor-pointer">
        {project.title}
      </h3>
      <p className="text-xs text-muted-grey/70 tracking-wider uppercase">
        {project.client}
      </p>
    </motion.div>
  );
}

