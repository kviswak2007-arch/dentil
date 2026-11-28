import { useEffect, useRef, useState } from 'react';
import { ArrowRight, MapPin, Pause, Play } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced && videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section id="top" className="bg-white border-b border-slate-200">
      {/* Uncluttered Full-Bleed Looping Video Hero */}
      <div className="relative overflow-hidden bg-slate-950 min-h-[540px] lg:min-h-[620px] flex items-end">
        <video
          ref={videoRef}
          src="/src/assets/videos/hero_clinic.mp4"
          poster="/src/assets/images/hero_video_poster.jpg"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Light Bottom-Only Scrim so the Video Stays Bright and Clear */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent"
        />

        <div className="relative z-10 max-w-6xl w-full mx-auto px-6 py-12 lg:py-16">
          <div className="max-w-2xl">
            <h1 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold tracking-tight text-white leading-[1.1] text-balance drop-shadow-sm">
              Specialist root canal, implant, and cosmetic dental care.
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-600 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                Request an Appointment
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#location"
                className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-white bg-slate-950/45 hover:bg-slate-950/65 rounded-lg backdrop-blur-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
              >
                <MapPin className="w-4 h-4 text-teal-300" aria-hidden="true" />
                Location &amp; Directions
              </a>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={togglePlayback}
          aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
          className="absolute bottom-5 right-5 z-10 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-slate-950/60 hover:bg-slate-950 text-white border border-white/20 backdrop-blur-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Play className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Quick-Info Strip Directly Below Hero */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-xl bg-slate-50/70 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
          <div className="p-5 sm:p-6">
            <p className="text-xs font-medium text-slate-500">Clinic Hours (Mon – Sat)</p>
            <p className="mt-1.5 font-mono text-base font-medium text-slate-900 tabular-nums">
              09:30 – 13:30 · 16:30 – 21:00
            </p>
            <p className="mt-1 text-xs text-slate-600">Morning &amp; evening sessions</p>
          </div>

          <div className="p-5 sm:p-6">
            <p className="text-xs font-medium text-slate-500">Call for Appointments</p>
            <a
              href={CLINIC_INFO.phoneHref}
              className="mt-1.5 block font-mono text-base font-medium text-teal-700 hover:text-teal-800 tabular-nums transition-colors"
            >
              {CLINIC_INFO.phoneDisplay}
            </a>
            <p className="mt-1 text-xs text-slate-600">Tap to call clinic reception</p>
          </div>

          <div className="p-5 sm:p-6">
            <p className="text-xs font-medium text-slate-500">Clinic Location</p>
            <p className="mt-1.5 text-sm font-semibold text-slate-900">
              {CLINIC_INFO.addressLine1}
            </p>
            <p className="mt-1 text-xs text-slate-600">Pothinamallayyapalem, Madhurawada</p>
          </div>

          <div className="p-5 sm:p-6">
            <p className="text-xs font-medium text-slate-500">Specialists On-Site</p>
            <p className="mt-1.5 text-sm font-semibold text-slate-900">
              Dr. P. Vignatha &amp; Dr. M. Krishna
            </p>
            <p className="mt-1 text-xs text-slate-600">MDS Implantologist · Cosmetic Surgeon</p>
          </div>
        </div>
      </div>
    </section>
  );
}
