"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { advertising } from "@/lib/data";

export default function Advertising() {
  return (
    <section id="advertising" className="section overflow-hidden" data-lenis-prevent>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-3 gap-10 lg:gap-12 items-start mb-16 lg:mb-20">
          <div className="min-w-0">
            <span className="section-label">{advertising.label}</span>
            <motion.h2
              className="section-headline"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {advertising.headline}
            </motion.h2>
            <motion.h3
              className="text-[clamp(1.5rem,5vw,2rem)] font-serif font-bold text-off-white mb-8 leading-[1.1]"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {advertising.subhead}
            </motion.h3>
            <motion.p
              className="section-subhead"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              {advertising.intro}
            </motion.p>
          </div>
          <div className="min-w-0 lg:col-span-2 relative h-[280px] sm:h-[380px] lg:h-[500px]">
            <div className="absolute inset-0 bg-charcoal border border-white/5 overflow-hidden" />
            <Image
              src="/images/advertising-portrait.png"
              alt="Vintage grayscale portrait with film wear"
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 opacity-20 noise"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {advertising.caseStudies.map((study, i) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden aspect-video bg-charcoal mb-8 group-hover:scale-[1.02] transition-transform duration-500">
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  <span className="text-2xl sm:text-3xl font-serif font-bold text-off-white/[0.08] text-center">
                    {study.brand}
                  </span>
                </div>
                <div
                  className="absolute inset-0 bg-champagne/5 group-hover:bg-champagne/10 transition-colors duration-500"
                />
                <div className="absolute inset-0 opacity-15 noise" />
                <a
                  href="#"
                  className="absolute inset-0 z-10"
                />
              </div>
              <span className="text-champagne text-[10px] font-semibold tracking-wider uppercase block mb-3">
                Case study {i + 1}
              </span>
              <h3 className="text-xl font-serif font-bold text-off-white mb-3 group-hover:text-champagne transition-colors">
                {study.brand}
              </h3>
              <dl className="space-y-3 text-sm text-muted-grey leading-relaxed">
                <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                  <dt className="text-off-white/50 text-[10px] uppercase tracking-wider font-semibold">
                    Objective
                  </dt>
                  <dd className="col-span-2 lg:col-span-1">{study.objective}</dd>
                  <dt className="text-off-white/50 text-[10px] uppercase tracking-wider font-semibold">
                    Concept
                  </dt>
                  <dd className="col-span-2 lg:col-span-1">{study.concept}</dd>
                  <dt className="text-off-white/50 text-[10px] uppercase tracking-wider font-semibold">
                    Execution
                  </dt>
                  <dd className="col-span-2 lg:col-span-1">{study.execution}</dd>
                  <dt className="text-off-white/50 text-[10px] uppercase tracking-wider font-semibold">
                    Results
                  </dt>
                  <dd className="col-span-2 lg:col-span-1">{study.results}</dd>
                </div>
              </dl>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

