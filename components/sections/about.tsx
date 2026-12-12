"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { about } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="section overflow-hidden" data-lenis-prevent>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid min-w-0 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="min-w-0 lg:col-span-5 lg:col-start-1">
            <div className="lg:sticky lg:top-24">
              <span className="section-label">{about.intro.label}</span>
              <motion.h2
                className="section-headline"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                {about.headline}
              </motion.h2>
              <motion.h3
                className="text-[clamp(1.5rem,5vw,2rem)] font-serif font-bold text-off-white mb-8 leading-[1.1]"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                {about.subhead}
              </motion.h3>
              <motion.p
                className="text-lg text-muted-grey leading-relaxed mb-8 max-w-xl"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                {about.intro.body}
              </motion.p>
            </div>
          </div>
          <div className="min-w-0 lg:col-span-6 lg:col-start-7 relative min-h-[280px] sm:min-h-[360px] lg:min-h-[500px]">
            <div className="absolute inset-0 bg-charcoal overflow-hidden">
              <Image
                src="/images/ashu-in-car.jpg"
                alt="Ayush Shukla seated in a car"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-[50%_38%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-transparent to-transparent" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/5" />
            </div>
          </div>
        </div>
        <div className="mt-24 lg:mt-32 border-t border-white/5 pt-12">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <span className="section-label">{about.journey.label}</span>
              <h2 className="text-[clamp(1.75rem,5vw,2.5rem)] font-serif font-bold text-off-white mb-10 leading-[1.1]">
                {about.journey.title}
              </h2>
              <div className="space-y-14">
                {about.journey.items.map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.15 }}
                    className="group relative pl-12 before:content-[''] before:absolute before:left-0 before:top-3 before:w-[2px] before:h-full before:bg-white/10 group-hover:before:bg-champagne"
                  >
                    <span className="text-champagne text-[11px] font-semibold tracking-wider uppercase block mb-2">
                      {item.year}
                    </span>
                    <h3 className="text-xl font-serif font-bold text-off-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-grey leading-relaxed max-w-[450px]">
                      {item.body}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
            <div>
              <span className="section-label">{about.philosophy.label}</span>
              <h2 className="text-[clamp(1.75rem,5vw,2.5rem)] font-serif font-bold text-off-white mb-10 leading-[1.1]">
                {about.philosophy.title}
              </h2>
              <motion.p
                className="text-lg text-muted-grey leading-relaxed max-w-[480px] mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                {about.philosophy.body}
              </motion.p>
              <span className="section-label">{about.ambitions.label}</span>
              <h2 className="text-[clamp(1.75rem,5vw,2.5rem)] font-serif font-bold text-off-white mb-10 leading-[1.1]">
                {about.ambitions.title}
              </h2>
              <motion.p
                className="text-lg text-muted-grey leading-relaxed max-w-[480px]"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {about.ambitions.body}
              </motion.p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
