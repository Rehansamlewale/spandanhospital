import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarCheck, Search } from 'lucide-react';
import { DOCTORS } from '../data/hospitalData';
import { PageTransition, Reveal, TiltCard } from '../components/MotionPrimitives';

const FILTERS = [
  { id: 'all', label: 'All Consultants' },
  { id: 'cardiology', label: 'Cardiology & ICU' },
  { id: 'surgical', label: 'Surgery & Ortho' },
  { id: 'allied', label: 'ENT, Neuro & Allied' }
];

export default function DoctorsPage({ onOpenAppointment }) {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DOCTORS.filter((d) => {
      const matchCat = filter === 'all' || d.category === filter;
      const matchQ =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.qual.toLowerCase().includes(q) ||
        d.role.toLowerCase().includes(q) ||
        d.badge.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [filter, query]);

  return (
    <PageTransition>
      <section className="bg-gradient-to-br from-navy-950 via-navy-900 to-[#0e4a7b] text-white py-16 md:py-20">
        <div className="max-w-[1240px] mx-auto px-4">
          <Reveal className="max-w-3xl">
            <div className="text-xs font-medium text-white/70 mb-3 flex items-center gap-2">
              <Link to="/" className="hover:text-white">Home</Link>
              <span>/</span>
              <span>Our Doctors</span>
            </div>
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
              Medical Panel &amp; Specialist Consultants
            </h1>
            <p className="text-white/80 text-base md:text-lg">
              Resident and visiting specialists offering compassionate OPD consultations, emergency interventions, and multidisciplinary surgical care.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 bg-slate-50 min-h-[60vh]">
        <div className="max-w-[1240px] mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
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
                        layoutId="docFilterPill"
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
                placeholder="Search doctor or specialty..."
                className="w-full pl-11 pr-4 py-2.5 rounded-full border border-slate-200 bg-white focus:border-medical-600 focus:ring-4 focus:ring-medical-100 outline-none transition text-sm"
              />
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((doc) => (
                <motion.div
                  layout
                  key={doc.name}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <TiltCard className="h-full rounded-3xl border border-slate-200 bg-white p-6 flex flex-col gap-3.5 shadow-sm">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-medical-100 to-sky-100 text-navy-900 font-display font-extrabold text-xl grid place-items-center">
                      {doc.initials}
                    </div>
                    <span className="self-start px-3 py-1 rounded-full bg-heal-50 text-heal-600 text-xs font-bold">
                      {doc.badge}
                    </span>
                    <div>
                      <h3 className="font-bold text-lg text-navy-900 mb-0.5">{doc.name}</h3>
                      <div className="text-xs font-semibold text-medical-600 mb-2">{doc.qual}</div>
                      <p className="text-xs sm:text-sm text-slate-600">{doc.role}</p>
                    </div>
                    <div className="mt-auto pt-3 border-t border-slate-100 flex flex-col gap-1.5 text-xs text-slate-500">
                      <span>{doc.timing}</span>
                      <span className="font-semibold text-navy-900/75">{doc.availability}</span>
                      <button
                        type="button"
                        onClick={() =>
                          onOpenAppointment(
                            doc.deptSelect,
                            doc.name.startsWith('Dr.') ? doc.name : ''
                          )
                        }
                        className="mt-2 w-full py-2.5 rounded-full bg-gradient-to-r from-medical-600 to-navy-800 text-white font-display font-bold shadow-sm hover:shadow-glow transition btn-shimmer"
                      >
                        Book Appointment
                      </button>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-14 text-slate-500">
              No matching consultants found. Please try clearing the search or book via our{' '}
              <button
                type="button"
                onClick={() => onOpenAppointment()}
                className="text-medical-600 font-bold underline"
              >
                OPD Appointment Desk
              </button>
              .
            </div>
          )}

          <Reveal className="mt-12 rounded-3xl bg-medical-50 border border-medical-600/20 p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-xl text-navy-900 mb-1">Need Exact Today&rsquo;s OPD Timings?</h3>
              <p className="text-sm text-slate-600">
                Consultant availability may adjust during emergency Cath Lab procedures. Request your preferred slot online for confirmation.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenAppointment()}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-medical-600 text-white font-display text-sm font-bold hover:bg-medical-700 transition shrink-0 whitespace-nowrap"
            >
              <CalendarCheck className="w-4 h-4" />
              Request OPD Slot
            </button>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
