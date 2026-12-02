import { motion } from 'motion/react';
import { Clock } from 'lucide-react';
import { OPENING_HOURS } from '../data/restaurantData';

interface TimingsSectionProps {
  onReserveClick: () => void;
}

export function TimingsSection({ onReserveClick }: TimingsSectionProps) {
  return (
    <section
      id="timings"
      className="relative border-t border-[#D4AF37]/20 bg-[#0D0D0D] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-xl border border-[#D4AF37]/35 bg-[#121212] p-8 md:p-14"
        >
          {/* Subtle inner architectural hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-lg border border-[#D4AF37]/15"
          />

          <div className="relative z-10 text-center">
            <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#0A0A0A] text-[#D4AF37]">
              <Clock className="h-5 w-5" strokeWidth={1.5} />
            </div>

            <p className="mt-5 text-xs font-medium tracking-[0.26em] uppercase text-[#D4AF37]">
              Service Schedule
            </p>
            <h2 className="mt-2 font-serif text-3xl md:text-4xl font-medium text-[#F5E9D0]">
              Opening Hours
            </h2>
            <div className="mx-auto my-6 h-px w-20 bg-[#D4AF37]/60" aria-hidden="true" />
          </div>

          <div className="relative z-10 mx-auto mt-8 max-w-2xl divide-y divide-[#D4AF37]/20 border-y border-[#D4AF37]/20">
            {OPENING_HOURS.map((slot) => (
              <div
                key={slot.days}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-6"
              >
                <div>
                  <h3 className="font-serif text-xl font-medium text-[#F5E9D0]">
                    {slot.days}
                  </h3>
                  <p className="mt-1 text-xs text-[#BBAE95]">{slot.note}</p>
                </div>
                <p className="font-serif text-xl md:text-2xl font-semibold text-[#D4AF37] tabular-nums shrink-0">
                  {slot.hours}
                </p>
              </div>
            ))}
          </div>

          <div className="relative z-10 mx-auto mt-8 max-w-2xl text-center">
            <p className="text-sm leading-relaxed text-[#BBAE95]">
              <span className="font-medium text-[#F5E9D0]">Reservation Note:</span>{' '}
              Advance reservations are strongly recommended for evening dinner service and Chef’s
              Tasting experiences. Tables are held for 15 minutes past the scheduled seating time;
              smart-elegant evening attire is appreciated.
            </p>

            <button
              type="button"
              onClick={onReserveClick}
              className="mt-8 inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#D4AF37] px-8 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#0A0A0A] gold-glow-btn hover:bg-[#E8CA64] cursor-pointer"
            >
              Reserve Your Evening
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
