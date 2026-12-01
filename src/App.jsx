import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { CalendarCheck, Phone } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AppointmentModal, { ToastBanner } from './components/AppointmentModal';
import { ScrollProgressBar } from './components/MotionPrimitives';
import { HOSPITAL_INFO } from './data/hospitalData';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import DepartmentsPage from './pages/DepartmentsPage';
import DoctorsPage from './pages/DoctorsPage';
import FacilitiesPage from './pages/FacilitiesPage';
import ContactPage from './pages/ContactPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => {
        const target = document.querySelector(hash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 220);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, hash]);
  return null;
}

function AppShell() {
  const location = useLocation();
  const [modalState, setModalState] = useState({ open: false, dept: '', doctor: '' });
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 4600);
  };

  const openAppointment = (dept = '', doctor = '') => {
    setModalState({ open: true, dept, doctor });
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip pb-16 sm:pb-0">
      <ScrollProgressBar />
      <ScrollToTop />
      <Navbar onOpenAppointment={openAppointment} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage onOpenAppointment={openAppointment} />} />
            <Route path="/about" element={<AboutPage onOpenAppointment={openAppointment} />} />
            <Route path="/departments" element={<DepartmentsPage onOpenAppointment={openAppointment} />} />
            <Route path="/doctors" element={<DoctorsPage onOpenAppointment={openAppointment} />} />
            <Route path="/facilities" element={<FacilitiesPage onOpenAppointment={openAppointment} />} />
            <Route path="/contact" element={<ContactPage onToast={showToast} />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />

      {/* Desktop/Tablet Floating Emergency Pill */}
      <a
        href={`tel:${HOSPITAL_INFO.emergencyPhone.replace(/\s+/g, '')}`}
        className="hidden sm:inline-flex fixed right-5 bottom-5 z-40 items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-pulse-600 to-rose-700 text-white font-display font-bold text-sm shadow-pulseGlow hover:-translate-y-1 active:scale-95 transition whitespace-nowrap"
        aria-label="Call 24x7 Cardiac Emergency"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
        </span>
        24×7 Emergency
      </a>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2.5 grid grid-cols-2 gap-2.5 shadow-[0_-8px_24px_rgba(6,24,44,0.08)]">
        <a
          href={`tel:${HOSPITAL_INFO.emergencyPhone.replace(/\s+/g, '')}`}
          className="h-11 rounded-full bg-gradient-to-r from-pulse-600 to-rose-700 text-white font-display font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition whitespace-nowrap"
        >
          <Phone className="w-4 h-4 shrink-0" />
          24×7 Emergency
        </a>
        <button
          type="button"
          onClick={() => openAppointment()}
          className="h-11 rounded-full bg-gradient-to-r from-medical-600 to-navy-800 text-white font-display font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition whitespace-nowrap"
        >
          <CalendarCheck className="w-4 h-4 shrink-0" />
          Book OPD
        </button>
      </div>

      <AppointmentModal
        isOpen={modalState.open}
        initialDept={modalState.dept}
        initialDoctor={modalState.doctor}
        onClose={() => setModalState((s) => ({ ...s, open: false }))}
        onSuccess={showToast}
      />
      <ToastBanner message={toast} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
