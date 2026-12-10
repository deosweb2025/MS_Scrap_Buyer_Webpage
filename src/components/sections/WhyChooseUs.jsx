import React from 'react';
import SectionHeading from '../common/SectionHeading';
import { siteData } from '../../data/siteData';

export default function WhyChooseUs() {
  return (
    <section className="py-20 sm:py-24 bg-[#F4F5F7] border-y border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="gsap-reveal">
          <SectionHeading
            eyebrow="How It Works"
            title="Simple 4-Step"
            highlight="Scrap Pickup Process"
            description="We keep scrap selling straightforward, transparent, and fast—whether it is a single home AC or a full commercial office clearance."
          />
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 gsap-stagger-grid">
          {siteData.processSteps.map((item) => (
            <div
              key={item.step}
              className="animated-border-card gsap-stagger-item p-6 flex flex-col justify-between"
            >
              <div>
                <span className="inline-block text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-emerald-600">
                  {item.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#0F172A]">{item.title}</h3>
                <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
