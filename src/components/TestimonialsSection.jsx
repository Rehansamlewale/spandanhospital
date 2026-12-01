import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/hospitalData';
import { Reveal } from './MotionPrimitives';

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = TESTIMONIALS[index];

  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden" id="testimonials">
      <div className="max-w-[1240px] mx-auto px-4">
        <Reveal className="max-w-2xl mb-12">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-heal-50 text-heal-600 font-display text-xs font-bold uppercase tracking-wider mb-3">
            Patient Stories &amp; Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900 mb-3">
            Smiles After Recovery Tell Our True Story
          </h2>
          <p className="text-slate-600 text-base md:text-lg">
            Real feedback from families who trusted Spandan Hrudayalaya during critical cardiac and surgical moments.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Real Patient Recovery Photo Spotlight */}
          <Reveal direction="left" className="lg:col-span-5">
            <div className="h-full bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-glass flex flex-col group">
              <div className="relative aspect-[4/3.3] overflow-hidden">
                <img
                  src="/assets/images/patient-recovery.jpg"
                  alt="Recovered cardiac patient and smiling family at Spandan Hrudayalaya Miraj"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-heal-600/90 backdrop-blur-md text-white font-display text-xs font-bold">
                  Successful Cardiac Recovery
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <blockquote className="text-slate-700 italic leading-relaxed mb-4">
                  &ldquo;When my father suffered sudden chest pain, reaching Spandan Hrudayalaya saved his life. Within minutes he was shifted to the Cath Lab. The doctors explained every step clearly, and the nursing sisters cared for him like family.&rdquo;
                </blockquote>
                <div>
                  <div className="font-display font-bold text-navy-900">Patil Family — Miraj / Sangli</div>
                  <div className="text-xs text-slate-500">Cardiac Intervention &amp; ICCU Recovery</div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Animated Framer Motion Carousel */}
          <Reveal
            direction="right"
            className="lg:col-span-7 flex flex-col justify-between gap-5"
          >
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="flex-1 flex flex-col justify-between gap-5"
            >
              <div className="relative flex-1 min-h-[290px]">
                <AnimatePresence mode="wait">
                  <motion.article
                    key={index}
                    initial={{ opacity: 0, x: 24, scale: 0.98 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -24, scale: 0.98 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full bg-white rounded-3xl p-8 md:p-9 border border-slate-200/80 shadow-sm flex flex-col justify-between gap-6"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-amber-500">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400" />
                        ))}
                      </div>
                      <Quote className="w-8 h-8 text-medical-100" />
                    </div>

                    <p className="text-lg md:text-xl font-medium text-navy-900 leading-relaxed">
                      &ldquo;{current.quote}&rdquo;
                    </p>

                    <div className="pt-5 border-t border-slate-100 flex items-center justify-between gap-3 flex-wrap">
                      <div>
                        <div className="font-display font-bold text-navy-900">{current.name}</div>
                        <div className="text-xs text-slate-500">{current.meta}</div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-medical-50 text-medical-700 text-xs font-semibold">
                        {current.tag}
                      </span>
                    </div>
                  </motion.article>
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  {TESTIMONIALS.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`Show testimonial ${i + 1}`}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        i === index ? 'w-8 bg-medical-600' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIndex((index - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                    className="w-11 h-11 rounded-full border border-slate-200 bg-white text-navy-900 grid place-items-center hover:bg-medical-600 hover:text-white hover:border-medical-600 transition"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIndex((index + 1) % TESTIMONIALS.length)}
                    className="w-11 h-11 rounded-full border border-slate-200 bg-white text-navy-900 grid place-items-center hover:bg-medical-600 hover:text-white hover:border-medical-600 transition"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
