export type TreatmentCategory = 'All' | 'Preventive' | 'Restorative' | 'Cosmetic';

export interface TreatmentItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<TreatmentCategory, 'All'>;
  duration: string;
  visitNote: string;
  description: string;
}

export interface DoctorProfile {
  id: string;
  name: string;
  credentials: string;
  regNumber: string;
  role: string;
  focus: string;
}

export interface ClinicHourRow {
  day: string;
  hours: string;
  isClosed?: boolean;
  note?: string;
}

export const CLINIC_INFO = {
  name: 'Shine Dental Clinic',
  subtitle: 'Multispeciality & Implant Centre',
  phoneDisplay: '+91 88854 23181',
  phoneHref: 'tel:+918885423181',
  email: 'appointments@shinedentalclinic.in',
  addressLine1: 'Shop No. 2, 3rd Street (Beside J Studio)',
  addressLine2: 'Near 3rd Bus Stop, Pothinamallayyapalem, Madhurawada, Visakhapatnam 530041',
  fullAddress:
    'Shine Dental Clinic, Shop No. 2, 3rd Street (Beside J Studio), Near 3rd Bus Stop, Pothinamallayyapalem, Madhurawada, Visakhapatnam, Andhra Pradesh 530041',
  mapsUrl: 'https://maps.app.goo.gl/2Uq6qLnXEbLiJMcn8',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=17.8062609,83.3407099',
  landmarkNote: 'Located on 3rd Street right beside J Studio in Pothinamallayyapalem.',
  transitNote: 'Short walk from the 3rd Bus Stop in Pothinamallayyapalem, Madhurawada.',
  todayHours: '09:30 – 21:00',
};

export const CLINIC_HOURS: ClinicHourRow[] = [
  { day: 'Monday', hours: '09:30 – 13:30 · 16:30 – 21:00' },
  { day: 'Tuesday', hours: '09:30 – 13:30 · 16:30 – 21:00' },
  { day: 'Wednesday', hours: '09:30 – 13:30 · 16:30 – 21:00' },
  { day: 'Thursday', hours: '09:30 – 13:30 · 16:30 – 21:00' },
  { day: 'Friday', hours: '09:30 – 13:30 · 16:30 – 21:00' },
  { day: 'Saturday', hours: '09:30 – 14:00 · 16:30 – 21:00' },
  { day: 'Sunday', hours: 'By Prior Appointment', isClosed: true },
];

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'root-canal-care',
    number: '01',
    title: 'Root Canal Treatment (RCT) & Endodontics',
    category: 'Restorative',
    duration: '45 – 60 min',
    visitNote: 'Performed by MDS Root Canal Specialist',
    description:
      'Gentle single-sitting and multi-visit root canal therapy to relieve toothache, clear deep infection, and preserve your natural tooth comfortably.',
  },
  {
    id: 'dental-implants',
    number: '02',
    title: 'Dental Implants & Fixed Prosthodontics',
    category: 'Restorative',
    duration: '60 – 90 min',
    visitNote: 'Implantology specialist evaluation',
    description:
      'Permanent replacement for missing teeth using biocompatible implants and natural-looking fixed prostheses built for comfortable chewing.',
  },
  {
    id: 'crowns-bridges',
    number: '03',
    title: 'Ceramic Crowns & Bridges Fixing',
    category: 'Restorative',
    duration: '45 min',
    visitNote: 'Tooth-matched ceramic finish',
    description:
      'Precision-fitted zirconia and porcelain crowns or multi-unit bridges that reinforce root-canal-treated teeth and close gaps seamlessly.',
  },
  {
    id: 'cosmetic-reshaping',
    number: '04',
    title: 'Cosmetic Dentistry & Tooth Reshaping',
    category: 'Cosmetic',
    duration: '45 – 60 min',
    visitNote: 'Smile aesthetics consultation',
    description:
      'Conservative enamel contouring, composite bonding, and whitening treatments planned for balanced, natural-looking smiles.',
  },
  {
    id: 'scaling-bleeding-gums',
    number: '05',
    title: 'Ultrasonic Scaling & Bleeding Gums Treatment',
    category: 'Preventive',
    duration: '30 – 45 min',
    visitNote: 'Routine hygiene & gum care',
    description:
      'Thorough plaque and tartar removal alongside targeted periodontal care to stop gum bleeding, sensitivity, and bad breath.',
  },
  {
    id: 'general-checkup',
    number: '06',
    title: 'Comprehensive Dental Checkup & Family Care',
    category: 'Preventive',
    duration: '30 min',
    visitNote: 'All age groups welcome',
    description:
      'Complete oral examination, cavity fillings, pediatric checkups, and prompt consultation for sudden dental pain or swelling.',
  },
];

export const DOCTORS: DoctorProfile[] = [
  {
    id: 'dr-vignatha',
    name: 'Dr. P. Vignatha',
    credentials: 'MDS, FCE, DIP.IMP',
    regNumber: 'Regd. No: A-16100',
    role: 'Root Canal Specialist & Implantologist',
    focus:
      'Specializes in painless root canal treatment, fellowship-level clinical endodontics, and single or multiple dental implant restorations.',
  },
  {
    id: 'dr-krishna',
    name: 'Dr. M. Krishna',
    credentials: 'BDS',
    regNumber: 'Regd. No: A-8699',
    role: 'Cosmetic Dental Surgeon',
    focus:
      'Focuses on cosmetic tooth reshaping, ceramic crowns and bridges, restorative fillings, and comprehensive family dental care.',
  },
];

export const FIRST_VISIT_CHECKLIST = [
  'Bring any previous dental X-rays or medical prescriptions if available',
  'Let the doctor know about tooth sensitivity, diabetes, or blood-thinning medication',
  'Receive a clear explanation on tooth models along with estimated treatment stages',
  'Walk-ins are welcome during clinic hours; calling ahead helps minimize waiting time',
];

export const TIME_WINDOWS = [
  { id: 'morning', label: 'Morning', range: '09:30 – 13:30' },
  { id: 'evening-early', label: 'Evening', range: '16:30 – 18:30' },
  { id: 'evening-late', label: 'Late Evening', range: '18:30 – 21:00' },
];
