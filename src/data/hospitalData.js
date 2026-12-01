export const HOSPITAL_INFO = {
  name: 'Spandan Hrudayalaya & Superspeciality Hospital',
  shortName: 'Spandan Hrudayalaya',
  tagline: 'Where Every Heartbeat Matters',
  address:
    '225/2/4/1, Sangli–Miraj Road, Near Krutika Apartment (Opp. Reliance Petrol Pump), Chandanwadi, Miraj, Sangli, Maharashtra – 416410',
  shortAddress: 'Sangli–Miraj Rd, Chandanwadi, Miraj – 416410',
  emergencyPhone: '+91 89837 80203',
  opdPhone: '+91 79721 21008',
  email: 'spandanhrudayalayscheme@gmail.com',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Spandan+Hrudayalaya+and+Superspeciality+Hospital,+Chandanwadi,+Miraj,+Maharashtra+416410&t=&z=16&ie=UTF8&iwloc=&output=embed',
  mapDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Spandan+Hrudayalaya+and+Superspeciality+Hospital+Miraj+416410'
};

export const STATS = [
  {
    value: 5000,
    suffix: '+',
    label: 'Hearts Cared For',
    desc: 'Coronary angiographies, angioplasties & pacemaker procedures'
  },
  {
    value: 25000,
    suffix: '+',
    label: 'Lives Touched',
    desc: 'Patients treated across OPD, ICCU, and surgical suites'
  },
  {
    value: 120,
    suffix: '+',
    label: 'High-Tech Beds',
    desc: 'Dedicated ICCU, surgical recovery bays & private suites'
  },
  {
    value: 24,
    suffix: '/7',
    label: 'Cath Lab & Emergency',
    desc: 'Round-the-clock cardiac ambulance & intensivist coverage'
  }
];

export const DEPARTMENTS_MENU = [
  { id: 'medicine', label: 'Medicine' },
  { id: 'laparoscopy', label: 'General & Laparoscopic Surgery' },
  { id: 'cvts', label: 'CTVS' },
  { id: 'cardiology', label: 'Cardiology' },
  { id: 'pediatrics', label: 'Pediatrics' },
  { id: 'orthopedics', label: 'Orthopedics' },
  { id: 'neurology', label: 'Neurology' },
  { id: 'obgyn', label: 'Obs & Gyn' },
  { id: 'ophthalmology', label: 'Ophthalmology' },
  { id: 'ent', label: 'ENT' },
  { id: 'nephrology', label: 'Nephrology' },
  { id: 'urology', label: 'Urology' },
  { id: 'neurosurgery', label: 'Neurosurgery' },
  { id: 'oncology', label: 'Medical & Surgical Oncology' },
  { id: 'hematology', label: 'Hematology & Hemato-Oncology' },
  { id: 'dermatology', label: 'Dermatology' },
  { id: 'diagnostics', label: 'Pathology (Lab)' },
  { id: 'gastroenterology', label: 'Gastroenterology' },
  { id: 'plastic-surgery', label: 'Plastic Surgery & Burns' },
  { id: 'rehab', label: 'Physiotherapy & Dietetics' }
];

