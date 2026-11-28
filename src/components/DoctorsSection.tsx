import { DOCTORS } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

export function DoctorsSection() {
  return (
    <section id="doctors" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl pb-10">
          <p className="text-sm font-medium text-teal-700 mb-2">Doctors &amp; Credentials</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
            Registered dental specialists dedicated to patient clarity
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            During every consultation, our doctors walk through visual tooth models and
            explain each step of treatment before beginning care.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            {DOCTORS.map((doctor) => (
              <article
                key={doctor.id}
                className="p-6 sm:p-7 rounded-2xl border border-slate-200 bg-slate-50/60 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {doctor.name}
                    </h3>
                    <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                      {doctor.regNumber}
                    </span>
                  </div>

                  <p className="mt-1 text-sm font-medium text-teal-700">
                    {doctor.role} · {doctor.credentials}
                  </p>

                  <p className="mt-3.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {doctor.focus}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
                  <span>Andhra Pradesh State Dental Council Registered</span>
                  <a
                    href="#appointments"
                    className="font-semibold text-teal-700 hover:text-teal-800 transition-colors whitespace-nowrap"
                  >
                    Book Consultation
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="h-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 flex flex-col">
              <div className="aspect-[3/4] bg-slate-100 overflow-hidden">
                <ClinicImage
                  src="/src/assets/images/clinic_photo_1.jpg"
                  alt="Consultation desk at Shine Dental Clinic with framed Dental Council certificates and patient tooth models"
                  fallbackTitle="Consultation Desk & Credentials"
                  aspectClassName="aspect-[3/4]"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 sm:p-6 bg-white border-t border-slate-200">
                <p className="text-sm font-semibold text-slate-900">
                  Patient Consultation &amp; Treatment Planning Desk
                </p>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  Featuring anatomical tooth models for explaining root canal and crown
                  procedures, alongside displayed State Dental Council registrations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
