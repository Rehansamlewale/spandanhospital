import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarCheck, ChevronRight, HeartPulse, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/departments', label: 'Departments' },
  { to: '/doctors', label: 'Doctors' },
  { to: '/facilities', label: 'Facilities' },
  { to: '/contact', label: 'Contact' }
];

export default function Navbar({ onOpenAppointment }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Top Helpline Utility Bar */}
      <div className="hidden md:block bg-navy-950 text-white/85 text-xs border-b border-white/10">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <a
              href={`tel:${HOSPITAL_INFO.emergencyPhone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pulse-600/20 border border-pulse-500/40 text-rose-200 font-semibold hover:bg-pulse-600/30 transition whitespace-nowrap"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pulse-500 opacity-80" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-pulse-500" />
              </span>
              24×7 Emergency: {HOSPITAL_INFO.emergencyPhone}
            </a>
            <a
              href={`tel:${HOSPITAL_INFO.opdPhone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 hover:text-sky-300 transition whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" />
              OPD: {HOSPITAL_INFO.opdPhone}
            </a>
          </div>
          <div className="flex items-center gap-4 min-w-0">
            <a
              href={`mailto:${HOSPITAL_INFO.email}`}
              className="hidden lg:inline-flex items-center gap-1.5 hover:text-sky-300 transition whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" />
              {HOSPITAL_INFO.email}
            </a>
            <Link
              to="/contact#location-map"
              className="inline-flex items-center gap-1.5 hover:text-sky-300 transition whitespace-nowrap"
            >
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              {HOSPITAL_INFO.shortAddress}
            </Link>
          </div>
        </div>
      </div>

      {/* Main Glassmorphic Sticky Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 border-b ${
          scrolled
            ? 'glass-panel border-navy-900/10 shadow-glass'
            : 'bg-white/92 backdrop-blur-md border-slate-200/80'
        }`}
      >
        <div className="max-w-[1260px] mx-auto px-3.5 sm:px-6 h-[70px] sm:h-[76px] flex items-center justify-between gap-3">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0 min-w-0">
            <motion.div
              whileHover={{ scale: 1.06, rotate: -3 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-navy-900 to-medical-600 text-white grid place-items-center shadow-glow shrink-0"
            >
              <HeartPulse className="w-5 h-5 sm:w-6 sm:h-6" />
            </motion.div>
            <div className="min-w-0">
              <div className="font-display font-extrabold text-[15px] sm:text-lg leading-tight text-navy-900 whitespace-nowrap">
                Spandan <span className="text-pulse-600">Hrudayalaya</span>
              </div>
              <div className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500 whitespace-nowrap">
                Superspeciality Hospital, Miraj
              </div>
            </div>
          </Link>

          {/* Desktop Single-Line Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 shrink-0" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative px-3 xl:px-3.5 py-2 rounded-full font-display text-[13.5px] xl:text-sm font-semibold whitespace-nowrap transition-colors ${
                    isActive ? 'text-medical-700' : 'text-slate-700 hover:text-medical-600'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-medical-100 -z-10"
                      />
                    )}
                    {item.label}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Actions + Responsive Menu Button */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/contact#location-map"
              className="hidden 2xl:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-medical-600/80 text-medical-700 font-display text-sm font-semibold hover:bg-medical-50 active:scale-95 transition whitespace-nowrap"
            >
              <MapPin className="w-4 h-4" />
              Location
            </Link>

            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onOpenAppointment()}
              className="hidden sm:inline-flex items-center gap-2 px-4 lg:px-5 py-2.5 rounded-full bg-gradient-to-r from-medical-600 to-navy-800 text-white font-display text-[13.5px] lg:text-sm font-semibold shadow-glow hover:brightness-105 transition whitespace-nowrap btn-shimmer"
            >
              <CalendarCheck className="w-4 h-4 shrink-0" />
              Book Appointment
            </motion.button>

            {/* Enhanced Responsive Menu Button */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center gap-2 h-11 px-3.5 rounded-xl border border-slate-200 bg-white text-navy-900 font-display font-semibold text-xs sm:text-sm shadow-sm hover:border-medical-500 hover:bg-medical-50 transition"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <X className="w-5 h-5 text-pulse-600" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Menu className="w-5 h-5 text-medical-700" />
                  </motion.span>
                )}
              </AnimatePresence>
              <span>Menu</span>
            </motion.button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] lg:hidden"
          >
            <div
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 330, damping: 32 }}
              className="absolute top-0 right-0 h-full w-[min(88vw,360px)] bg-white p-5 sm:p-6 flex flex-col justify-between shadow-2xl overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-navy-900 to-medical-600 text-white grid place-items-center">
                      <HeartPulse className="w-5 h-5" />
                    </div>
                    <span className="font-display font-extrabold text-base text-navy-900">
                      Spandan <span className="text-pulse-600">Hrudayalaya</span>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="w-10 h-10 rounded-full border border-slate-200 grid place-items-center text-slate-700 active:scale-95 transition"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="flex flex-col gap-1.5">
                  {NAV_ITEMS.map((item, i) => (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        className={({ isActive }) =>
                          `flex items-center justify-between px-4 py-3.5 rounded-2xl font-display font-semibold text-[15px] transition active:scale-[0.98] ${
                            isActive
                              ? 'bg-medical-100 text-medical-700'
                              : 'text-slate-700 hover:bg-slate-100'
                          }`
                        }
                      >
                        <span>{item.label}</span>
                        <ChevronRight className="w-4 h-4 opacity-50" />
                      </NavLink>
                    </motion.div>
                  ))}
                </nav>
              </div>

              <div className="pt-5 mt-5 border-t border-slate-200 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAppointment();
                  }}
                  className="w-full py-3.5 px-5 rounded-full bg-gradient-to-r from-medical-600 to-navy-800 text-white font-display font-semibold text-sm shadow-glow active:scale-[0.98] transition flex items-center justify-center gap-2"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Book Appointment
                </button>
                <a
                  href={`tel:${HOSPITAL_INFO.emergencyPhone.replace(/\s+/g, '')}`}
                  className="w-full py-3.5 px-5 rounded-full bg-gradient-to-r from-pulse-600 to-rose-700 text-white font-display font-semibold text-sm text-center shadow-pulseGlow active:scale-[0.98] transition flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  Emergency: {HOSPITAL_INFO.emergencyPhone}
                </a>
                <p className="text-[11px] text-center text-slate-500 pt-1">
                  {HOSPITAL_INFO.shortAddress}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