export const DEPARTMENTS = [
  {
    id: 'cardiology',
    category: 'cardiac',
    featured: true,
    title: 'Cardiology & Interventional Cath Lab',
    badge: 'Flagship Heart Institute',
    summary:
      'Next-generation Digital Flat-Panel Cath Lab equipped 24×7 for primary angioplasty (PTCA), coronary angiography, pacemaker implantation, 2D Echo, TMT, and preventive heart failure care.',
    tags: ['Digital Cath Lab', 'Primary PTCA', '2D Echo & Holter', 'Pacemaker'],
    image: '/assets/images/cath-lab.jpg',
    deptSelect: 'Cardiology & Heart Care'
  },
  {
    id: 'cvts',
    category: 'cardiac',
    title: 'Cardiothoracic & Vascular Care (CTVS)',
    summary:
      'Surgical evaluation for coronary artery bypass (CABG), heart valve repair, peripheral vascular disorders, and emergency thoracic interventions.',
    tags: ['Bypass Care', 'Valve Repair', 'Vascular'],
    image: '/assets/images/dept-surgery.jpg',
    deptSelect: 'Cardiology & Heart Care'
  },
  {
    id: 'iccu',
    category: 'medical',
    title: 'Critical Care & 24×7 ICCU',
    summary:
      'Multi-parameter ventilated ICU beds managed round-the-clock by intensivists for cardiac arrest, sepsis, respiratory distress, and trauma stabilization.',
    tags: ['1:3 ICU Nursing', 'Ventilators', 'Telemetry'],
    image: '/assets/images/icu-facility.jpg',
    deptSelect: 'General Medicine & Critical Care'
  },
  {
    id: 'medicine',
    category: 'medical',
    title: 'General Medicine & Diabetology',
    summary:
      'Holistic management of diabetes, hypertension, thyroid conditions, infectious fevers, respiratory care, and geriatric wellness.',
    tags: ['Diabetes Clinic', 'Hypertension', 'Internal Medicine'],
    image: '/assets/images/doctors-team.jpg',
    deptSelect: 'General Medicine & Critical Care'
  },
  {
    id: 'laparoscopy',
    category: 'surgical',
    title: 'General & Laparoscopic Surgery',
    summary:
      'Keyhole gallbladder, hernia, appendectomy, GI procedures, and abdominal trauma surgery inside modular sterile operation theatres.',
    tags: ['Keyhole Surgery', 'Modular OT', 'Fast Recovery'],
    image: '/assets/images/dept-surgery.jpg',
    deptSelect: 'General & Laparoscopic Surgery'
  },
  {
    id: 'neurology',
    category: 'medical',
    title: 'Neurology & Stroke Care',
    summary:
      'Golden-hour stroke thrombolysis, seizure & epilepsy clinic, headache & vertigo evaluation, and neuro-electrophysiology support.',
    tags: ['Stroke Unit', 'Epilepsy', 'Migraine & Vertigo'],
    image: '/assets/images/dept-neuro.jpg',
    deptSelect: 'Neurology & Neurosurgery'
  },
  {
    id: 'neurosurgery',
    category: 'surgical',
    title: 'Neurosurgery & Spine Care',
    summary:
      'Head & spinal trauma decompression, slip-disc microsurgery, tumor management, and dedicated neuro-intensive care support.',
    tags: ['Spine Microsurgery', 'Head Trauma', 'Neuro-ICU'],
    image: '/assets/images/dept-neuro.jpg',
    deptSelect: 'Neurology & Neurosurgery'
  },
  {
    id: 'orthopedics',
    category: 'surgical',
    title: 'Orthopedics & Joint Replacement',
    summary:
      '24×7 fracture trauma fixation, total knee & hip replacement, sports injury arthroscopy, and guided physiotherapy rehabilitation.',
    tags: ['Joint Replacement', 'Trauma Fixation', 'Arthroscopy'],
    image: '/assets/images/dept-ortho.jpg',
    deptSelect: 'Orthopedics & Joint Care'
  },
  {
    id: 'pediatrics',
    category: 'medical',
    title: 'Pediatrics & Child Wellness',
    summary:
      'Comprehensive newborn & pediatric inpatient care, childhood infection management, growth monitoring, and immunization clinics.',
    tags: ['Child Care', 'Immunization', 'Pediatric OPD'],
    image: '/assets/images/dept-pediatrics.jpg',
    deptSelect: 'General Medicine & Critical Care'
  },
  {
    id: 'obgyn',
    category: 'surgical',
    title: 'Obstetrics & Gynecology',
    summary:
      'Maternal wellness, high-risk pregnancy monitoring, antenatal ultrasound counseling, and minimally invasive laparoscopic gynecology.',
    tags: ['Maternity Care', 'High-Risk Pregnancy', 'Laparoscopic Gyn'],
    image: '/assets/images/dept-obgyn.jpg',
    deptSelect: 'General Medicine & Critical Care'
  },
  {
    id: 'ent',
    category: 'surgical',
    title: 'ENT (Ear, Nose & Throat)',
    summary:
      'Led by specialist Dr. Shital Chougule—offering endoscopic sinus surgery (FESS), micro-ear surgery, tonsillectomy, and vertigo care.',
    tags: ['Sinus Endoscopy', 'Micro-Ear', 'Voice Clinic'],
    image: '/assets/images/doctors-team.jpg',
    deptSelect: 'ENT',
    doctor: 'Dr. Shital Chougule'
  },
  {
    id: 'nephrology',
    category: 'medical',
    title: 'Nephrology & Dialysis Care',
    summary:
      'Acute & chronic kidney disease management, hypertension nephropathy care, and bedside ICU renal replacement support.',
    tags: ['Renal Care', 'ICU Dialysis', 'CKD Clinic'],
    image: '/assets/images/icu-facility.jpg',
    deptSelect: 'General Medicine & Critical Care'
  },
  {
    id: 'urology',
    category: 'surgical',
    title: 'Urology & Stone Clinic',
    summary:
      'Minimally invasive laser kidney stone lithotripsy, prostate enlargement treatment, and urinary tract reconstructive procedures.',
    tags: ['Laser Stone Care', 'Prostate Clinic', 'Endourology'],
    image: '/assets/images/dept-surgery.jpg',
    deptSelect: 'General & Laparoscopic Surgery'
  },
  {
    id: 'ophthalmology',
    category: 'surgical',
    title: 'Ophthalmology & Eye Care',
    summary:
      'Comprehensive vision screening, diabetic retinopathy evaluation, cataract care, and glaucoma management.',
    tags: ['Diabetic Eye Check', 'Cataract', 'Vision Care'],
    image: '/assets/images/doctors-team.jpg',
    deptSelect: 'General Medicine & Critical Care'
  },
  {
    id: 'oncology',
    category: 'medical',
    title: 'Medical & Surgical Oncology',
    summary:
      'Multidisciplinary cancer screening, chemotherapy day-care support, biopsy diagnostics, and surgical oncology consultations.',
    tags: ['Cancer Screening', 'Day-Care Chemo', 'Onco-Surgery'],
    image: '/assets/images/dept-diagnostics.jpg',
    deptSelect: 'General Medicine & Critical Care'
  },
  {
    id: 'hematology',
    category: 'medical',
    title: 'Hematology & Hemato-Oncology',
    summary:
      'Evaluation and treatment of anemia, coagulation disorders, thrombocytopenia, and specialized blood-related conditions.',
    tags: ['Blood Disorders', 'Anemia Care', 'Coagulation Lab'],
    image: '/assets/images/dept-diagnostics.jpg',
    deptSelect: 'General Medicine & Critical Care'
  },
  {
    id: 'gastroenterology',
    category: 'medical',
    title: 'Gastroenterology & Hepatology',
    summary:
      'Acidity, ulcer, liver disease, pancreatitis, and gastrointestinal endoscopy & motility evaluation.',
    tags: ['Liver Care', 'GI Evaluation', 'Digestive Health'],
    image: '/assets/images/dept-surgery.jpg',
    deptSelect: 'General Medicine & Critical Care'
  },
  {
    id: 'dermatology',
    category: 'medical',
    title: 'Dermatology & Skin Care',
    summary:
      'Clinical dermatology for chronic skin allergies, eczema, fungal infections, pediatric skin care, and hair & nail disorders.',
    tags: ['Skin Allergies', 'Clinical Derm', 'Hair & Nail'],
    image: '/assets/images/doctors-team.jpg',
    deptSelect: 'General Medicine & Critical Care'
  },
  {
    id: 'plastic-surgery',
    category: 'surgical',
    title: 'Plastic Surgery & Burns Care',
    summary:
      'Reconstructive trauma repair, diabetic foot & wound care, scar revision, and acute burn management.',
    tags: ['Trauma Repair', 'Burns Unit', 'Wound Care'],
    image: '/assets/images/dept-surgery.jpg',
    deptSelect: 'General & Laparoscopic Surgery'
  },
  {
    id: 'diagnostics',
    category: 'diagnostics',
    title: 'Pathology (Lab) & Radiology',
    summary:
      '24×7 automated biochemistry & hematology lab, digital X-ray, ultrasound, 12-lead ECG, 2D Echo, and emergency cardiac biomarkers.',
    tags: ['24×7 Lab', 'Digital X-Ray', '2D Echo'],
    image: '/assets/images/dept-diagnostics.jpg',
    deptSelect: 'Preventive Health Checkup'
  },
  {
    id: 'rehab',
    category: 'diagnostics',
    title: 'Physiotherapy, Rehab & Nutrition',
    summary:
      'Supervised post-angioplasty mobilization, orthopedic joint rehab, stroke neuro-physiotherapy, and heart-healthy clinical nutrition.',
    tags: ['Cardiac Rehab', 'Physiotherapy', 'Diet & Nutrition'],
    image: '/assets/images/dept-physio.jpg',
    deptSelect: 'Orthopedics & Joint Care'
  }
];

