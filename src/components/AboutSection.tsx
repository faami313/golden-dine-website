import { useState } from 'react';
import { motion } from 'motion/react';
import { Maximize2, X } from 'lucide-react';
import {
  CHEF_PROFILE,
  CULINARY_VALUES,
  GALLERY_ITEMS,
  type GalleryItem,
} from '../data/restaurantData';

export function AboutSection() {
  const [activeGallery, setActiveGallery] = useState<GalleryItem | null>(null);

  return (
    <section
      id="about"
      className="relative border-t border-[#D4AF37]/20 bg-[#0A0A0A] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Restaurant Story & Head Chef Split */}
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          {/* Head Chef Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[440px] overflow-hidden rounded-xl border border-[#D4AF37]/30 bg-[#121212]">
              <img
                src={CHEF_PROFILE.image}
                alt={`${CHEF_PROFILE.name}, ${CHEF_PROFILE.title}`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/25 to-transparent"
              />
              <div className="absolute bottom-0 inset-x-0 p-7">
                <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#D4AF37]">
                  {CHEF_PROFILE.title}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#F5E9D0]">
                  {CHEF_PROFILE.name}
                </h3>
                <p className="mt-1 text-xs text-[#BBAE95]">
                  {CHEF_PROFILE.tenure}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Story & Chef Bio */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#D4AF37]">
              Our Heritage
            </p>
            <h2 className="mt-3 font-serif text-3xl md:text-5xl font-medium text-[#F5E9D0] text-balance">
              Crafted for Memorable Evenings
            </h2>
            <div className="my-6 h-px w-20 bg-[#D4AF37]/60" aria-hidden="true" />

            <p className="text-sm md:text-base leading-relaxed text-[#BBAE95]">
              Founded in the heart of Manhattan’s Upper East Side, Golden Dine was envisioned as a
              quiet refuge from the rush of the city—a dining room where candlelight, dark stone,
              and classical hospitality slow down the evening.
            </p>
            <p className="mt-4 text-sm md:text-base leading-relaxed text-[#BBAE95]">
              {CHEF_PROFILE.bio}
            </p>

            <blockquote className="mt-8 rounded-xl border border-[#D4AF37]/25 bg-[#121212] p-6 md:p-7">
              <p className="font-serif text-lg md:text-xl italic leading-relaxed text-[#F5E9D0]">
                “{CHEF_PROFILE.quote}”
              </p>
              <footer className="mt-3 text-xs tracking-[0.16em] uppercase text-[#D4AF37]">
                — Chef {CHEF_PROFILE.name}
              </footer>
            </blockquote>
          </motion.div>
        </div>

        {/* Three Pillars / Values */}
        <div className="mt-24 pt-16 border-t border-[#D4AF37]/20">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#D4AF37]">
              Our Principles
            </p>
            <h3 className="mt-3 font-serif text-3xl font-medium text-[#F5E9D0]">
              Three Pillars of Golden Dine
            </h3>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {CULINARY_VALUES.map((val, idx) => (
              <motion.div
                key={val.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="rounded-xl border border-[#D4AF37]/20 bg-[#121212] p-8 gold-card-hover"
              >
                <span className="font-serif text-3xl font-medium text-[#D4AF37] tabular-nums">
                  {val.number}.
                </span>
                <h4 className="mt-4 font-serif text-xl font-medium text-[#F5E9D0]">
                  {val.title}
                </h4>
                <div className="my-4 h-px w-12 bg-[#D4AF37]/45" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-[#BBAE95]">
                  {val.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Interior Photo Gallery */}
        <div className="mt-24 pt-16 border-t border-[#D4AF37]/20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#D4AF37]">
                Atmosphere &amp; Spaces
              </p>
              <h3 className="mt-3 font-serif text-3xl font-medium text-[#F5E9D0]">
                Inside Golden Dine
              </h3>
            </div>
            <p className="text-xs tracking-[0.14em] uppercase text-[#BBAE95]">
              Select any photograph to view detail
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
            {GALLERY_ITEMS.map((item, idx) => {
              const spanClass =
                idx === 0 ? 'md:col-span-6' : 'md:col-span-3';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveGallery(item)}
                  className={`group relative overflow-hidden rounded-xl border border-[#D4AF37]/20 bg-[#121212] text-left gold-card-hover cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${spanClass}`}
                >
                  <div className="relative h-80 w-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/30 to-transparent"
                    />
                    <span className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#0A0A0A]/75 text-[#D4AF37] opacity-85 transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4" />
                    </span>
                    <div className="absolute bottom-0 inset-x-0 p-6">
                      <p className="text-[11px] tracking-[0.18em] uppercase text-[#D4AF37]">
                        {item.subtitle}
                      </p>
                      <h4 className="mt-1 font-serif text-xl font-medium text-[#F5E9D0]">
                        {item.title}
                      </h4>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeGallery && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/90 p-4 backdrop-blur-sm"
          onClick={() => setActiveGallery(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-xl border border-[#D4AF37]/40 bg-[#121212] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveGallery(null)}
              aria-label="Close gallery view"
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#0A0A0A]/80 text-[#F5E9D0] hover:border-[#D4AF37] hover:text-[#D4AF37] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#0A0A0A]">
              <img
                src={activeGallery.image}
                alt={activeGallery.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-7">
              <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37]">
                {activeGallery.subtitle}
              </p>
              <h4
                id="gallery-modal-title"
                className="mt-1.5 font-serif text-2xl font-medium text-[#F5E9D0]"
              >
                {activeGallery.title}
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-[#BBAE95]">
                {activeGallery.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
