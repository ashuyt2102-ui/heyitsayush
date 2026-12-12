"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { businesses } from "@/lib/data";

export default function Business() {
  return (
    <section id="business" className="section overflow-hidden" data-lenis-prevent>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-3 gap-10 lg:gap-12 items-start mb-16 lg:mb-20">
          <div className="min-w-0">
            <span className="section-label">{businesses.label}</span>
            <motion.h2
              className="section-headline"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {businesses.headline}
            </motion.h2>
            <motion.p
              className="section-subhead"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {businesses.intro}
            </motion.p>
          </div>
          <div className="min-w-0 lg:col-span-2">
            <div
              className="bg-charcoal border border-white/5 h-[260px] sm:h-[340px] lg:h-[400px] relative overflow-hidden group"
            >
            <div className="absolute inset-0">
              <Image
                src="/images/zevro-logo.jpg"
                alt="ZevroKart brand logo"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 66vw"
              />
            </div>
              <div
                className="absolute inset-0 opacity-15 noise"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-charcoal/40 to-charcoal" />
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {businesses.items.map((venture, i) => (
            <motion.div
              key={venture.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative"
            >
              <div className="overflow-hidden mb-8 aspect-video bg-charcoal relative">
                {venture.image ? (
                  <Image
                    src={venture.image}
                    alt={`${venture.name} logo`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                ) : (
                  <>
                    <div className="absolute inset-0 bg-champagne/5 group-hover:bg-champagne/10 transition-colors duration-500" />
                    <div className="absolute inset-0 opacity-15 noise" />
                    <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-charcoal/80 to-transparent" />
                  </>
                )}
                <a
                  href={venture.link}
                  className="absolute inset-0 z-10"
                  aria-label={`Visit ${venture.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              </div>
              <span className="text-champagne text-[10px] font-semibold tracking-wider uppercase block mb-3 opacity-70 group-hover:opacity-100 transition-opacity">
                {venture.category}
              </span>
              <a
                href={venture.link}
                className="text-xl font-serif font-bold text-off-white block mb-3 group-hover:text-champagne transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                {venture.name}
              </a>
              <span className="text-xs text-muted-grey/70 tracking-wider uppercase block mb-4">
                {venture.role}
              </span>
              <p className="text-muted-grey leading-relaxed line-clamp-2">
                {venture.description}
              </p>
              <a
                href={venture.link}
                className="mt-4 inline-block break-all text-xs text-champagne/80 hover:text-champagne transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                {venture.website}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

