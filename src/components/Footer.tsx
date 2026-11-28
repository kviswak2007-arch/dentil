import { CLINIC_INFO } from '../data/clinicData';

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <p className="font-display text-lg font-bold text-slate-900">
              {CLINIC_INFO.name} — {CLINIC_INFO.subtitle}
            </p>
            <p className="mt-1 text-sm text-slate-600">
              {CLINIC_INFO.addressLine1}, Pothinamallayyapalem, Madhurawada, Visakhapatnam ·{' '}
              <a href={CLINIC_INFO.phoneHref} className="font-mono hover:text-teal-700 tabular-nums">
                {CLINIC_INFO.phoneDisplay}
              </a>
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a href="#treatments" className="hover:text-slate-900 transition-colors">
              Treatments
            </a>
            <a href="#doctors" className="hover:text-slate-900 transition-colors">
              Doctors
            </a>
            <a href="#location" className="hover:text-slate-900 transition-colors">
              Location &amp; Hours
            </a>
            <a href="#appointments" className="hover:text-slate-900 transition-colors">
              Appointments
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Shine Dental Clinic. Demonstration website concept.</p>
          <p>Prepared to showcase clinic location, contact details, and patient appointment flow.</p>
        </div>
      </div>
    </footer>
  );
}
