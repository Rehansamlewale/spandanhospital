import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  Ambulance,
  ArrowRight,
  CalendarCheck,
  HeartHandshake,
  HeartPulse,
  Mail,
  MapPin,
  Phone,
  ShieldCheck
} from 'lucide-react';
import {
  DEPARTMENTS,
  DOCTORS,
  HOSPITAL_INFO,
  INFRASTRUCTURE_TABS,
  STATS
} from '../data/hospitalData';
import { AnimatedCounter, PageTransition, Reveal, TiltCard } from '../components/MotionPrimitives';
import TestimonialsSection from '../components/TestimonialsSection';

export default function HomePage({ onOpenAppointment }) {
  const [activeTab, setActiveTab] = useState(INFRASTRUCTURE_TABS[0].id);
  const currentTab = INFRASTRUCTURE_TABS.find((t) => t.id === activeTab) || INFRASTRUCTURE_TABS[0];

  const featuredDept = DEPARTMENTS.find((d) => d.featured);
  const previewDepts = DEPARTMENTS.filter((d) => !d.featured).slice(0, 7);
  const previewDoctors = DOCTORS.slice(0, 4);

  return (
    <PageTransition>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f3f9ff] via-[#e7f2fc] to-white pt-8 pb-20 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28">
        <div className="absolute inset-0 grid-pattern pointer-events-none" />
        {/* Animated Aurora Orbs */}
        <div className="absolute -top-24 right-[-8%] w-[320px] sm:w-[460px] h-[320px] sm:h-[460px] rounded-full bg-medical-500/15 blur-3xl animate-aurora pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-6%] w-[280px] sm:w-[380px] h-[280px] sm:h-[380px] rounded-full bg-pulse-500/10 blur-3xl animate-aurora pointer-events-none" />

        {/* Live Animated ECG SVG */}
        <svg
          className="absolute left-0 right-0 bottom-8 h-20 sm:h-24 w-full opacity-20 pointer-events-none"
          viewBox="0 0 1200 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            className="ecg-trace"
            d="M0 60 L190 60 L215 60 L230 35 L245 85 L265 15 L285 90 L300 60 L540 60 L565 60 L580 38 L595 82 L615 12 L635 88 L650 60 L900 60 L925 60 L940 35 L955 85 L975 15 L995 90 L1010 60 L1200 60"
            fill="none"
            stroke="#0e6ba8"
            strokeWidth="2.6"
          />
        </svg>

        <div className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <Reveal direction="left" className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pulse-50 border border-pulse-500/20 text-pulse-600 font-display text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-4 sm:mb-5">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pulse-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-pulse-600" />
              </span>
              Miraj &amp; Sangli&rsquo;s Cardiac &amp; Superspeciality Hub
            </span>

            <h1 className="text-[1.75rem] sm:text-5xl lg:text-[3.25rem] font-extrabold text-navy-900 leading-[1.14] sm:leading-[1.12] mb-3.5 sm:mb-5">
              Where Every{' '}
              <span className="bg-gradient-to-r from-pulse-600 to-rose-500 bg-clip-text text-transparent">
                Heartbeat
              </span>{' '}
              Matters.
              <br />
              Leading Care in{' '}
              <span className="bg-gradient-to-r from-medical-600 to-heal-600 bg-clip-text text-transparent">
                Miraj
              </span>
            </h1>

            <p className="text-slate-600 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl mb-6 sm:mb-7">
              Spandan Hrudayalaya &amp; Superspeciality Hospital unites a Digital Flat-Panel Cath Lab, 24×7 Critical Cardiac ICU, and 12+ clinical specialties on Sangli–Miraj Road—delivering rapid, ethical healing for every family.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 mb-7 sm:mb-8">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onOpenAppointment()}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-full bg-gradient-to-r from-medical-600 to-navy-800 text-white font-display text-sm sm:text-[15px] font-semibold shadow-glow hover:brightness-105 transition whitespace-nowrap btn-shimmer"
              >
                <CalendarCheck className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                Book OPD Appointment
              </motion.button>
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} className="w-full sm:w-auto">
                <Link
                  to="/departments"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full border-2 border-medical-600/80 bg-white/80 text-medical-700 font-display text-sm sm:text-[15px] font-semibold hover:bg-medical-50 transition whitespace-nowrap"
                >
                  Explore Departments
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              </motion.div>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-3 max-w-xl">
              {[
                { title: '24×7 Cath Lab', sub: 'Primary PTCA' },
                { title: 'Cashless Care', sub: 'MJPJAY & TPAs' },
                { title: '9-Storey Hub', sub: '12+ Specialties' }
              ].map((pill) => (
                <div
                  key={pill.title}
                  className="bg-white/90 backdrop-blur-sm border border-navy-900/10 rounded-xl sm:rounded-2xl px-2.5 py-2.5 sm:px-4 sm:py-3 shadow-sm"
                >
                  <div className="font-display font-bold text-navy-900 text-xs sm:text-sm leading-tight">{pill.title}</div>
                  <div className="text-[10px] sm:text-xs text-slate-500 mt-0.5">{pill.sub}</div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Hero Building Visual with Floating Cards */}
          <Reveal direction="right" delay={120} className="lg:col-span-6 relative">
            <div className="hidden sm:flex items-center gap-3 absolute -top-5 right-3 z-20 bg-white/95 backdrop-blur-md border border-slate-200/80 rounded-2xl px-4 py-3 shadow-glass animate-float-slow">
              <div className="w-10 h-10 rounded-xl bg-pulse-50 text-pulse-600 grid place-items-center shrink-0">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display font-bold text-sm text-navy-900 whitespace-nowrap">24×7 Cardiac Emergency</div>
                <div className="text-xs text-slate-500 whitespace-nowrap">Rapid Door-to-Balloon Care</div>
              </div>
            </div>

            <div className="relative rounded-2xl sm:rounded-[28px] overflow-hidden border-4 sm:border-[5px] border-white shadow-glass aspect-[4/3] bg-navy-900 group">
              <img
                src="/assets/images/hospital-building.jpg"
                alt="Spandan Hrudayalaya and Superspeciality Hospital 9-storey building in Miraj"
                className="w-full h-full object-cover object-top scale-[1.03] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/15 to-transparent" />
              <div className="absolute inset-x-4 sm:inset-x-5 bottom-4 sm:bottom-5 flex items-end justify-between gap-3 text-white">
                <div className="min-w-0">
                  <h4 className="text-white font-bold text-sm sm:text-lg leading-tight">Spandan Hrudayalaya Campus</h4>
                  <p className="text-[11px] sm:text-xs text-white/80 truncate">{HOSPITAL_INFO.shortAddress}</p>
                </div>
                <Link
                  to="/contact#location-map"
                  className="px-3.5 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/35 text-white text-xs font-display font-semibold hover:bg-white/30 active:scale-95 transition shrink-0 whitespace-nowrap"
                >
                  View Map
                </Link>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-3 absolute bottom-20 -left-4 lg:-left-6 z-20 bg-white/95 backdrop-blur-md border border-slate-200/80 rounded-2xl px-4 py-3 shadow-glass animate-float-slow">
              <div className="w-10 h-10 rounded-xl bg-heal-50 text-heal-600 grid place-items-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display font-bold text-sm text-navy-900 whitespace-nowrap">NABH-Aligned Safety</div>
                <div className="text-xs text-slate-500 whitespace-nowrap">Dedicated 1:3 ICU Nursing</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* QUICK ACTION STRIP */}
      <section className="relative z-20 -mt-8 sm:-mt-12 px-4">
        <Reveal className="max-w-[1260px] mx-auto bg-white rounded-2xl sm:rounded-3xl shadow-glass border border-slate-200/80 overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
          <a
            href={`tel:${HOSPITAL_INFO.emergencyPhone.replace(/\s+/g, '')}`}
            className="p-5 sm:p-6 flex items-start gap-4 bg-gradient-to-br from-pulse-600 to-rose-700 text-white hover:brightness-105 active:scale-[0.99] transition"
          >
            <div className="w-12 h-12 rounded-2xl bg-white/20 grid place-items-center shrink-0">
              <Ambulance className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white text-base mb-1">24×7 Cardiac Ambulance</h4>
              <p className="text-xs text-white/90 leading-relaxed">
                Immediate emergency response: {HOSPITAL_INFO.emergencyPhone}
              </p>
            </div>
          </a>

          <button
            type="button"
            onClick={() => onOpenAppointment()}
            className="p-6 flex items-start gap-4 text-left hover:bg-medical-50 transition"
          >
            <div className="w-12 h-12 rounded-2xl bg-medical-100 text-medical-700 grid place-items-center shrink-0">
              <CalendarCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-navy-900 text-base mb-1">Book Specialist OPD</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Consult Cardiologists, Surgeons &amp; Physicians quickly
              </p>
            </div>
          </button>

          <Link to="/facilities#schemes" className="p-6 flex items-start gap-4 hover:bg-medical-50 transition">
            <div className="w-12 h-12 rounded-2xl bg-medical-100 text-medical-700 grid place-items-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-navy-900 text-base mb-1">Cashless Schemes &amp; TPA</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                MJPJAY, PM-JAY, ESIC &amp; major private insurers
              </p>
            </div>
          </Link>

          <Link to="/facilities#packages" className="p-6 flex items-start gap-4 hover:bg-medical-50 transition">
            <div className="w-12 h-12 rounded-2xl bg-medical-100 text-medical-700 grid place-items-center shrink-0">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-navy-900 text-base mb-1">Heart Health Checkups</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Preventive ECG, 2D Echo, Lipid &amp; Executive packages
              </p>
            </div>
          </Link>
        </Reveal>
      </section>

      {/* IMPACT STATS BAND */}
      <section className="py-20 mt-10 bg-gradient-to-br from-navy-950 via-navy-900 to-[#0e4472] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-sky-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-[1240px] mx-auto px-4 relative z-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-4 py-1 rounded-full bg-white/10 border border-white/15 text-sky-300 font-display text-xs font-bold uppercase tracking-wider mb-3">
              Trusted Clinical Milestones
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
              Your Good Health Is Our Greatest Achievement
            </h2>
            <p className="text-white/75 text-base">
              Serving Sangli, Miraj, Kolhapur, and North Karnataka with evidence-based cardiac interventions and round-the-clock care.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((stat, idx) => (
              <Reveal key={stat.label} delay={idx * 90}>
                <motion.div
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="h-full rounded-3xl bg-white/10 border border-white/15 backdrop-blur-md p-7 hover:bg-white/15 transition"
                >
                  <div className="font-display font-extrabold text-4xl text-sky-300 mb-2">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="font-display font-bold text-white text-lg mb-1">{stat.label}</div>
                  <p className="text-xs text-white/70 leading-relaxed">{stat.desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CENTRES OF EXCELLENCE (BENTO + 3D TILT) */}
      <section className="py-20 bg-white">
        <div className="max-w-[1240px] mx-auto px-4">
          <Reveal className="max-w-2xl mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-medical-100 text-medical-700 font-display text-xs font-bold uppercase tracking-wider mb-3">
              Centres of Excellence
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900 mb-3">
              Comprehensive Superspeciality Care Under One Roof
            </h2>
            <p className="text-slate-600 text-base">
              From life-saving interventional cardiology to minimally invasive surgeries, our teams collaborate seamlessly for safer recoveries.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredDept && (
              <Reveal className="sm:col-span-2">
                <TiltCard className="h-full rounded-3xl border border-medical-600/20 bg-gradient-to-br from-[#f8fbff] to-[#eaf4fd] p-5 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-center shadow-sm">
                  <div className="md:col-span-7 relative z-10">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-pulse-50 text-pulse-600 grid place-items-center mb-3.5 sm:mb-4">
                      <HeartPulse className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-navy-900 mb-2">{featuredDept.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">{featuredDept.summary}</p>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-5">
                      {featuredDept.tags.map((t) => (
                        <span key={t} className="px-2.5 sm:px-3 py-1 rounded-full bg-white text-slate-700 text-[11px] sm:text-xs font-semibold shadow-sm">
                          {t}
                        </span>
                      ))}
                    </div>
                    <Link
                      to="/departments#cardiology"
                      className="inline-flex items-center gap-1.5 font-display font-bold text-xs sm:text-sm text-medical-700 hover:gap-2.5 transition-all"
                    >
                      Explore Heart Institute <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                  <div className="md:col-span-5 h-52 md:h-full rounded-2xl overflow-hidden shadow-md">
                    <img
                      src={featuredDept.image}
                      alt={featuredDept.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </TiltCard>
              </Reveal>
            )}

            {previewDepts.map((dept, i) => (
              <Reveal key={dept.id} delay={i * 60}>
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
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-3 relative z-10">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-navy-900 mb-1.5">{dept.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{dept.summary}</p>
                    </div>
                    <div className="pt-1">
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {dept.tags.map((t) => (
                          <span key={t} className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-semibold">
                            {t}
                          </span>
                        ))}
                      </div>
                      <Link
                        to={`/departments#${dept.id}`}
                        className="inline-flex items-center gap-1.5 font-display font-bold text-xs sm:text-sm text-medical-600 hover:gap-2.5 transition-all"
                      >
                        Learn More <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/departments"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full border-2 border-medical-600 text-medical-700 font-display text-sm sm:text-base font-semibold hover:bg-medical-50 active:scale-95 transition whitespace-nowrap"
            >
              View All 21 Specialties
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>
        </div>
      </section>

      {/* INTERACTIVE INFRASTRUCTURE SHOWCASE */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-[1240px] mx-auto px-4">
          <Reveal className="max-w-2xl mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-heal-50 text-heal-600 font-display text-xs font-bold uppercase tracking-wider mb-3">
              World-Class Infrastructure
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900 mb-3">
              Designed Around Safety, Precision &amp; Comfort
            </h2>
            <p className="text-slate-600 text-base">
              Explore the clinical technology and healing spaces inside our Sangli–Miraj Road superspeciality campus.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 flex flex-col gap-3">
              {INFRASTRUCTURE_TABS.map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`text-left p-5 rounded-2xl border-2 transition-all flex items-start gap-4 ${
                      isActive
                        ? 'border-medical-600 bg-white shadow-md'
                        : 'border-slate-200 bg-white/70 hover:border-medical-500/50 hover:bg-white'
                    }`}
                  >
                    <span
                      className={`w-9 h-9 rounded-xl font-display font-bold text-sm grid place-items-center shrink-0 transition ${
                        isActive ? 'bg-medical-600 text-white' : 'bg-slate-100 text-navy-900'
                      }`}
                    >
                      {tab.num}
                    </span>
                    <div>
                      <h4 className="font-bold text-navy-900 mb-1">{tab.title}</h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{tab.short}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <div className="relative rounded-3xl overflow-hidden shadow-glass aspect-[16/11] bg-navy-950 border-4 border-white">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTab.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <img
                      src={currentTab.image}
                      alt={currentTab.captionTitle}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
                    <div className="absolute inset-x-7 bottom-6 text-white">
                      <h3 className="text-white text-xl md:text-2xl font-bold mb-1">
                        {currentTab.captionTitle}
                      </h3>
                      <p className="text-sm text-white/85 max-w-lg">{currentTab.captionDesc}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SPECIALISTS PREVIEW */}
      <section className="py-20 bg-white">
        <div className="max-w-[1240px] mx-auto px-4">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-medical-100 text-medical-700 font-display text-xs font-bold uppercase tracking-wider mb-3">
              Our Medical Panel
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900 mb-3">
              Experienced Consultants You Can Trust
            </h2>
            <p className="text-slate-600">
              Dedicated resident and visiting specialists committed to clear counseling, accurate diagnosis, and ethical treatment.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {previewDoctors.map((doc, idx) => (
              <Reveal key={doc.name} delay={idx * 70}>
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
                  <div className="mt-auto pt-3 border-t border-slate-100 flex flex-col gap-2.5">
                    <span className="text-xs text-slate-500">{doc.timing}</span>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenAppointment(
                          doc.deptSelect,
                          doc.name.startsWith('Dr.') ? doc.name : ''
                        )
                      }
                      className="w-full py-2.5 rounded-full border border-medical-600 text-medical-700 font-display text-xs font-bold hover:bg-medical-600 hover:text-white transition"
                    >
                      Book Consultation
                    </button>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/doctors"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-gradient-to-r from-medical-600 to-navy-800 text-white font-display text-sm sm:text-base font-semibold shadow-glow hover:-translate-y-0.5 active:scale-95 transition whitespace-nowrap btn-shimmer"
            >
              View Full Doctor Directory
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS & PATIENT RECOVERY */}
      <TestimonialsSection />

      {/* LOCATION & GOOGLE MAP SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-[1240px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <Reveal direction="left" className="lg:col-span-5">
            <div className="h-full bg-white border border-slate-200 rounded-3xl p-8 shadow-sm flex flex-col justify-between">
              <div>
                <span className="inline-block px-3.5 py-1 rounded-full bg-medical-100 text-medical-700 font-display text-xs font-bold uppercase tracking-wider mb-3">
                  Visit Our Hospital
                </span>
                <h2 className="text-3xl font-extrabold text-navy-900 mb-3">
                  Easy Access on Sangli–Miraj Road
                </h2>
                <p className="text-sm text-slate-600 mb-6">
                  Strategically located in Chandanwadi, Miraj for rapid ambulance transit across Sangli, Miraj Junction, and neighboring talukas.
                </p>

                <div className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-medical-100 text-medical-700 grid place-items-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-display font-bold text-sm text-navy-900">Hospital Address</div>
                      <p className="text-xs sm:text-sm text-slate-600">{HOSPITAL_INFO.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-medical-100 text-medical-700 grid place-items-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-display font-bold text-sm text-navy-900">24×7 Helplines</div>
                      <p className="text-xs sm:text-sm text-slate-600">
                        {HOSPITAL_INFO.emergencyPhone} &bull; {HOSPITAL_INFO.opdPhone}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-medical-100 text-medical-700 grid place-items-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-display font-bold text-sm text-navy-900">Schemes &amp; General Desk</div>
                      <p className="text-xs sm:text-sm text-slate-600 break-all">{HOSPITAL_INFO.email}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 mt-7">
                <a
                  href={HOSPITAL_INFO.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 min-h-[44px] rounded-full bg-medical-600 text-white font-display text-xs sm:text-sm font-bold hover:bg-medical-700 active:scale-95 transition whitespace-nowrap"
                >
                  Open in Google Maps
                </a>
                <Link
                  to="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 min-h-[44px] rounded-full border border-medical-600 text-medical-700 font-display text-xs sm:text-sm font-bold hover:bg-medical-50 active:scale-95 transition whitespace-nowrap"
                >
                  Send Inquiry
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" className="lg:col-span-7">
            <div className="h-full min-h-[390px] rounded-3xl overflow-hidden border border-slate-200 shadow-md bg-slate-100">
              <iframe
                title="Spandan Hrudayalaya Miraj Map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={HOSPITAL_INFO.mapEmbedUrl}
                className="w-full h-full min-h-[390px] border-0"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="pb-20 px-4">
        <Reveal direction="scale" className="max-w-[1240px] mx-auto">
          <div className="rounded-3xl bg-gradient-to-r from-navy-900 via-navy-800 to-medical-700 p-8 md:p-14 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-glass">
            <div>
              <h2 className="text-2xl md:text-4xl font-extrabold text-white mb-2">
                Need an Urgent Consultation or Second Opinion?
              </h2>
              <p className="text-white/85 max-w-xl">
                Schedule your OPD visit online or contact our 24×7 emergency desk—zero wait time for critical cardiac evaluations.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 shrink-0 w-full lg:w-auto">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onOpenAppointment()}
                className="w-full sm:w-auto px-6 py-3.5 min-h-[48px] rounded-full bg-white text-navy-900 font-display font-bold hover:bg-medical-50 transition shadow-md whitespace-nowrap"
              >
                Book Appointment Now
              </motion.button>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href={`tel:${HOSPITAL_INFO.emergencyPhone.replace(/\s+/g, '')}`}
                className="w-full sm:w-auto text-center px-6 py-3.5 min-h-[48px] flex items-center justify-center rounded-full bg-white/15 border border-white/30 text-white font-display font-bold hover:bg-white/25 transition whitespace-nowrap"
              >
                Call {HOSPITAL_INFO.emergencyPhone}
              </motion.a>
            </div>
          </div>
        </Reveal>
      </section>
    </PageTransition>
  );
}
