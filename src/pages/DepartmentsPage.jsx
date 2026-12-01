import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, HeartPulse, Search, Stethoscope } from 'lucide-react';
import { DEPARTMENTS } from '../data/hospitalData';
import { PageTransition, Reveal, TiltCard } from '../components/MotionPrimitives';

const FILTERS = [
  { id: 'all', label: 'All Specialties' },
  { id: 'cardiac', label: 'Cardiac Sciences' },
  { id: 'surgical', label: 'Surgical' },
  { id: 'medical', label: 'Medical & ICU' },
  { id: 'diagnostics', label: 'Diagnostics & Rehab' }
];

export default function DepartmentsPage({ onOpenAppointment }) {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEPARTMENTS.filter((d) => {
      const matchCat = filter === 'all' || d.category === filter;
      const matchQuery =
        !q ||
        d.title.toLowerCase().includes(q) ||
        d.summary.toLowerCase().includes(q) ||
        d.tags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [filter, query]);

  return (
    <PageTransition>
      <section className="bg-gradient-to-br from-navy-950 via-navy-900 to-[#0e4a7b] text-white py-16 md:py-20 relative overflow-hidden">
        <div className="max-w-[1240px] mx-auto px-4 relative z-10">
          <Reveal className="max-w-3xl">
            <div className="text-xs font-medium text-white/70 mb-3 flex items-center gap-2">
              <Link to="/" className="hover:text-white">Home</Link>
              <span>/</span>
              <span>Departments</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
              Centres of Excellence &amp; Clinical Specialties
            </h1>
            <p className="text-white/80 text-base md:text-lg">
              Integrated cardiac, medical, surgical, and diagnostic care delivered by experienced specialists using modern hospital infrastructure.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 bg-slate-50 min-h-[60vh]">
        <div className="max-w-[1240px] mx-auto px-4">
          {/* Interactive Animated Filter Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
              {FILTERS.map((f) => {
                const active = f.id === filter;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilter(f.id)}
                    className={`relative px-4 py-2.5 min-h-[42px] rounded-full font-display text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 active:scale-95 transition ${
                      active ? 'text-white' : 'bg-white border border-slate-200 text-slate-700 hover:border-medical-500'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="deptFilterPill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-medical-600 shadow-glow -z-0"
                      />
                    )}
                    <span className="relative z-10">{f.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search department or procedure..."
                className="w-full pl-11 pr-4 py-2.5 rounded-full border border-slate-200 bg-white focus:border-medical-600 focus:ring-4 focus:ring-medical-100 outline-none transition text-sm"
              />
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((dept) =>
                dept.featured ? (
                  <motion.div
                    layout
                    key={dept.id}
                    id={dept.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="md:col-span-2"
                  >
                    <TiltCard className="h-full rounded-3xl border border-medical-600/20 bg-gradient-to-br from-[#f8fbff] to-[#e9f4fd] p-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-center shadow-sm">
                      <div className="md:col-span-7 relative z-10">
                        <span className="inline-block px-3 py-1 rounded-full bg-pulse-50 text-pulse-600 font-display text-xs font-bold uppercase mb-3">
                          {dept.badge}
                        </span>
                        <h3 className="text-2xl font-bold text-navy-900 mb-2">{dept.title}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed mb-4">{dept.summary}</p>
                        <div className="flex flex-wrap gap-2 mb-5">
                          {dept.tags.map((t) => (
                            <span key={t} className="px-3 py-1 rounded-full bg-white text-slate-700 text-xs font-semibold shadow-sm">
                              {t}
                            </span>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => onOpenAppointment(dept.deptSelect, dept.doctor)}
                          className="px-5 py-2.5 rounded-full bg-gradient-to-r from-medical-600 to-navy-800 text-white font-display text-xs font-bold shadow-glow btn-shimmer"
                        >
                          Book Cardiology OPD
                        </button>
                      </div>
                      <div className="md:col-span-5 h-56 md:h-full rounded-2xl overflow-hidden shadow-md">
                        <img src={dept.image} alt={dept.title} className="w-full h-full object-cover" />
                      </div>
                    </TiltCard>
                  </motion.div>
                ) : (
                  <motion.div
                    layout
                    key={dept.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                  >
                    <TiltCard className="h-full rounded-3xl border border-slate-200 bg-white p-7 flex flex-col justify-between gap-4 shadow-sm">
                      <div className="relative z-10">
                        <div className="w-12 h-12 rounded-2xl bg-medical-100 text-medical-700 grid place-items-center mb-4">
                          {dept.category === 'cardiac' ? <HeartPulse className="w-6 h-6" /> : <Stethoscope className="w-6 h-6" />}
                        </div>
                        <h3 className="text-xl font-bold text-navy-900 mb-2">{dept.title}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{dept.summary}</p>
                      </div>
                      <div className="relative z-10 pt-2">
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {dept.tags.map((t) => (
                            <span key={t} className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                              {t}
                            </span>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => onOpenAppointment(dept.deptSelect, dept.doctor)}
                          className="inline-flex items-center gap-1.5 font-display font-bold text-sm text-medical-600 hover:gap-2.5 transition-all"
                        >
                          Book Consultation <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </TiltCard>
                  </motion.div>
                )
              )}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-slate-500">
              No matching departments found. Try clearing your filter or search query.
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
