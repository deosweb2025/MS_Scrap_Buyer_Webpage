import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, ArrowRight, Clock, MapPin } from 'lucide-react';
import { siteData } from '../../data/siteData';

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const slides = siteData.heroSlides;

  // Cycle 3 AI-generated hero images every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const currentSlide = slides[currentIndex];

  return (
    <section
      id="home"
      className="relative min-h-[92vh] sm:min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[#090B0E]"
    >
      {/* Background 3-Second Image Slider */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, scale: 1.07 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.0, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            <img
              src={currentSlide.image}
              alt={currentSlide.alt}
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-r from-[#090B0E]/80 via-[#090B0E]/45 to-[#090B0E]/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090B0E]/45 via-transparent to-[#090B0E]/25" />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          {/* Eyebrow Pill */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex flex-wrap items-center gap-2 px-4 py-1.5 rounded-full bg-[#090B0E]/55 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-medium text-amber-200 mb-6"
          >
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>{siteData.hero.eyebrow}</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-[-0.04em] text-[#F4F4F0] leading-[1.06]"
          >
            {siteData.hero.title}{' '}
            <span className="hero-title-highlight block mt-1">
              {siteData.hero.highlight}
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="mt-5 text-base sm:text-lg lg:text-xl text-zinc-200 leading-relaxed max-w-xl"
          >
            {siteData.hero.description}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href={siteData.phoneHref}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#090B0E] font-bold text-base shadow-xl shadow-amber-500/25 transition-all duration-200 hover:-translate-y-0.5"
            >
              <Phone className="w-5 h-5" />
              <span>{siteData.hero.primaryCta}</span>
            </a>

            <a
              href="#services"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 text-white font-semibold text-base transition-all duration-200"
            >
              <span>{siteData.hero.secondaryCta}</span>
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </a>
          </motion.div>

          {/* Address & Slide Indicator Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-10 pt-5 border-t border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <a
              href={siteData.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-zinc-200 hover:text-amber-300 transition-colors"
            >
              <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{siteData.address}</span>
            </a>

            {/* 3-Slide Progress Indicators */}
            <div className="flex items-center gap-3" aria-label="Hero slide controls">
              <span className="text-xs uppercase tracking-wider text-zinc-300 hidden sm:inline">
                {currentSlide.badge}
              </span>
              <div className="flex items-center gap-2">
                {slides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Show slide ${idx + 1}: ${slide.badge}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === currentIndex
                        ? 'w-8 bg-amber-400'
                        : 'w-2.5 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
