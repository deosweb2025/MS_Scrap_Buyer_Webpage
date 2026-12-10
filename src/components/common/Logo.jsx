import React from 'react';

export default function Logo({ className = '', showSubtext = true }) {
  return (
    <a
      href="#home"
      aria-label="M S Scrap Buyer Home"
      className={`inline-flex items-center gap-3 group focus:outline-none ${className}`}
    >
      {/* Custom Industrial Monogram Mark */}
      <div className="relative w-11 h-11 shrink-0 rounded-xl bg-[#11151C] border border-amber-500/40 flex items-center justify-center shadow-lg shadow-amber-500/10 group-hover:border-amber-400 transition-colors duration-300">
        <svg
          viewBox="0 0 48 48"
          className="w-7 h-7"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M9 34V14L17 25L25 14V34"
            stroke="#F4F4F0"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M39 17.8C39 15.6 36.8 14 34.2 14C31.6 14 29.6 15.6 29.6 17.8C29.6 23.2 39.4 22 39.4 28.6C39.4 31.6 37 34 33.8 34C30.8 34 28.8 32.3 28.5 29.8"
            stroke="url(#msLogoGrad)"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="msLogoGrad" x1="28" y1="14" x2="40" y2="34" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F59E0B" />
              <stop offset="1" stopColor="#10B981" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Brand Wordmark */}
      <div className="flex flex-col leading-none">
        <span className="text-lg sm:text-xl font-bold tracking-tight text-[#F4F4F0] group-hover:text-amber-400 transition-colors duration-300">
          M S <span className="text-amber-400">Scrap Buyer</span>
        </span>
        {showSubtext && (
          <span className="text-[11px] uppercase tracking-[0.18em] text-zinc-400 mt-1">
            Park Street • Kolkata
          </span>
        )}
      </div>
    </a>
  );
}
