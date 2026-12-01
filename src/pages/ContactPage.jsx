import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';
import { PageTransition, Reveal } from '../components/MotionPrimitives';

export default function ContactPage({ onToast }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    topic: 'Book OPD Appointment',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onToast(`Thank you, ${form.name || 'Guest'}. Your inquiry has been sent to Spandan Hrudayalaya Miraj.`);
    setForm({
      name: '',
      phone: '',
      email: '',
      topic: 'Book OPD Appointment',
      message: ''
    });
  };

  return (
    <PageTransition>
      <section className="bg-gradient-to-br from-navy-950 via-navy-900 to-[#0e4a7b] text-white py-16 md:py-20">
        <div className="max-w-[1240px] mx-auto px-4">
          <Reveal className="max-w-3xl">
            <div className="text-xs font-medium text-white/70 mb-3 flex items-center gap-2">
              <Link to="/" className="hover:text-white">Home</Link>
              <span>/</span>
              <span>Contact Us</span>
            </div>
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
              Location, Emergency Helplines &amp; Inquiries
            </h1>
            <p className="text-white/80 text-base md:text-lg">
              Available 24×7 for cardiac emergencies, OPD bookings, health packages, and cashless scheme assistance on Sangli–Miraj Road.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-[1240px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <Reveal direction="left" className="lg:col-span-5">
            <div className="h-full rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <span className="inline-block px-3.5 py-1 rounded-full bg-medical-100 text-medical-700 font-display text-xs font-bold uppercase tracking-wider mb-3">
                Hospital Helpdesk
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-navy-900 mb-6">
                {HOSPITAL_INFO.name}
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-medical-100 text-medical-700 grid place-items-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm text-navy-900">Campus Address</div>
                    <p className="text-sm text-slate-600">{HOSPITAL_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-medical-100 text-medical-700 grid place-items-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm text-navy-900">Emergency &amp; Reception</div>
                    <p className="text-sm text-slate-600">
                      Emergency / Cardiac Ambulance:{' '}
                      <a href={`tel:${HOSPITAL_INFO.emergencyPhone.replace(/\s+/g, '')}`} className="text-pulse-600 font-bold">
                        {HOSPITAL_INFO.emergencyPhone}
                      </a>
                      <br />
                      OPD &amp; Front Desk:{' '}
                      <a href={`tel:${HOSPITAL_INFO.opdPhone.replace(/\s+/g, '')}`} className="text-medical-600 font-semibold">
                        {HOSPITAL_INFO.opdPhone}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-medical-100 text-medical-700 grid place-items-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm text-navy-900">Email &amp; Scheme Desk</div>
                    <p className="text-sm text-slate-600 break-all">
                      <a href={`mailto:${HOSPITAL_INFO.email}`} className="hover:text-medical-600">
                        {HOSPITAL_INFO.email}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-medical-100 text-medical-700 grid place-items-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm text-navy-900">Hospital Hours</div>
                    <p className="text-sm text-slate-600">
                      Emergency, Cath Lab &amp; Pharmacy: <strong>Open 24×7</strong>
                      <br />
                      OPD Consultations: Mon – Sat | 10:00 AM – 7:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" className="lg:col-span-7">
            <div className="h-full rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <span className="inline-block px-3.5 py-1 rounded-full bg-heal-50 text-heal-600 font-display text-xs font-bold uppercase tracking-wider mb-3">
                Send a Message
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-navy-900 mb-2">
                Request a Callback or OPD Slot
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                Share your query below and our patient coordination desk will contact you promptly.
              </p>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-display text-xs font-semibold text-navy-900 mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g., Suresh Mane"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-medical-600 focus:ring-4 focus:ring-medical-100 outline-none transition"
                  />
                </div>
                <div>
                  <label className="block font-display text-xs font-semibold text-navy-900 mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-medical-600 focus:ring-4 focus:ring-medical-100 outline-none transition"
                  />
                </div>
                <div>
                  <label className="block font-display text-xs font-semibold text-navy-900 mb-1.5">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-medical-600 focus:ring-4 focus:ring-medical-100 outline-none transition"
                  />
                </div>
                <div>
                  <label className="block font-display text-xs font-semibold text-navy-900 mb-1.5">
                    Inquiry Type
                  </label>
                  <select
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:border-medical-600 focus:ring-4 focus:ring-medical-100 outline-none transition"
                  >
                    <option>Book OPD Appointment</option>
                    <option>Cardiology / Cath Lab Second Opinion</option>
                    <option>Cashless Scheme (MJPJAY / PM-JAY / TPA)</option>
                    <option>Preventive Health Checkup Package</option>
                    <option>General Feedback / Support</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-display text-xs font-semibold text-navy-900 mb-1.5">
                    Message / Symptoms *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How can our medical team assist you?"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-medical-600 focus:ring-4 focus:ring-medical-100 outline-none transition"
                  />
                </div>
                <div className="sm:col-span-2 pt-1">
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-gradient-to-r from-medical-600 to-navy-800 text-white font-display font-semibold shadow-glow hover:-translate-y-0.5 transition btn-shimmer"
                  >
                    Submit Inquiry to Front Desk
                  </button>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 bg-slate-50" id="location-map">
        <div className="max-w-[1240px] mx-auto px-4">
          <Reveal className="max-w-2xl mb-8">
            <span className="inline-block px-3.5 py-1 rounded-full bg-medical-100 text-medical-700 font-display text-xs font-bold uppercase tracking-wider mb-3">
              Directions &amp; Landmarks
            </span>
            <h2 className="text-3xl font-extrabold text-navy-900 mb-2">Find Us on Sangli–Miraj Road</h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Situated in Chandanwadi, right along the main Sangli–Miraj highway corridor for swift ambulance transit.
            </p>
          </Reveal>

          <Reveal>
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-glass bg-slate-100 min-h-[430px]">
              <iframe
                title="Spandan Hrudayalaya Miraj Google Map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={HOSPITAL_INFO.mapEmbedUrl}
                className="w-full min-h-[430px] border-0"
              />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-7">
            <div className="rounded-2xl bg-white border border-slate-200 p-5">
              <h4 className="font-bold text-navy-900 mb-1">Landmark</h4>
              <p className="text-xs sm:text-sm text-slate-600">
                Near Krutika Apartment &amp; Opposite Reliance Petrol Pump, Chandanwadi, Miraj.
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-5">
              <h4 className="font-bold text-navy-900 mb-1">From Miraj Railway Junction</h4>
              <p className="text-xs sm:text-sm text-slate-600">
                Approx. 10 minutes via Sangli–Miraj Road towards Chandanwadi.
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-between items-start gap-3">
              <div>
                <h4 className="font-bold text-navy-900 mb-1">Direct Navigation</h4>
                <p className="text-xs text-slate-500">Launch GPS directions straight to the campus gate.</p>
              </div>
              <a
                href={HOSPITAL_INFO.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-medical-600 text-white font-display text-xs font-bold hover:bg-medical-700 transition"
              >
                Open Google Maps &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
