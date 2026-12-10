import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Expand, X, Film, Image as ImageIcon } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { siteData } from '../../data/siteData';

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const showPhotos = filter === 'all' || filter === 'photos';
  const showVideos = filter === 'all' || filter === 'videos';

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#ECEFF4] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="gsap-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeading
            align="left"
            eyebrow="Work & Yard Gallery"
            title="Real Field"
            highlight="Operations & Inventory"
            description="Explore actual photos and field videos from M S Scrap Buyer's scrap collection, sorting, and commercial clearance work in Kolkata."
          />

          {/* Filter Tabs */}
          <div className="inline-flex p-1.5 rounded-xl bg-[#E2E8F0]/80 border border-slate-300/80 self-start lg:self-auto shrink-0">
            {[
              { id: 'all', label: 'All Media' },
              { id: 'photos', label: 'Photos (9)' },
              { id: 'videos', label: 'Videos (2)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-amber-600 text-[#F8F9FB] font-semibold shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Client Photos Grid (All 9 Supplied Images) */}
        {showPhotos && (
          <div className="mt-12">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#475569] mb-5">
              <ImageIcon className="w-4 h-4 text-amber-600" />
              <span>Photo Gallery</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 gsap-stagger-grid">
              {siteData.galleryPhotos.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setSelectedPhoto(photo)}
                  className="animated-border-card gsap-stagger-item group relative overflow-hidden aspect-[4/3] text-left focus:outline-none p-1.5 cursor-pointer"
                >
                  <div className="relative w-full h-full rounded-[12px] overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090B0E]/85 via-[#090B0E]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                    <div className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#090B0E]/75 backdrop-blur-md border border-white/15 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <Expand className="w-4 h-4 text-amber-400" />
                    </div>
                    <div className="absolute bottom-3 left-3.5 right-3.5">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                        {photo.category}
                      </span>
                      <p className="text-sm font-semibold text-[#F4F4F0] mt-0.5 line-clamp-1">
                        {photo.title}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Client Videos Grid (Both Supplied Videos) */}
        {showVideos && (
          <div className="mt-14">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#475569] mb-5">
              <Film className="w-4 h-4 text-emerald-600" />
              <span>Field Videos</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {siteData.galleryVideos.map((vid) => (
                <div key={vid.id} className="animated-border-card p-3 sm:p-4">
                  <div className="rounded-xl overflow-hidden bg-[#0B0E13] aspect-video">
                    <video
                      src={vid.src}
                      controls
                      preload="metadata"
                      playsInline
                      className="w-full h-full object-cover"
                    >
                      Your browser does not support video playback.
                    </video>
                  </div>
                  <div className="pt-3 px-1">
                    <h3 className="text-base font-bold text-[#0F172A]">{vid.title}</h3>
                    <p className="text-sm text-[#475569] mt-1">{vid.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 bg-[#090B0E]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.title}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-[#11151C] border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close image preview"
                className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/70 text-white hover:text-amber-400 flex items-center justify-center border border-white/15 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                className="w-full max-h-[78vh] object-contain bg-black"
              />
              <div className="p-4 sm:p-5 flex items-center justify-between gap-4 border-t border-white/10">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                    {selectedPhoto.category}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-[#F4F4F0]">
                    {selectedPhoto.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