export const DOCTORS = [
  {
    initials: 'IC',
    name: 'Senior Interventional Cardiologist',
    badge: 'Head — Cardiac Sciences',
    qual: 'MD (Medicine), DM (Cardiology)',
    category: 'cardiology',
    role: 'Coronary Angiography, Primary Angioplasty (PTCA) & Pacemaker Implantation',
    timing: 'Mon – Sat | 10:00 AM – 6:00 PM',
    availability: '24×7 Emergency Cath Lab',
    deptSelect: 'Cardiology & Heart Care'
  },
  {
    initials: 'SC',
    name: 'Dr. Shital Chougule',
    badge: 'ENT Specialist',
    qual: 'MBBS, MS (Otorhinolaryngology)',
    category: 'allied',
    role: 'Endoscopic Sinus Surgery (FESS), Micro-Ear Surgery & Throat Disorders',
    timing: 'Mon – Sat | By Appointment',
    availability: 'Call +91 79721 21008',
    deptSelect: 'ENT'
  },
  {
    initials: 'GM',
    name: 'Senior Physician & Intensivist',
    badge: 'Critical Care & ICCU',
    qual: 'MD (General Medicine), IDCCM',
    category: 'cardiology',
    role: 'ICCU Management, Hypertension, Diabetes & Acute Medical Emergencies',
    timing: 'Mon – Sat | 10:30 AM – 2:30 PM',
    availability: '24×7 ICU Coverage',
    deptSelect: 'General Medicine & Critical Care'
  },
  {
    initials: 'OR',
    name: 'Consultant Orthopedic Surgeon',
    badge: 'Orthopedics & Trauma',
    qual: 'MBBS, MS (Orthopedics)',
    category: 'surgical',
    role: 'Total Knee & Hip Replacement, Arthroscopy & Complex Fracture Fixation',
    timing: 'Mon – Sat | 11:00 AM – 5:00 PM',
    availability: '24×7 Trauma Care',
    deptSelect: 'Orthopedics & Joint Care'
  },
  {
    initials: 'LS',
    name: 'Consultant Laparoscopic Surgeon',
    badge: 'Minimal Access Surgery',
    qual: 'MBBS, MS (General Surgery), FMAS',
    category: 'surgical',
    role: 'Laparoscopic Gallbladder, Hernia, Appendix & GI Procedures',
    timing: 'Mon – Sat | 12:00 PM – 5:00 PM',
    availability: 'Modular OT Team',
    deptSelect: 'General & Laparoscopic Surgery'
  },
  {
    initials: 'NS',
    name: 'Visiting Neuro & Spine Consultant',
    badge: 'Neurosciences',
    qual: 'MD / MCh (Neurosciences)',
    category: 'allied',
    role: 'Golden-Hour Stroke Care, Spine Microsurgery & Neuro-Trauma',
    timing: 'Scheduled Visiting Slots',
    availability: 'On-Call Stroke Team',
    deptSelect: 'Neurology & Neurosurgery'
  },
  {
    initials: 'CA',
    name: 'Cardiac Anaesthesiologist',
    badge: 'Peri-Operative Care',
    qual: 'MD (Anaesthesia), Cardiac Fellowship',
    category: 'cardiology',
    role: 'Cardiac Anaesthesia, Invasive Monitoring & Post-Op Pain Care',
    timing: 'OT & Cath Lab Support',
    availability: '24×7 Ready',
    deptSelect: 'Cardiology & Heart Care'
  },
  {
    initials: 'OG',
    name: 'Consultant Obstetrician & Gynecologist',
    badge: 'Women & Child Care',
    qual: 'MBBS, MD / DGO (Obs & Gyn)',
    category: 'allied',
    role: 'Maternal Wellness, High-Risk Pregnancy & Laparoscopic Gynecology',
    timing: 'Mon – Sat | 10:00 AM – 4:00 PM',
    availability: 'OPD & IPD Care',
    deptSelect: 'General Medicine & Critical Care'
  }
];

