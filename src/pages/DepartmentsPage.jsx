import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search } from 'lucide-react';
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
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      setFilter('all');
      setQuery('');
      const targetId = location.hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 260);
      return () => clearTimeout(timer);
    }
  }, [location.hash]);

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
      <section className="bg-gradient-to-br from-navy-950 via-navy-900 to-[#0e4a7b] text-white py-12 sm:py-16 md:py-20 relative overflow-hidden">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 relative z-10">
          <Reveal className="max-w-3xl">
            <div className="text-xs font-medium text-white/70 mb-3 flex items-center gap-2">
              <Link to="/" className="hover:text-white">Home</Link>
              <span>/</span>
              <span>Departments</span>
            </div>
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white mb-3 sm:mb-4">
              Centres of Excellence &amp; Clinical Specialties
            </h1>
            <p className="text-white/80 text-sm sm:text-base md:text-lg">
              21 integrated cardiac, medical, surgical, and diagnostic departments delivered by experienced specialists using modern hospital infrastructure.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-slate-50 min-h-[60vh]">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6">
          {/* Interactive Animated Filter Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 sm:mb-10">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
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
                        className="absolute inset-0 rounded-full bg-medical-600 shadow-glow"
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

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
                    className="sm:col-span-2"
                  >
                    <TiltCard className="h-full rounded-3xl border border-medical-600/20 bg-gradient-to-br from-[#f8fbff] to-[#e9f4fd] p-5 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-center shadow-sm">
                      <div className="md:col-span-7 relative z-10">
                        <span className="inline-block px-3 py-1 rounded-full bg-pulse-50 text-pulse-600 font-display text-[11px] sm:text-xs font-bold uppercase mb-3">
                          {dept.badge}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-bold text-navy-900 mb-2">{dept.title}</h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">{dept.summary}</p>
                        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-5">
                          {dept.tags.map((t) => (
                            <span key={t} className="px-2.5 sm:px-3 py-1 rounded-full bg-white text-slate-700 text-[11px] sm:text-xs font-semibold shadow-sm">
                              {t}
                            </span>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => onOpenAppointment(dept.deptSelect, dept.doctor)}
                          className="w-full sm:w-auto px-5 py-2.5 min-h-[42px] rounded-full bg-gradient-to-r from-medical-600 to-navy-800 text-white font-display text-xs sm:text-sm font-bold shadow-glow active:scale-95 transition btn-shimmer"
                        >
                          Book Cardiology OPD
                        </button>
                      </div>
                      <div className="md:col-span-5 h-52 md:h-full rounded-2xl overflow-hidden shadow-md">
                        <img src={dept.image} alt={dept.title} className="w-full h-full object-cover" />
                      </div>
                    </TiltCard>
                  </motion.div>
                ) : (
                  <motion.div
                    layout
                    key={dept.id}
                    id={dept.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                  >
                    <TiltCard className="h-full rounded-3xl border border-slate-200 bg-white overflow-hidden flex flex-col shadow-sm hover:shadow-md transition group">
                      <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                        <img
                          src={dept.image}
                          alt={dept.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/35 via-transparent to-transparent" />
                      </div>
                      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4 relative z-10">
                        <div>
                          <h3 className="text-lg sm:text-xl font-bold text-navy-900 mb-1.5">{dept.title}</h3>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{dept.summary}</p>
                        </div>
                        <div className="pt-1">
                          <div className="flex flex-wrap gap-1.5 mb-3.5">
                            {dept.tags.map((t) => (
                              <span key={t} className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-semibold">
                                {t}
                              </span>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => onOpenAppointment(dept.deptSelect, dept.doctor)}
                            className="inline-flex items-center gap-1.5 font-display font-bold text-xs sm:text-sm text-medical-600 hover:gap-2.5 transition-all"
                          >
                            Book Consultation <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </TiltCard>
                  </motion.div>
                )
              )}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-slate-500 text-sm">
              No matching departments found. Try clearing your filter or search query.
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
