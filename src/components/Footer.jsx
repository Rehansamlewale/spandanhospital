import React from 'react';
import { Link } from 'react-router-dom';
import { HeartPulse } from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white/80 pt-16 pb-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-400/40 to-transparent" />
      <div className="max-w-[1240px] mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div>
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-medical-600 to-navy-800 text-white grid place-items-center">
                <HeartPulse className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display font-extrabold text-lg text-white leading-tight">
                  Spandan <span className="text-rose-400">Hrudayalaya</span>
                </div>
                <div className="text-[11px] uppercase tracking-wider text-white/60">
                  &amp; Superspeciality Hospital
                </div>
              </div>
            </Link>
            <p className="text-sm text-white/70 leading-relaxed">
              Dedicated to 24×7 interventional cardiology, critical care, and compassionate multispeciality treatment for Miraj, Sangli, and South-Western Maharashtra.
            </p>
          </div>

          <div>
            <h4 className="text-white font-display font-bold mb-4">Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-sky-300 transition">Home</Link></li>
              <li><Link to="/about" className="hover:text-sky-300 transition">About Hospital</Link></li>
              <li><Link to="/departments" className="hover:text-sky-300 transition">Centres of Excellence</Link></li>
              <li><Link to="/doctors" className="hover:text-sky-300 transition">Our Doctors</Link></li>
              <li><Link to="/facilities" className="hover:text-sky-300 transition">Facilities &amp; Schemes</Link></li>
              <li><Link to="/contact" className="hover:text-sky-300 transition">Location &amp; Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-display font-bold mb-4">Key Specialties</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/departments#cardiology" className="hover:text-sky-300 transition">Cardiology &amp; Cath Lab</Link></li>
              <li><Link to="/departments" className="hover:text-sky-300 transition">Neurology &amp; Spine</Link></li>
              <li><Link to="/departments" className="hover:text-sky-300 transition">Orthopedics &amp; Trauma</Link></li>
              <li><Link to="/departments" className="hover:text-sky-300 transition">Laparoscopic Surgery</Link></li>
              <li><Link to="/departments" className="hover:text-sky-300 transition">ENT &amp; Head-Neck Care</Link></li>
              <li><Link to="/facilities#packages" className="hover:text-sky-300 transition">Preventive Heart Checkups</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-display font-bold mb-4">Reach Us 24×7</h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>{HOSPITAL_INFO.address}</li>
              <li>
                <a href={`tel:${HOSPITAL_INFO.emergencyPhone.replace(/\s+/g, '')}`} className="text-rose-300 font-semibold hover:underline">
                  Emergency: {HOSPITAL_INFO.emergencyPhone}
                </a>
              </li>
              <li>
                <a href={`tel:${HOSPITAL_INFO.opdPhone.replace(/\s+/g, '')}`} className="hover:text-sky-300 transition">
                  OPD Desk: {HOSPITAL_INFO.opdPhone}
                </a>
              </li>
              <li>
                <a href={`mailto:${HOSPITAL_INFO.email}`} className="hover:text-sky-300 transition break-all">
                  {HOSPITAL_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
          <span>&copy; 2026 {HOSPITAL_INFO.name} LLP, Miraj. All rights reserved.</span>
          <span>24×7 Emergency &bull; Cardiac Cath Lab &bull; Cashless Schemes</span>
        </div>
      </div>
    </footer>
  );
}
