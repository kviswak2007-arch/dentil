import { useEffect, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  Phone,
  Bus,
  Navigation,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import {
  CLINIC_HOURS,
  CLINIC_INFO,
  FIRST_VISIT_CHECKLIST,
  TIME_WINDOWS,
  TREATMENTS,
} from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

interface LocationAndBookingSectionProps {
  selectedTreatment: string;
}

type LandmarkFocus = 'clinic' | 'landmark' | 'bus';

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  patientType: 'New Patient' | 'Returning Patient';
  treatment: string;
  preferredDate: string;
  timeWindow: string;
  notes: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  preferredDate?: string;
}

function getDefaultDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  if (date.getDay() === 0) {
    date.setDate(date.getDate() + 1);
  }
  return date.toISOString().split('T')[0];
}

export function LocationAndBookingSection({
  selectedTreatment,
}: LocationAndBookingSectionProps) {
  const [copiedField, setCopiedField] = useState<'address' | 'phone' | 'email' | null>(null);
  const [landmarkFocus, setLandmarkFocus] = useState<LandmarkFocus>('clinic');

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    phone: '',
    email: '',
    patientType: 'New Patient',
    treatment: selectedTreatment || TREATMENTS[0].title,
    preferredDate: getDefaultDate(),
    timeWindow: TIME_WINDOWS[0].id,
    notes: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (selectedTreatment) {
      setValues((prev) => ({ ...prev, treatment: selectedTreatment }));
      setSubmittedRef(null);
    }
  }, [selectedTreatment]);

  const handleCopy = async (value: string, field: 'address' | 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digits = values.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.preferredDate) {
      nextErrors.preferredDate = 'Please choose a preferred appointment date.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const refCode = `SDC-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refCode);
  };

  const selectedWindowObj =
    TIME_WINDOWS.find((w) => w.id === values.timeWindow) ?? TIME_WINDOWS[0];

  return (
    <section id="location" className="py-16 lg:py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl pb-10">
          <p className="text-sm font-medium text-teal-700 mb-2">
            Visit &amp; Appointment Desk
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
            Location, contact details, and online booking
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Find Shine Dental Clinic in Pothinamallayyapalem, Madhurawada, check daily
            morning and evening hours, or submit an appointment request.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Location, Exterior Photo, Interactive Locator Map, Hours & Contact */}
          <div id="contact" className="lg:col-span-6 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 bg-white space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    Clinic Address &amp; Directions
                  </h3>
                  <p className="mt-2 text-base font-medium text-slate-900">
                    {CLINIC_INFO.addressLine1}
                  </p>
                  <p className="text-sm text-slate-600">{CLINIC_INFO.addressLine2}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(CLINIC_INFO.fullAddress, 'address')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
                  >
                    {copiedField === 'address' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        Copy Address
                      </>
                    )}
                  </button>

                  <a
                    href={CLINIC_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
                  >
                    Open in Maps
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Clinic Storefront Exterior Photo + Locator Map */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
                <div className="sm:col-span-5 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                  <div className="aspect-[3/4] h-full">
                    <ClinicImage
                      src="/src/assets/images/clinic_photo_2.jpg"
                      alt="Exterior entrance and signboard of Shine Dental Multispeciality and Implant Centre on 3rd Street, Pothinamallayyapalem"
                      fallbackTitle="Clinic Storefront"
                      aspectClassName="aspect-[3/4]"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="sm:col-span-7 rounded-xl border border-slate-200 bg-slate-50 overflow-hidden flex flex-col justify-between">
                  <div className="px-4 py-3 border-b border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-slate-600">
                      Madhurawada Locator
                    </span>
                    <div
                      role="group"
                      aria-label="Highlight nearby landmarks"
                      className="inline-flex items-center gap-1 p-0.5 bg-slate-100 rounded-md"
                    >
                      <button
                        type="button"
                        onClick={() => setLandmarkFocus('clinic')}
                        className={`px-2 py-1 text-[11px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                          landmarkFocus === 'clinic'
                            ? 'bg-white text-teal-800 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Clinic
                      </button>
                      <button
                        type="button"
                        onClick={() => setLandmarkFocus('landmark')}
                        className={`px-2 py-1 text-[11px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                          landmarkFocus === 'landmark'
                            ? 'bg-white text-teal-800 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        J Studio
                      </button>
                      <button
                        type="button"
                        onClick={() => setLandmarkFocus('bus')}
                        className={`px-2 py-1 text-[11px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                          landmarkFocus === 'bus'
                            ? 'bg-white text-teal-800 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Bus Stop
                      </button>
                    </div>
                  </div>

                  <div className="p-3 flex-1 flex flex-col justify-between">
                    <svg
                      viewBox="0 0 360 220"
                      className="w-full h-auto block rounded-lg bg-slate-100/80"
                      role="img"
                      aria-label="Street guide showing Shine Dental Clinic on 3rd Street beside J Studio near Pothinamallayyapalem Bus Stop"
                    >
                      <rect x="14" y="14" width="96" height="72" rx="6" fill="#E2E8F0" opacity="0.65" />
                      <rect x="134" y="14" width="110" height="72" rx="6" fill="#E2E8F0" opacity="0.7" />
                      <rect x="268" y="14" width="78" height="72" rx="6" fill="#E2E8F0" opacity="0.65" />
                      <rect x="14" y="122" width="96" height="82" rx="6" fill="#E2E8F0" opacity="0.65" />
                      <rect x="134" y="122" width="110" height="82" rx="6" fill="#E2E8F0" opacity="0.65" />
                      <rect x="268" y="122" width="78" height="82" rx="6" fill="#E2E8F0" opacity="0.65" />

                      {/* Roads */}
                      <rect x="0" y="92" width="360" height="22" fill="#FFFFFF" />
                      <rect x="112" y="0" width="20" height="220" fill="#FFFFFF" />
                      <rect x="246" y="0" width="20" height="220" fill="#FFFFFF" />

                      <text x="188" y="107" textAnchor="middle" fill="#64748B" fontSize="9" fontWeight="600">
                        PM PALEM 3RD STREET
                      </text>
                      <text
                        x="122"
                        y="165"
                        textAnchor="middle"
                        fill="#64748B"
                        fontSize="8"
                        fontWeight="600"
                        transform="rotate(-90 122 165)"
                      >
                        MAIN RD
                      </text>

                      {/* J Studio Landmark */}
                      <g opacity={landmarkFocus === 'landmark' ? 1 : 0.72}>
                        <rect
                          x="26"
                          y="32"
                          width="72"
                          height="36"
                          rx="6"
                          fill={landmarkFocus === 'landmark' ? '#0F766E' : '#334155'}
                        />
                        <text x="62" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700">
                          J Studio
                        </text>
                        <text x="62" y="60" textAnchor="middle" fill="#CBD5E1" fontSize="8">
                          Adjacent
                        </text>
                      </g>

                      {/* Bus Stop Marker */}
                      <g opacity={landmarkFocus === 'bus' ? 1 : 0.72}>
                        <rect
                          x="150"
                          y="145"
                          width="82"
                          height="36"
                          rx="6"
                          fill={landmarkFocus === 'bus' ? '#0F766E' : '#334155'}
                        />
                        <text x="191" y="161" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700">
                          3RD BUS STOP
                        </text>
                        <text x="191" y="173" textAnchor="middle" fill="#CBD5E1" fontSize="8">
                          PM Palem
                        </text>
                      </g>

                      {/* Shine Dental Clinic Pin */}
                      <g>
                        <rect
                          x="140"
                          y="28"
                          width="98"
                          height="50"
                          rx="8"
                          fill={landmarkFocus === 'clinic' ? '#0F766E' : '#0F172A'}
                        />
                        <text x="189" y="49" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
                          Shine Dental
                        </text>
                        <text x="189" y="64" textAnchor="middle" fill="#CCFBF1" fontSize="8">
                          Shop No. 2 · Ground
                        </text>
                        <circle
                          cx="189"
                          cy="88"
                          r="5"
                          fill={landmarkFocus === 'clinic' ? '#0F766E' : '#0F172A'}
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        />
                      </g>
                    </svg>

                    <div className="mt-3 space-y-2 text-xs text-slate-600">
                      <div className="flex items-start gap-2">
                        <Navigation className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{CLINIC_INFO.landmarkNote}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Bus className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{CLINIC_INFO.transitNote}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Contact Channels */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Phone className="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
                      Clinic Phone
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(CLINIC_INFO.phoneDisplay, 'phone')}
                      className="text-xs font-medium text-teal-700 hover:text-teal-800 cursor-pointer"
                    >
                      {copiedField === 'phone' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="mt-1.5 block font-mono text-sm font-semibold text-slate-900 hover:text-teal-700 tabular-nums"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
                      Google Maps
                    </span>
                    <a
                      href={CLINIC_INFO.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-teal-700 hover:text-teal-800"
                    >
                      Get Directions
                    </a>
                  </div>
                  <a
                    href={CLINIC_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 block font-mono text-xs font-semibold text-slate-900 hover:text-teal-700 tabular-nums truncate"
                  >
                    17.8063° N, 83.3407° E · Madhurawada
                  </a>
                </div>
              </div>
            </div>

            {/* Opening Hours Table */}
            <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between gap-4 mb-5">
                <h3 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-teal-700" aria-hidden="true" />
                  Clinic Timings
                </h3>
                <span className="text-xs text-slate-500">Call ahead for urgent slots</span>
              </div>

              <dl className="divide-y divide-slate-100 text-sm">
                {CLINIC_HOURS.map((row) => (
                  <div
                    key={row.day}
                    className="py-2.5 flex items-center justify-between gap-4"
                  >
                    <dt className="font-medium text-slate-700">{row.day}</dt>
                    <dd
                      className={`font-mono text-xs sm:text-sm tabular-nums ${
                        row.isClosed ? 'text-slate-500' : 'text-slate-900 font-medium'
                      }`}
                    >
                      {row.hours}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Column: Interactive Appointment Request & First Visit Guide */}
          <div id="appointments" className="lg:col-span-6 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 bg-white">
              {submittedRef ? (
                <div className="py-4 space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-teal-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-mono font-medium text-teal-700 tabular-nums">
                        Request Reference · {submittedRef}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold text-slate-900">
                        Appointment request received
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        Thank you, {values.fullName}. Clinic reception will contact{' '}
                        <span className="font-mono font-medium text-slate-900 tabular-nums">
                          {values.phone}
                        </span>{' '}
                        shortly to confirm your exact appointment slot.
                      </p>
                    </div>
                  </div>

                  <dl className="border-t border-b border-slate-200 py-4 space-y-2.5 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Patient Status</dt>
                      <dd className="font-medium text-slate-900">{values.patientType}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Visit Reason</dt>
                      <dd className="font-medium text-slate-900 text-right">
                        {values.treatment}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Preferred Window</dt>
                      <dd className="font-mono font-medium text-slate-900 tabular-nums text-right">
                        {values.preferredDate} · {selectedWindowObj.label} (
                        {selectedWindowObj.range})
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="px-5 py-2.5 text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors cursor-pointer"
                    >
                      Request Another Visit
                    </button>
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="text-sm font-medium text-slate-700 hover:text-teal-700 underline-offset-4 hover:underline"
                    >
                      Or call directly: {CLINIC_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      Request an Appointment
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Choose a morning or evening slot, or call{' '}
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="font-mono font-medium text-teal-700 hover:underline tabular-nums"
                      >
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                      .
                    </p>
                  </div>

                  {/* Patient Type Segmented Switch */}
                  <div>
                    <span className="block text-xs font-medium text-slate-700 mb-2">
                      Patient Status
                    </span>
                    <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
                      {(['New Patient', 'Returning Patient'] as const).map((type) => {
                        const active = values.patientType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() =>
                              setValues((prev) => ({ ...prev, patientType: type }))
                            }
                            className={`py-2 px-3 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                              active
                                ? 'bg-white text-slate-900 shadow-sm'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="patient-name"
                      type="text"
                      value={values.fullName}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, fullName: e.target.value }));
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="e.g., Sai Kiran"
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700 ${
                        errors.fullName ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Phone & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="patient-phone"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Mobile Number
                      </label>
                      <input
                        id="patient-phone"
                        type="tel"
                        value={values.phone}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="+91 98765 43210"
                        className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700 ${
                          errors.phone ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="patient-email"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Email (Optional)
                      </label>
                      <input
                        id="patient-email"
                        type="email"
                        value={values.email}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@example.com"
                        className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700 ${
                          errors.email ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Treatment Selection */}
                  <div>
                    <label
                      htmlFor="treatment-select"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Treatment or Reason for Visit
                    </label>
                    <select
                      id="treatment-select"
                      value={values.treatment}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, treatment: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                    >
                      {TREATMENTS.map((item) => (
                        <option key={item.id} value={item.title}>
                          {item.title}
                        </option>
                      ))}
                      <option value="Toothache / Urgent Dental Consultation">
                        Toothache / Urgent Dental Consultation
                      </option>
                    </select>
                  </div>

                  {/* Date & Time Window */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="preferred-date"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Preferred Date
                      </label>
                      <input
                        id="preferred-date"
                        type="date"
                        value={values.preferredDate}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, preferredDate: e.target.value }));
                          if (errors.preferredDate)
                            setErrors((prev) => ({ ...prev, preferredDate: undefined }));
                        }}
                        className={`w-full px-3.5 py-2.5 text-sm font-mono text-slate-900 bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700 ${
                          errors.preferredDate ? 'border-red-600' : 'border-slate-300'
                        }`}
                      />
                      {errors.preferredDate && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>

                    <div>
                      <span className="block text-xs font-medium text-slate-700 mb-1.5">
                        Preferred Session
                      </span>
                      <div className="grid grid-cols-3 gap-1.5">
                        {TIME_WINDOWS.map((slot) => {
                          const active = values.timeWindow === slot.id;
                          return (
                            <button
                              key={slot.id}
                              type="button"
                              onClick={() =>
                                setValues((prev) => ({ ...prev, timeWindow: slot.id }))
                              }
                              className={`py-2 px-1.5 text-center rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                                active
                                  ? 'border-teal-700 bg-teal-50 text-teal-800'
                                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                              }`}
                            >
                              {slot.label}
                            </button>
                          );
                        })}
                      </div>
                      <p className="mt-1 text-[11px] font-mono text-slate-500 tabular-nums">
                        Session hours: {selectedWindowObj.range}
                      </p>
                    </div>
                  </div>

                  {/* Optional Notes */}
                  <div>
                    <label
                      htmlFor="patient-notes"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Optional Notes (Pain, Sensitivity, or Preferred Doctor)
                    </label>
                    <textarea
                      id="patient-notes"
                      rows={2}
                      value={values.notes}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, notes: e.target.value }))
                      }
                      placeholder="e.g., Prefer evening consultation with Dr. Vignatha"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
                  >
                    Confirm Appointment Request
                  </button>
                </form>
              )}
            </div>

            {/* First Visit Information */}
            <div className="p-6 sm:p-7 rounded-2xl border border-slate-200 bg-white">
              <h3 className="font-display text-base font-bold text-slate-900">
                Helpful Information Before Visiting
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-slate-600">
                {FIRST_VISIT_CHECKLIST.map((item, idx) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-medium text-teal-700 mt-0.5 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
