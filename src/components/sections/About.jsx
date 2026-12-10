import React from 'react';
import { CheckCircle2, MapPin, Clock, Phone } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { siteData } from '../../data/siteData';

export default function About() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 overflow-hidden bg-[#F4F5F7] border-y border-slate-200/80"
    >
      {/* Bespoke Animated Background Effect for About Section */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {/* Drifting Architectural Blueprint Grid */}
        <div className="absolute -inset-12 about-animated-grid opacity-80" />

        {/* Floating Ambient Copper & Emerald Glows */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-amber-500/15 blur-[110px] about-orb-amber" />
        <div className="absolute -bottom-24 -right-24 w-[28rem] h-[28rem] rounded-full bg-emerald-500/12 blur-[120px] about-orb-emerald" />

        {/* Animated SVG Circuit / Recycling Flow Lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-35"
          viewBox="0 0 1200 600"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0 140 H280 L340 200 H760 L820 140 H1200"
            stroke="url(#aboutCircuitGrad)"
            strokeWidth="1.75"
            className="about-circuit-path"
          />
          <path
            d="M0 460 H360 L430 390 H840 L910 460 H1200"
            stroke="url(#aboutCircuitGrad2)"
            strokeWidth="1.75"
            className="about-circuit-path"
          />
          <defs>
            <linearGradient id="aboutCircuitGrad" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#D97706" />
              <stop offset="1" stopColor="#059669" />
            </linearGradient>
            <linearGradient id="aboutCircuitGrad2" x1="1200" y1="0" x2="0" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#059669" />
              <stop offset="1" stopColor="#D97706" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: AI-Generated About Image with Animated Border Frame */}
          <div className="lg:col-span-5 gsap-reveal">
            <div className="animated-border-card p-2.5 shadow-xl shadow-slate-900/10">
              <div className="relative rounded-xl overflow-hidden aspect-[4/5] bg-[#E2E8F0]">
                <img
                  src={siteData.about.image}
                  alt={siteData.about.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090B0E]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#090B0E]/85 backdrop-blur-md border border-white/15">
                  <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-wider">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Park Street Hub</span>
                  </div>
                  <p className="mt-1 text-sm text-[#F4F4F0] font-medium">
                    {siteData.shortAddress}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Copy & Highlights */}
          <div className="lg:col-span-7 space-y-6 gsap-reveal">
            <SectionHeading
              align="left"
              eyebrow={siteData.about.eyebrow}
              title="Direct, Transparent"
              highlight="Scrap Clearance in Kolkata"
            />

            <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
              {siteData.about.description}
            </p>
            <p className="text-base text-[#475569] leading-relaxed">
              {siteData.about.secondaryDescription}
            </p>

            {/* Operational Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {siteData.about.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-[#ECEFF4]/90 border border-slate-300/70 backdrop-blur-sm"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-[#0F172A]">{item}</span>
                </div>
              ))}
            </div>

            {/* Quick Action Strip */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href={siteData.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-[#F8F9FB] font-bold text-sm transition-colors shadow-lg shadow-amber-600/20"
              >
                <Phone className="w-4 h-4" />
                <span>Call {siteData.phone}</span>
              </a>
              <div className="inline-flex items-center gap-2 text-sm text-[#334155] px-4 py-3 rounded-xl bg-[#ECEFF4] border border-slate-300/80 font-medium">
                <Clock className="w-4 h-4 text-amber-600" />
                <span>{siteData.hoursSummary}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
