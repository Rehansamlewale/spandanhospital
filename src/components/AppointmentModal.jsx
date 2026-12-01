import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';

export default function AppointmentModal({ isOpen, initialDept, initialDoctor, onClose, onSuccess }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    department: 'Cardiology & Heart Care',
    date: '',
    doctor: '',
    notes: ''
  });

  useEffect(() => {
    if (isOpen) {
      setForm((prev) => ({
        ...prev,
        department: initialDept || prev.department,
        doctor: initialDoctor || ''
      }));
    }
  }, [isOpen, initialDept, initialDoctor]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSuccess(`Appointment request received for ${form.name || 'Patient'} (${form.department}). Our front desk will call you shortly!`);
    setForm({
      name: '',
      phone: '',
      department: 'Cardiology & Heart Care',
      date: '',
      doctor: '',
      notes: ''
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[1000] bg-navy-950/65 backdrop-blur-md grid place-items-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[560px] bg-white rounded-3xl p-7 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-medical-100 text-medical-700 font-display text-xs font-bold uppercase tracking-wider mb-1.5">
                  Quick OPD Booking
                </span>
                <h3 className="text-2xl font-bold text-navy-900">Book Your Appointment</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-10 h-10 rounded-full border border-slate-200 grid place-items-center text-slate-600 hover:bg-medical-600 hover:text-white hover:border-medical-600 transition"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-display text-xs font-semibold text-navy-900 mb-1.5">
                  Patient Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g., Ramesh Patil"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-medical-600 focus:ring-4 focus:ring-medical-100 outline-none transition"
                />
              </div>
              <div>
                <label className="block font-display text-xs font-semibold text-navy-900 mb-1.5">
                  Mobile Number *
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
                  Department
                </label>
                <select
                  value={form.department}
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:border-medical-600 focus:ring-4 focus:ring-medical-100 outline-none transition"
                >
                  <option>Cardiology &amp; Heart Care</option>
                  <option>General Medicine &amp; Critical Care</option>
                  <option>ENT</option>
                  <option>Orthopedics &amp; Joint Care</option>
                  <option>Neurology &amp; Neurosurgery</option>
                  <option>General &amp; Laparoscopic Surgery</option>
                  <option>Preventive Health Checkup</option>
                </select>
              </div>
              <div>
                <label className="block font-display text-xs font-semibold text-navy-900 mb-1.5">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-medical-600 focus:ring-4 focus:ring-medical-100 outline-none transition"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-display text-xs font-semibold text-navy-900 mb-1.5">
                  Preferred Doctor (Optional)
                </label>
                <input
                  type="text"
                  value={form.doctor}
                  onChange={(e) => setForm({ ...form, doctor: e.target.value })}
                  placeholder="Any available specialist"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-medical-600 focus:ring-4 focus:ring-medical-100 outline-none transition"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-display text-xs font-semibold text-navy-900 mb-1.5">
                  Symptoms / Scheme Query
                </label>
                <textarea
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Briefly describe your concern or MJPJAY / insurance query..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-medical-600 focus:ring-4 focus:ring-medical-100 outline-none transition"
                />
              </div>
              <div className="sm:col-span-2 pt-1">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-gradient-to-r from-medical-600 to-navy-800 text-white font-display font-semibold shadow-glow hover:-translate-y-0.5 transition btn-shimmer"
                >
                  Confirm Appointment Request
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ToastBanner({ message }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 24, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 20, x: '-50%' }}
          className="fixed bottom-6 left-1/2 z-[1200] bg-navy-900 text-white px-5 py-3.5 rounded-full shadow-2xl flex items-center gap-2.5 text-sm font-medium max-w-[92vw]"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
