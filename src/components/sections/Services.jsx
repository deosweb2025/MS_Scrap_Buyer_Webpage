import React from 'react';
import {
  Building2,
  Cpu,
  BatteryCharging,
  Factory,
  Hammer,
  Wind,
  Layers,
  MapPin,
  Award,
  Truck,
  ArrowUpRight,
  Cable,
  Recycle,
} from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { siteData } from '../../data/siteData';

const iconMap = {
  Building2,
  Cpu,
  BatteryCharging,
  Factory,
  Hammer,
  Wind,
  Layers,
  MapPin,
  Award,
  Truck,
  Cable,
  Recycle,
};

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-[#ECEFF4] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="gsap-reveal">
          <SectionHeading
            eyebrow="Our Services"
            title="Complete Scrap Buying"
            highlight="Solutions in Kolkata"
            description="From single-unit AC or battery disposal to full-floor office dismantling and industrial iron clearance, M S Scrap Buyer offers fair market rates across every category."
          />
        </div>

        {/* Services Grid with Animated Card Border Effect */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 gsap-stagger-grid">
          {siteData.services.map((service) => {
            const IconComponent = iconMap[service.icon] || Layers;
            const whatsappInquiry = `${siteData.whatsappHref}?text=${encodeURIComponent(
              `Hello M S Scrap Buyer, I would like to inquire about: ${service.title}`
            )}`;

            return (
              <article
                key={service.id}
                className="animated-border-card gsap-stagger-item group p-6 sm:p-7 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-amber-600/10 border border-amber-600/25 flex items-center justify-center text-amber-700 group-hover:bg-amber-600 group-hover:text-[#F8F9FB] transition-colors duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#E2E8F0]/70 text-[#475569] border border-slate-300/70">
                      {service.shortTag}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#0F172A] group-hover:text-amber-700 transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between">
                  <a
                    href={whatsappInquiry}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-600 transition-colors"
                  >
                    <span>Get Quote on WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
