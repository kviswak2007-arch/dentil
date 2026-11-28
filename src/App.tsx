/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TreatmentsSection } from './components/TreatmentsSection';
import { DoctorsSection } from './components/DoctorsSection';
import { LocationAndBookingSection } from './components/LocationAndBookingSection';
import { Footer } from './components/Footer';
import { TREATMENTS } from './data/clinicData';

export default function App() {
  const [selectedTreatment, setSelectedTreatment] = useState<string>(TREATMENTS[0].title);

  const scrollToAppointments = () => {
    const el = document.getElementById('appointments');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectTreatment = (treatmentTitle: string) => {
    setSelectedTreatment(treatmentTitle);
    scrollToAppointments();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-teal-700 focus:text-white focus:rounded-md focus:text-sm"
      >
        Skip to main content
      </a>

      <Header onBookClick={scrollToAppointments} />

      <main id="main-content" className="flex-1">
        <HeroSection onBookClick={scrollToAppointments} />
        <TreatmentsSection onSelectTreatment={handleSelectTreatment} />
        <DoctorsSection />
        <LocationAndBookingSection selectedTreatment={selectedTreatment} />
      </main>

      <Footer />
    </div>
  );
}
