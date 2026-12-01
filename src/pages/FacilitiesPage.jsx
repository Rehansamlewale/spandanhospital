import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Phone } from 'lucide-react';
import { HEALTH_PACKAGES, HOSPITAL_INFO, SCHEMES } from '../data/hospitalData';
import { PageTransition, Reveal, TiltCard } from '../components/MotionPrimitives';
import TestimonialsSection from '../components/TestimonialsSection';

export default function FacilitiesPage({ onOpenAppointment }) {
  return (
    <PageTransition>
      <section className="bg-gradient-to-br from-navy-950 via-navy-900 to-[#0e4a7b] text-white py-16 md:py-20">
        <div className="max-w-[1240px] mx-auto px-4">
          <Reveal className="max-w-3xl">
            <div className="text-xs font-medium text-white/70 mb-3 flex items-center gap-2">
              <Link to="/" className="hover:text-white">Home</Link>
              <span>/</span>
              <span>Facilities &amp; Care</span>
            </div>
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
              Clinical Facilities, Health Packages &amp; Cashless Schemes
            </h1>
            <p className="text-white/80 text-base md:text-lg">
              From our Digital Flat-Panel Cath Lab and 24×7 ICCU to preventive heart checkups and hassle-free MJPJAY / TPA support.
            </p>
          </Reveal>
        </div>
      </section>

      {/* INFRASTRUCTURE PHOTO GALLERY */}
      <section className="py-20 bg-white">
        <div className="max-w-[1240px] mx-auto px-4">
          <Reveal className="max-w-2xl mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-medical-100 text-medical-700 font-display text-xs font-bold uppercase tracking-wider mb-3">
              Inside Spandan Hrudayalaya
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900">
              Technology &amp; Healing Environments
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                img: '/assets/images/cath-lab.jpg',
                title: 'Digital Cath Lab Suite',
                desc: 'Equipped for high-precision coronary angiography, primary angioplasty, stenting, and emergency pacing 24×7.'
              },
              {
                img: '/assets/images/icu-facility.jpg',
                title: '24×7 ICCU & Critical Care',
                desc: 'Continuous multi-parameter central monitoring, motorized beds, ventilator bays, and 1:3 ICU nursing care.'
              },
              {
                img: '/assets/images/hospital-building.jpg',
                title: 'Inpatient Rooms & 24×7 Pharmacy',
                desc: 'Spacious general wards, semi-private & deluxe rooms, modular OTs, in-house pathology lab, and cardiac ambulance.'
              }
            ].map((item, idx) => (
              <Reveal key={item.title} delay={idx * 90}>
                <TiltCard className="h-full rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-navy-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PREVENTIVE HEALTH PACKAGES */}
      <section className="py-20 bg-slate-50" id="packages">
        <div className="max-w-[1240px] mx-auto px-4">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-heal-50 text-heal-600 font-display text-xs font-bold uppercase tracking-wider mb-3">
              Preventive Heart &amp; Wellness
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900 mb-3">
              Master Health Checkup Packages
            </h2>
            <p className="text-slate-600">
              Early detection saves lives. Choose a preventive cardiac or full-body screening designed by our senior physicians.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HEALTH_PACKAGES.map((pkg, i) => (
              <Reveal key={pkg.title} delay={i * 90}>
                <TiltCard
                  className={`h-full rounded-3xl p-7 flex flex-col gap-4 border-2 ${
                    pkg.popular
                      ? 'border-medical-600 bg-gradient-to-b from-[#f2f9ff] to-white shadow-glass'
                      : 'border-slate-200 bg-white shadow-sm'
                  }`}
                >
                  <span
                    className={`self-start px-3 py-1 rounded-full font-display text-xs font-bold uppercase ${
                      pkg.popular ? 'bg-pulse-50 text-pulse-600' : 'bg-medical-100 text-medical-700'
                    }`}
                  >
                    {pkg.badge}
                  </span>
                  <h3 className="text-2xl font-bold text-navy-900">{pkg.title}</h3>
                  <p className="text-sm text-slate-600">{pkg.desc}</p>
                  <ul className="space-y-2.5 my-2">
                    {pkg.items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-heal-600 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => onOpenAppointment('Preventive Health Checkup', pkg.title)}
                    className={`mt-auto w-full py-3 rounded-full font-display text-sm font-bold transition btn-shimmer ${
                      pkg.popular
                        ? 'bg-gradient-to-r from-medical-600 to-navy-800 text-white shadow-glow'
                        : 'border-2 border-medical-600 text-medical-700 hover:bg-medical-50'
                    }`}
                  >
                    Book {pkg.title}
                  </button>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CASHLESS SCHEMES */}
      <section className="py-20 bg-white" id="schemes">
        <div className="max-w-[1240px] mx-auto px-4">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-medical-100 text-medical-700 font-display text-xs font-bold uppercase tracking-wider mb-3">
              Cashless Support &amp; Empanelments
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900 mb-3">
              Accessible Healthcare Through Schemes &amp; TPAs
            </h2>
            <p className="text-slate-600">
              Our dedicated Scheme Helpdesk assists families with rapid eligibility verification. Email{' '}
              <a href={`mailto:${HOSPITAL_INFO.email}`} className="text-medical-600 font-semibold">
                {HOSPITAL_INFO.email}
              </a>{' '}
              or call our reception.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SCHEMES.map((s, idx) => (
              <Reveal key={s.code} delay={idx * 70}>
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 text-center hover:border-medical-500 hover:bg-white transition">
                  <div className="font-display font-extrabold text-xl text-navy-900 mb-1">{s.code}</div>
                  <div className="text-xs text-slate-600">{s.desc}</div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 rounded-3xl bg-gradient-to-r from-navy-900 to-medical-700 p-8 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">24×7 Cashless Scheme &amp; Ambulance Assistance</h3>
              <p className="text-sm text-white/80">
                Keep Aadhaar, Ration/Ayushman Card, or Mediclaim policy details handy for faster pre-authorization.
              </p>
            </div>
            <a
              href={`tel:${HOSPITAL_INFO.emergencyPhone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-pulse-600 text-white font-display text-sm font-bold shadow-pulseGlow shrink-0"
            >
              <Phone className="w-4 h-4" />
              Call {HOSPITAL_INFO.emergencyPhone}
            </a>
          </Reveal>
        </div>
      </section>

      <TestimonialsSection />
    </PageTransition>
  );
}
