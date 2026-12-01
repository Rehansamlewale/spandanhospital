import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Compass, HeartHandshake, ShieldCheck } from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';
import { PageTransition, Reveal, TiltCard } from '../components/MotionPrimitives';

export default function AboutPage({ onOpenAppointment }) {
  return (
    <PageTransition>
      <section className="bg-gradient-to-br from-navy-950 via-navy-900 to-[#0e4a7b] text-white py-16 md:py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-sky-400/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-[1240px] mx-auto px-4 relative z-10">
          <Reveal className="max-w-3xl">
            <div className="text-xs font-medium text-white/70 mb-3 flex items-center gap-2">
              <Link to="/" className="hover:text-white">Home</Link>
              <span>/</span>
              <span>About Us</span>
            </div>
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
              Compassionate Healing Backed by Advanced Heart Science
            </h1>
            <p className="text-white/80 text-base md:text-lg">
              Built to bring metropolitan-grade cardiac and superspeciality hospital infrastructure directly to the families of Miraj, Sangli, and surrounding districts.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-[1240px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal direction="left" className="lg:col-span-6">
            <span className="inline-block px-3.5 py-1 rounded-full bg-medical-100 text-medical-700 font-display text-xs font-bold uppercase tracking-wider mb-3">
              Who We Are
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900 mb-4">
              A Beacon of Cardiac &amp; Multispeciality Trust on Sangli–Miraj Road
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              <strong className="text-navy-900">{HOSPITAL_INFO.name} LLP</strong> was established with one mission: ensuring no patient in the Sangli–Miraj medical corridor loses precious golden-hour minutes traveling to distant metro cities during a cardiac or trauma emergency.
            </p>
            <p className="text-slate-600 leading-relaxed mb-7">
              Housed inside our modern 9-storey clinical tower in Chandanwadi, Miraj, we unite interventional cardiologists, critical care intensivists, surgeons, and empathetic nursing teams under strict safety protocols and cashless scheme accessibility.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { k: 'Ethical Care', v: 'Clear counseling' },
                { k: '1:3 ICU Ratio', v: 'Dedicated nursing' },
                { k: 'Zero Delay', v: '24×7 triage & lab' }
              ].map((item) => (
                <div key={item.k} className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                  <div className="font-display font-bold text-navy-900">{item.k}</div>
                  <div className="text-xs text-slate-500">{item.v}</div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal direction="right" className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border-4 border-white shadow-glass aspect-[4/3] relative">
              <img
                src="/assets/images/hospital-building.jpg"
                alt="Spandan Hrudayalaya 9-storey building Miraj"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6 text-white">
                <h4 className="font-bold text-white text-lg">9-Storey Purpose-Built Tower</h4>
                <p className="text-xs text-white/80">225/2/4/1, Sangli–Miraj Road, Miraj</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-[1240px] mx-auto px-4">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-heal-50 text-heal-600 font-display text-xs font-bold uppercase tracking-wider mb-3">
              Our Philosophy
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900">
              Guided by Clinical Excellence &amp; Empathy
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Compass,
                color: 'bg-pulse-50 text-pulse-600',
                title: 'Our Vision',
                desc: "To be South-Western Maharashtra's most trusted cardiac and superspeciality hospital—where advanced technology meets warmth and affordability."
              },
              {
                icon: ShieldCheck,
                color: 'bg-medical-100 text-medical-700',
                title: 'Our Mission',
                desc: 'To deliver rapid golden-hour emergency response, evidence-based cardiac & surgical care, and accessible cashless schemes for every family.'
              },
              {
                icon: HeartHandshake,
                color: 'bg-heal-50 text-heal-600',
                title: 'Patient-First Values',
                desc: 'Hygiene discipline, honest counseling before every procedure, and unwavering respect for patients and their caregivers.'
              }
            ].map((card, i) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.title} delay={i * 90}>
                  <TiltCard className="h-full rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                    <div className={`w-13 h-13 w-12 h-12 rounded-2xl ${card.color} grid place-items-center mb-4`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-navy-900 mb-2">{card.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-[1240px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal direction="left" className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border-4 border-white shadow-glass aspect-[3/2]">
              <img
                src="/assets/images/doctors-team.jpg"
                alt="Doctors and medical leadership team"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal direction="right" className="lg:col-span-6">
            <span className="inline-block px-3.5 py-1 rounded-full bg-medical-100 text-medical-700 font-display text-xs font-bold uppercase tracking-wider mb-3">
              Multidisciplinary Culture
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy-900 mb-4">
              Collaborative Medicine Every Single Day
            </h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Complex cases benefit from team wisdom. Our cardiologists, physicians, surgeons, and intensivists conduct daily joint rounds to align medication, diagnostics, and rehabilitation.
            </p>
            <ul className="space-y-3 mb-7">
              {[
                'Dedicated Scheme Helpdesk for MJPJAY, PM-JAY & TPA pre-authorizations',
                'Infection-controlled Digital Cath Lab & Modular Operation Theatres',
                '24×7 In-house Pathology Lab, Radiology & Emergency Pharmacy'
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-heal-600 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenAppointment()}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-medical-600 to-navy-800 text-white font-display font-semibold shadow-glow btn-shimmer"
              >
                Book Appointment
              </button>
              <Link
                to="/doctors"
                className="px-6 py-3 rounded-full border-2 border-medical-600 text-medical-700 font-display font-semibold hover:bg-medical-50 transition"
              >
                Meet Our Doctors
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
