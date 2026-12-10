import React from 'react';
import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';
import Logo from '../common/Logo';
import { siteData } from '../../data/siteData';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 footer-ambient-glow">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-zinc-100 leading-relaxed">
              Trusted buyer of office scrap, computer &amp; IT hardware, batteries, AC units, iron, and industrial scrap across Kolkata.
            </p>
          </div>

          {/* Navigation Column (5 Navbar Sections) */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-amber-400 mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteData.navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-zinc-100 hover:text-amber-300 transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Scrap Categories */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-amber-400 mb-4">
              Scrap We Buy
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-100">
              <li>Office &amp; Commercial Scrap</li>
              <li>Computer &amp; IT Hardware</li>
              <li>Battery &amp; UPS Scrap</li>
              <li>AC &amp; Cooling Units</li>
              <li>Iron &amp; Industrial Scrap</li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="space-y-3 text-sm">
            <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-amber-400 mb-4">
              Reach Us
            </h3>
            <a
              href={siteData.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2.5 text-zinc-100 hover:text-amber-300 transition-colors"
            >
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{siteData.address}</span>
            </a>
            <a
              href={siteData.phoneHref}
              className="flex items-center gap-2.5 text-zinc-100 hover:text-amber-300 transition-colors"
            >
              <Phone className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{siteData.phone}</span>
            </a>
            <a
              href={siteData.emailHref}
              className="flex items-center gap-2.5 text-zinc-100 hover:text-amber-300 transition-colors break-all"
            >
              <Mail className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{siteData.email}</span>
            </a>
            <div className="flex items-start gap-2.5 text-zinc-200">
              <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{siteData.hoursSummary}</span>
            </div>
            <a
              href={siteData.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200 pt-1"
            >
              <span>View on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Lower Footer Bar — Centered, No "All Rights Reserved", Exact Required Credit Link */}
        <div className="pt-8 text-center">
          <p className="text-sm text-zinc-200 text-center">
            {siteData.businessName} &bull; Park Street, Kolkata &bull; Designed &amp; Developed by
            <a
              href="https://www.teamdeoskolkata.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold hover:text-red-700 transition-colors duration-300 ml-1"
            >
              Digital Exposure Online Service
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
