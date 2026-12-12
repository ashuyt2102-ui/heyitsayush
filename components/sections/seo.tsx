"use client";

import { motion } from "framer-motion";
import { seo } from "@/lib/data";

export default function SEO() {
  return (
    <section id="seo" className="section overflow-hidden" data-lenis-prevent>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-3 gap-10 lg:gap-12 items-start mb-16 lg:mb-24">
          <div className="min-w-0">
            <span className="section-label">{seo.label}</span>
            <motion.h2
              className="section-headline"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {seo.headline}
            </motion.h2>
            <motion.p
              className="section-subhead"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {seo.intro}
            </motion.p>
            <div className="mt-8 flex flex-col gap-4">
              {seo.services.map((s) => (
                <div
                  key={s}
                  className="flex items-center gap-4 text-lg text-off-white border-l border-champagne pl-4"
                >
                  <span className="text-champagne">•</span>
                  {s}
                </div>
              ))}
            </div>
          </div>
          <div className="min-w-0 lg:col-span-2">
            <div
              className="relative h-[280px] sm:h-[380px] lg:h-[500px] bg-charcoal border border-white/5 overflow-hidden"
            >
              <div className="absolute inset-0 flex items-center justify-center p-8">
                <div className="w-full max-w-md border-l border-champagne/60 pl-8">
                  <span className="text-champagne text-[10px] uppercase tracking-[0.3em] block mb-4">
                    Organic growth
                  </span>
                  <p className="text-2xl sm:text-3xl font-serif font-bold text-off-white leading-tight">
                    Built for visibility.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Process */}
        <div className="relative">
          <div className="absolute left-12 top-24 bottom-24 w-[1px] bg-white/10 hidden lg:block" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 relative z-10">
            {seo.process.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="group"
              >
                <div className="w-10 h-10 rounded-none border border-champagne flex items-center justify-center mb-6 relative">
                  <span className="text-champagne font-serif font-bold text-xl z-10 relative">
                    {step.step}
                  </span>
                </div>
                <h3 className="text-xl font-serif font-bold text-off-white mb-4 group-hover:text-champagne transition-colors">
                  {step.title}
                </h3>
                <p className="text-muted-grey leading-relaxed max-w-[360px]">
                  {step.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