export const TESTIMONIALS = [
  {
    quote:
      'Clean wards, modern ICCU monitoring, and remarkably attentive nursing staff. The cashless MJPJAY scheme desk handled all documentation smoothly without adding stress to our family during my uncle’s angioplasty.',
    name: 'Rajendra Deshmukh',
    meta: 'Sangli • Cardiology & Cashless Scheme',
    tag: 'Verified Patient Family'
  },
  {
    quote:
      'We consulted Dr. Shital Chougule for a chronic sinus and ear problem. The diagnosis was thorough, surgery was minimally invasive, and post-operative follow-ups were punctual and deeply reassuring.',
    name: 'Sunita Kulkarni',
    meta: 'Miraj • ENT Department',
    tag: 'OPD & Surgery'
  },
  {
    quote:
      'Having a dedicated cardiac ambulance and 24×7 emergency team right on Sangli–Miraj Road is a blessing for our region. The doctors are calm, transparent about costs, and genuinely dedicated.',
    name: 'Anil & Meera Jadhav',
    meta: 'Kupwad • Critical Care & Medicine',
    tag: 'Emergency Care'
  },
  {
    quote:
      'My mother underwent orthopedic recovery and cardiac monitoring under one roof. The hygiene standards, round-the-clock pharmacy, and polite ward staff made her 6-day hospital stay comfortable.',
    name: 'Prakash Shinde',
    meta: 'Tasgaon • Orthopedics & Rehab',
    tag: 'Inpatient Care'
  }
];

