import { useState } from 'react';
import { motion } from 'motion/react';
import { Award, Wine, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type DishItem,
  type MenuCategory,
} from '../data/restaurantData';
import { DishVisualFrame } from './CulinaryArtCard';

interface MenuSectionProps {
  activeCategory: MenuCategory;
  onCategoryChange: (category: MenuCategory) => void;
  onReserveClick: () => void;
}

export function MenuSection({
  activeCategory,
  onCategoryChange,
  onReserveClick,
}: MenuSectionProps) {
  const [selectedDish, setSelectedDish] = useState<DishItem | null>(null);

  const visibleDishes = MENU_ITEMS.filter(
    (item) => item.category === activeCategory
  );

  return (
    <section
      id="menu"
      className="relative border-t border-[#D4AF37]/20 bg-[#0D0D0D] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#D4AF37]">
            Seasonal Gastronomy
          </p>
          <h2 className="mt-3 font-serif text-3xl md:text-5xl font-medium text-[#F5E9D0] text-balance">
            The Culinary Menu
          </h2>
          <div className="mx-auto my-6 h-px w-20 bg-[#D4AF37]/60" aria-hidden="true" />
          <p className="text-sm md:text-base leading-relaxed text-[#BBAE95]">
            Composed daily around peak harvests, line-caught seafood, and rare cellar selections.
            Select a course below to explore Chef Dubois’ tasting menu.
          </p>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Menu Categories"
          className="mt-12 flex flex-wrap items-center justify-center gap-3"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => onCategoryChange(category)}
                className={`min-h-[44px] rounded-full px-7 py-2.5 text-xs font-medium tracking-[0.15em] uppercase transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  isActive
                    ? 'bg-[#D4AF37] text-[#0A0A0A] font-semibold gold-glow-btn'
                    : 'border border-[#D4AF37]/30 bg-[#121212] text-[#F5E9D0]/85 hover:border-[#D4AF37]/75 hover:text-[#E8CA64]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Dish Cards Grid */}
        <div
          key={activeCategory}
          className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleDishes.map((dish, idx) => (
            <motion.article
              key={dish.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              onClick={() => setSelectedDish(dish)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedDish(dish);
                }
              }}
              className="group cursor-pointer overflow-hidden rounded-xl border border-[#D4AF37]/20 bg-[#121212] gold-card-hover flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <div className="relative">
                <DishVisualFrame
                  image={dish.image}
                  alt={dish.name}
                  motif={dish.motif}
                />
                {dish.isChefSpecial && (
                  <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 border border-[#D4AF37]/80 bg-[#0A0A0A]/90 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#E8CA64]">
                    <Award className="h-3 w-3 text-[#D4AF37]" />
                    Chef’s Special
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-xl font-medium text-[#F5E9D0] group-hover:text-[#E8CA64] transition-colors">
                      {dish.name}
                    </h3>
                    <span className="font-serif text-lg font-semibold text-[#D4AF37] tabular-nums shrink-0">
                      {dish.price}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#BBAE95]">
                    {dish.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#D4AF37]/15 flex items-center justify-between gap-3 text-xs text-[#BBAE95]/85">
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <Wine className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
                    <span className="truncate">{dish.pairing}</span>
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#D4AF37] shrink-0">
                    Notes
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Dish Tasting Notes Modal */}
      {selectedDish && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedDish(null)}
        >
          <div
            className="relative w-full max-w-xl overflow-hidden rounded-xl border border-[#D4AF37]/40 bg-[#121212] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedDish(null)}
              aria-label="Close tasting notes"
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#0A0A0A]/80 text-[#F5E9D0] hover:border-[#D4AF37] hover:text-[#D4AF37] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <DishVisualFrame
              image={selectedDish.image}
              alt={selectedDish.name}
              motif={selectedDish.motif}
              aspectClass="aspect-[16/9]"
            />

            <div className="p-7 md:p-8">
              <div className="flex items-center gap-3 text-xs tracking-[0.18em] uppercase text-[#D4AF37]">
                <span>{selectedDish.category}</span>
                {selectedDish.isChefSpecial && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Chef’s Special</span>
                  </>
                )}
              </div>

              <div className="mt-2 flex items-baseline justify-between gap-4">
                <h3
                  id="dish-modal-title"
                  className="font-serif text-2xl md:text-3xl font-medium text-[#F5E9D0]"
                >
                  {selectedDish.name}
                </h3>
                <span className="font-serif text-2xl font-semibold text-[#D4AF37] tabular-nums">
                  {selectedDish.price}
                </span>
              </div>

              <p className="mt-4 text-sm md:text-base leading-relaxed text-[#BBAE95]">
                {selectedDish.description}
              </p>

              <div className="mt-6 space-y-3 border-t border-[#D4AF37]/20 pt-5 text-xs md:text-sm">
                <div className="flex items-start justify-between gap-4">
                  <span className="uppercase tracking-[0.14em] text-[#D4AF37]/85 shrink-0">
                    Sommelier Pairing
                  </span>
                  <span className="text-right text-[#F5E9D0]">{selectedDish.pairing}</span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="uppercase tracking-[0.14em] text-[#D4AF37]/85 shrink-0">
                    Provenance
                  </span>
                  <span className="text-right text-[#BBAE95]">{selectedDish.originNote}</span>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedDish(null)}
                  className="min-h-[44px] rounded-full border border-[#D4AF37]/40 px-6 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#F5E9D0] hover:border-[#D4AF37] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDish(null);
                    onReserveClick();
                  }}
                  className="min-h-[44px] rounded-full bg-[#D4AF37] px-7 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#0A0A0A] gold-glow-btn hover:bg-[#E8CA64] cursor-pointer"
                >
                  Book a Table
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
