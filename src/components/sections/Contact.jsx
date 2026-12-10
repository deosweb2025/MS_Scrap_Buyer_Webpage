import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, ExternalLink } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { siteData } from '../../data/siteData';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    scrapType: 'Office Scrap',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const text = `Hello M S Scrap Buyer,\nName: ${formState.name}\nPhone: ${formState.phone}\nScrap Type: ${formState.scrapType}\nDetails: ${formState.message || 'Need pickup quote in Kolkata'}`;
    window.open(
      `${siteData.whatsappHref}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#ECEFF4] border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="gsap-reveal">
          <SectionHeading
            eyebrow="Contact & Location"
            title="Schedule a Scrap"
            highlight="Pickup in Kolkata"
            description="Reach M S Scrap Buyer by phone, WhatsApp, email, or visit our Park Street location. Open Monday through Sunday from 7:00 AM to 11:30 PM."
          />
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Contact Info + Business Hours + Map */}
          <div className="lg:col-span-6 flex flex-col gap-6 gsap-reveal">
            <div className="animated-border-card p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <a
                  href={siteData.phoneHref}
                  className="p-4 rounded-xl bg-[#ECEFF4]/80 border border-slate-200 hover:border-amber-600/50 transition-colors group"
                >
                  <Phone className="w-5 h-5 text-amber-600 mb-2" />
                  <p className="text-xs uppercase tracking-wider text-[#64748B]">Phone</p>
                  <p className="text-base font-bold text-[#0F172A] group-hover:text-amber-700 transition-colors mt-0.5">
                    {siteData.phone}
                  </p>
                </a>

                <a
                  href={siteData.emailHref}
                  className="p-4 rounded-xl bg-[#ECEFF4]/80 border border-slate-200 hover:border-amber-600/50 transition-colors group"
                >
                  <Mail className="w-5 h-5 text-amber-600 mb-2" />
                  <p className="text-xs uppercase tracking-wider text-[#64748B]">Email</p>
                  <p className="text-sm sm:text-base font-bold text-[#0F172A] group-hover:text-amber-700 transition-colors mt-0.5 break-all">
                    {siteData.email}
                  </p>
                </a>
              </div>

              {/* Address */}
              <div className="p-4 rounded-xl bg-[#ECEFF4]/80 border border-slate-200 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#64748B]">Address</p>
                    <p className="text-sm sm:text-base font-medium text-[#0F172A] mt-0.5">
                      {siteData.address}
                    </p>
                  </div>
                </div>
                <a
                  href={siteData.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Google Maps location"
                  className="shrink-0 p-2 rounded-lg bg-amber-600/15 text-amber-700 hover:bg-amber-600 hover:text-[#F8F9FB] transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {/* Business Hours */}
              <div className="p-4 rounded-xl bg-[#ECEFF4]/80 border border-slate-200">
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                    Business Hours (Open 7 Days)
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm">
                  {siteData.businessHours.map((row) => (
                    <div
                      key={row.day}
                      className="flex items-center justify-between py-1 border-b border-slate-200/80 last:border-b-0"
                    >
                      <span className="text-[#0F172A] font-medium">{row.day}</span>
                      <span className="text-[#475569]">{row.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="animated-border-card p-2 flex-1 min-h-[240px]">
              <iframe
                title="M S Scrap Buyer Location Map"
                src={siteData.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[230px] rounded-xl border-0 transition-all duration-500"
              />
            </div>
          </div>

          {/* Right: Interactive WhatsApp Quote Form */}
          <div className="lg:col-span-6 gsap-reveal">
            <form
              onSubmit={handleWhatsAppSubmit}
              className="animated-border-card p-6 sm:p-8 h-full flex flex-col justify-between space-y-6"
            >
              <div>
                <h3 className="text-2xl font-bold text-[#0F172A]">
                  Request a Quick Scrap Quote
                </h3>
                <p className="mt-2 text-sm text-[#475569]">
                  Fill in your details below and send your inquiry directly to our WhatsApp desk for a fast response.
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-[#334155] mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full px-4 py-3 rounded-xl bg-[#EEF1F5] border border-slate-300 text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-amber-600 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-medium text-[#334155] mb-1.5">
                      Mobile Number
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={formState.phone}
                      onChange={handleChange}
                      placeholder="Enter your mobile number"
                      className="w-full px-4 py-3 rounded-xl bg-[#EEF1F5] border border-slate-300 text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-amber-600 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-type" className="block text-sm font-medium text-[#334155] mb-1.5">
                      Scrap Category
                    </label>
                    <select
                      id="contact-type"
                      name="scrapType"
                      value={formState.scrapType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-[#EEF1F5] border border-slate-300 text-[#0F172A] focus:outline-none focus:border-amber-600 transition-colors"
                    >
                      <option value="Office Scrap">Office Scrap</option>
                      <option value="Computer & IT Scrap">Computer &amp; IT Scrap</option>
                      <option value="Battery Scrap">Battery Scrap</option>
                      <option value="AC Scrap">AC Scrap</option>
                      <option value="Iron & Steel Scrap">Iron &amp; Steel Scrap</option>
                      <option value="Industrial Scrap">Industrial Scrap</option>
                      <option value="Mixed / Other Scrap">Mixed / Other Scrap</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-[#334155] mb-1.5">
                      Location &amp; Scrap Details
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formState.message}
                      onChange={handleChange}
                      placeholder="Share your Kolkata area and approximate quantity or items..."
                      className="w-full px-4 py-3 rounded-xl bg-[#EEF1F5] border border-slate-300 text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-amber-600 transition-colors resize-none"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-[#F8F9FB] font-bold text-base transition-colors cursor-pointer shadow-lg shadow-amber-600/20"
                >
                  <Send className="w-4 h-4" />
                  <span>Send via WhatsApp</span>
                </button>
                <a
                  href={siteData.emailHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#E2E8F0] hover:bg-slate-300 border border-slate-300 text-[#0F172A] font-semibold text-sm transition-colors"
                >
                  <Mail className="w-4 h-4 text-amber-700" />
                  <span>Email Us</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