export const INFRASTRUCTURE_TABS = [
  {
    id: 'cath',
    num: '01',
    title: 'Digital Flat-Panel Cath Lab',
    short: 'High-definition cardiac imaging suite for 24×7 primary angioplasty, stenting, and pacemaker care.',
    image: '/assets/images/cath-lab.jpg',
    captionTitle: 'Precision Interventional Cardiology',
    captionDesc: 'Ready round-the-clock for golden-hour heart attack interventions and coronary procedures.'
  },
  {
    id: 'icu',
    num: '02',
    title: '24×7 ICCU & Critical Care',
    short: 'Motorized ICU beds, central multi-parameter telemetry, ventilators, and a 1:3 nursing ratio.',
    image: '/assets/images/icu-facility.jpg',
    captionTitle: 'Intensive Cardiac Care Unit (ICCU)',
    captionDesc: 'Infection-controlled glass isolation bays with continuous bedside hemodynamic monitoring.'
  },
  {
    id: 'campus',
    num: '03',
    title: '9-Storey Integrated Campus',
    short: 'Purpose-built superspeciality tower on Sangli–Miraj Road with rapid ambulance bay & 24×7 pharmacy.',
    image: '/assets/images/hospital-building.jpg',
    captionTitle: 'Chandanwadi, Sangli–Miraj Road',
    captionDesc: 'Easily accessible landmark connecting Miraj, Sangli, Kupwad, and neighboring talukas.'
  },
  {
    id: 'team',
    num: '04',
    title: 'Multidisciplinary Specialist Panel',
    short: 'Cardiologists, ENT surgeons, orthopedists, and intensivists collaborating on unified recovery plans.',
    image: '/assets/images/doctors-team.jpg',
    captionTitle: 'Compassionate Clinical Leadership',
    captionDesc: 'Patient-first counseling, transparent treatment plans, and dedicated nursing sisters.'
  }
];

export const HEALTH_PACKAGES = [
  {
    badge: 'Essential Screening',
    title: 'Basic Heart & Wellness',
    desc: 'Ideal annual baseline checkup for adults above 30 tracking blood pressure, sugar & ECG.',
    popular: false,
    items: [
      '12-Lead Digital ECG',
      'Fasting & PP Blood Sugar',
      'Complete Lipid Profile & CBC',
      'Senior Physician Consultation'
    ]
  },
  {
    badge: 'Most Popular',
    title: 'Executive Cardiac Checkup',
    desc: 'Comprehensive heart, kidney & metabolic evaluation with Senior Cardiologist counseling.',
    popular: true,
    items: [
      'ECG + 2D Echocardiography + TMT',
      'HbA1c, Lipid, Renal (KFT) & Liver (LFT)',
      'Thyroid Profile (TSH) & Chest X-Ray',
      'Senior Cardiologist Review'
    ]
  },
  {
    badge: 'Senior Care (60+)',
    title: 'Senior Citizen Cardiac Plus',
    desc: 'Tailored for parents managing diabetes, hypertension, renal & bone wellness.',
    popular: false,
    items: [
      'ECG, 2D Echo & Serum Electrolytes',
      'Vitamin D, B12, Calcium & Uric Acid',
      'KFT, LFT, HbA1c & Urine Routine',
      'Diet & Medication Review'
    ]
  }
];

export const SCHEMES = [
  { code: 'MJPJAY', desc: 'Mahatma Jyotirao Phule Jan Arogya Yojana' },
  { code: 'PM-JAY', desc: 'Ayushman Bharat Pradhan Mantri Jan Arogya' },
  { code: 'ESIC', desc: "Employees' State Insurance Corporation" },
  { code: 'TPA & Mediclaim', desc: 'Star Health, Chola MS, Universal Sompo & Cashless TPAs' }
];
