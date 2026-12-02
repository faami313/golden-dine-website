import { motion } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import {
  IMAGES,
  MENU_ITEMS,
  SIGNATURE_DISH_IDS,
  type MenuCategory,
} from '../data/restaurantData';
import { DishVisualFrame } from './CulinaryArtCard';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
  onSelectMenuCategory: (category: MenuCategory) => void;
}

export function HeroSection({
  onNavigate,
  onSelectMenuCategory,
}: HeroSectionProps) {
  const signatureDishes = MENU_ITEMS.filter((item) =>
    SIGNATURE_DISH_IDS.includes(item.id)
  );

  return (
    <section id="home" className="relative">
      {/* Full-Screen Cinematic Hero */}
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0A0A0A]">
        <img
          src={IMAGES.heroInterior}
          alt="Golden Dine candlelit main dining room with obsidian marble and brass chandeliers"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center scale-[1.02]"
        />

        {/* Measured Chiaroscuro Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/55 to-[#0A0A0A]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08)_0%,rgba(10,10,10,0.78)_70%)]"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-6 pt-24 pb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mx-auto mb-6 flex items-center justify-center gap-4">
              <span className="h-px w-10 bg-[#D4AF37]/60" aria-hidden="true" />
              <p className="text-xs font-medium tracking-[0.28em] uppercase text-[#D4AF37]">
                Embrace the Art of Fine Dining
              </p>
              <span className="h-px w-10 bg-[#D4AF37]/60" aria-hidden="true" />
            </div>

            <h1 className="mx-auto max-w-3xl text-balance font-serif text-[clamp(2.6rem,5.5vw,4.75rem)] font-medium leading-[1.08] tracking-[0.02em] text-[#F5E9D0]">
              Exquisite Experiences
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#F5E9D0]/85 md:text-lg font-light">
              Where culinary artistry meets timeless elegance. Savor seasonal tasting courses,
              rare cellar vintages, and warm candlelit hospitality.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[48px] min-w-[200px] items-center justify-center rounded-full bg-[#D4AF37] px-8 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#0A0A0A] gold-glow-btn hover:bg-[#E8CA64] cursor-pointer whitespace-nowrap"
              >
                Book a Table
              </button>
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex min-h-[48px] min-w-[200px] items-center justify-center rounded-full border border-[#D4AF37]/70 bg-[#0A0A0A]/50 px-8 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-[#F5E9D0] backdrop-blur-sm transition-all duration-200 hover:border-[#D4AF37] hover:bg-[#D4AF37]/15 hover:text-[#E8CA64] cursor-pointer whitespace-nowrap"
              >
                Explore Menu
              </button>
            </div>
          </motion.div>
        </div>

        <a
          href="#signature-preview"
          aria-label="Scroll to Signature Dishes"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 inline-flex flex-col items-center gap-1.5 text-[11px] tracking-[0.22em] uppercase text-[#D4AF37]/75 hover:text-[#D4AF37] transition-colors"
        >
          <span>Discover</span>
          <ChevronDown className="h-4 w-4" />
        </a>
      </div>

      {/* Signature Dishes Preview */}
      <div
        id="signature-preview"
        className="mx-auto max-w-7xl px-6 py-24 lg:px-10"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#D4AF37]/20">
          <div>
            <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#D4AF37]">
              Curated Tasting Highlights
            </p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl font-medium text-[#F5E9D0] text-balance">
              Signature Creations
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="group inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#D4AF37] hover:text-[#E8CA64] cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>View Full Menu</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {signatureDishes.map((dish, idx) => (
            <motion.article
              key={dish.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              onClick={() => {
                onSelectMenuCategory(dish.category);
                onNavigate('menu');
              }}
              className="group cursor-pointer overflow-hidden rounded-xl border border-[#D4AF37]/20 bg-[#121212] gold-card-hover flex flex-col"
            >
              <div className="relative">
                <DishVisualFrame
                  image={dish.image}
                  alt={dish.name}
                  motif={dish.motif}
                />
                <span className="absolute top-4 left-4 border border-[#D4AF37]/60 bg-[#0A0A0A]/85 px-2.5 py-1 text-[10px] font-medium tracking-[0.16em] uppercase text-[#E8CA64]">
                  {dish.category}
                </span>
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
                <div className="mt-6 pt-4 border-t border-[#D4AF37]/15 flex items-center justify-between text-xs text-[#D4AF37]/85">
                  <span className="truncate">{dish.pairing}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Short About Teaser + Reservation Call-to-Action */}
        <div className="mt-24 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-[#D4AF37]/20 bg-[#121212] p-8 md:p-10">
            <div>
              <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#D4AF37]">
                The House Philosophy
              </p>
              <h3 className="mt-3 font-serif text-2xl md:text-3xl font-medium text-[#F5E9D0] text-balance">
                An Intimate Sanctuary of Fire, Craft &amp; Quiet Ceremony
              </h3>
              <div className="my-6 h-px w-16 bg-[#D4AF37]/60" aria-hidden="true" />
              <p className="text-sm md:text-base leading-relaxed text-[#BBAE95]">
                Every evening at Golden Dine unfolds like a composed symphony. From forty-eight-hour
                demi-glace reductions to hand-selected rare vintages, Chef Antoine Dubois honors
                heritage technique with contemporary restraint.
              </p>
            </div>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="group inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#D4AF37] hover:text-[#E8CA64] cursor-pointer"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[#D4AF37]/35 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.14),rgba(18,18,18,0.98)_70%)] p-8 md:p-10">
            <div>
              <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#D4AF37]">
                Evening Reservations
              </p>
              <h3 className="mt-3 font-serif text-2xl md:text-3xl font-medium text-[#F5E9D0]">
                Reserve Your Table
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#BBAE95]">
                Intimate seating for dinner service, private tasting salons, and sommelier-led
                wine pairings available daily.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#D4AF37] px-7 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#0A0A0A] gold-glow-btn hover:bg-[#E8CA64] cursor-pointer"
              >
                Book a Table
              </button>
              <p className="text-center text-xs text-[#BBAE95]/80 tabular-nums">
                Concierge Desk · +1 (212) 555-0194
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
