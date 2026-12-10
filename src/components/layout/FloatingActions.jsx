import React from 'react';
import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { siteData } from '../../data/siteData';

export default function FloatingActions() {
  return (
    <div
      className="fixed bottom-5 right-5 z-40 flex flex-col gap-3"
      aria-label="Quick contact actions"
    >
      {/* Floating WhatsApp Button — Icon Only */}
      <motion.a
        href={siteData.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="WhatsApp"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.94 }}
        className="relative w-13 h-13 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xl shadow-[#25D366]/30 hover:shadow-[#25D366]/50 transition-shadow focus:outline-none focus:ring-2 focus:ring-white/60"
      >
        <svg
          viewBox="0 0 32 32"
          className="w-6 h-6 fill-current"
          aria-hidden="true"
        >
          <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.347.613 4.64 1.773 6.667L2.667 29.333l6.84-1.747A13.27 13.27 0 0 0 16.004 29.333C23.36 29.333 29.333 23.36 29.333 16S23.36 2.667 16.004 2.667zm7.773 18.893c-.333.933-1.92 1.787-2.653 1.893-.68.107-1.547.147-2.493-.16-.573-.187-1.307-.427-2.253-.84-3.96-1.707-6.547-5.693-6.747-5.96-.2-.267-1.613-2.147-1.613-4.093s1.027-2.907 1.387-3.307c.36-.4.787-.507 1.053-.507.267 0 .533.013.76.013.24 0 .56-.093.88.667.333.8 1.133 2.76 1.227 2.96.093.2.16.44.027.707-.133.267-.2.44-.4.667-.2.227-.413.507-.587.68-.2.2-.4.413-.173.813.227.4 1.013 1.667 2.173 2.707 1.493 1.333 2.76 1.747 3.16 1.947.4.2.627.173.867-.093.24-.267 1-1.16 1.267-1.56.267-.4.533-.333.893-.2.36.133 2.307 1.093 2.707 1.293.4.2.667.293.76.453.093.16.093.933-.24 1.867z" />
        </svg>
      </motion.a>

      {/* Floating Call Button — Icon Only */}
      <motion.a
        href={siteData.phoneHref}
        aria-label="Call M S Scrap Buyer"
        title="Call"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.94 }}
        className="relative w-13 h-13 rounded-full bg-amber-500 text-[#090B0E] flex items-center justify-center shadow-xl shadow-amber-500/30 hover:bg-amber-400 transition-colors focus:outline-none focus:ring-2 focus:ring-white/60"
      >
        <Phone className="w-6 h-6" />
      </motion.a>
    </div>
  );
}
