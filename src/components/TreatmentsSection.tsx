import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { TREATMENTS, TreatmentCategory } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

interface TreatmentsSectionProps {
  onSelectTreatment: (treatmentTitle: string) => void;
}

const CATEGORIES: TreatmentCategory[] = ['All', 'Preventive', 'Restorative', 'Cosmetic'];

export function TreatmentsSection({ onSelectTreatment }: TreatmentsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<TreatmentCategory>('All');

  const filteredTreatments =
    activeCategory === 'All'
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === activeCategory);

  return (
    <section id="treatments" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-teal-700 mb-2">Clinical Services</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              Multispeciality care tailored to every patient
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter dental treatments by category"
            className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 divide-y divide-slate-200 border-t border-b border-slate-200 bg-white rounded-xl px-6 sm:px-8">
            {filteredTreatments.map((item) => (
              <article key={item.id} className="py-7 first:pt-7 last:pb-7">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-slate-900">
                    <span className="font-mono text-sm font-medium text-teal-700 mr-2.5 tabular-nums">
                      {item.number}.
                    </span>
                    {item.title}
                  </h3>

                  <div className="flex items-center gap-2 text-xs text-slate-500 shrink-0 tabular-nums">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.duration}</span>
                  </div>
                </div>

                <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs font-medium text-slate-500">{item.visitNote}</span>

                  <button
                    type="button"
                    onClick={() => onSelectTreatment(item.title)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded-sm"
                  >
                    Book this visit
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
              <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                <ClinicImage
                  src="/src/assets/images/clinic_photo_4.jpg"
                  alt="Full view of the dental treatment suite and consultation space at Shine Dental Clinic"
                  fallbackTitle="Shine Dental Clinic Treatment Suite"
                  aspectClassName="aspect-[4/3]"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-7">
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  Equipped for comfortable clinical care
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Our treatment area is set up for endodontic, restorative, and cosmetic
                  procedures with dedicated operatory lighting, privacy curtaining, and
                  hygienic instrument handling.
                </p>

                <dl className="mt-6 pt-5 border-t border-slate-200 grid grid-cols-2 gap-4">
                  <div>
                    <dt className="text-xs text-slate-500">Specialists</dt>
                    <dd className="mt-1 font-mono text-base font-semibold text-slate-900 tabular-nums">
                      MDS &amp; BDS
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Appointment Line</dt>
                    <dd className="mt-1 font-mono text-base font-semibold text-slate-900 tabular-nums">
                      88854 23181
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
              <div className="aspect-[3/4] bg-slate-100 overflow-hidden">
                <ClinicImage
                  src="/src/assets/images/clinic_photo_3.jpg"
                  alt="Dental operatory chair and clinical instruments inside Shine Dental Clinic"
                  fallbackTitle="Dental Operatory Chair"
                  aspectClassName="aspect-[3/4]"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
