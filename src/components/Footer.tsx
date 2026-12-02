import { CONTACT_INFO, OPENING_HOURS } from '../data/restaurantData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'about', label: 'About Us' },
  { id: 'timings', label: 'Timings' },
  { id: 'contact', label: 'Contact & Reserve' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#D4AF37]/25 bg-[#070707] text-[#BBAE95]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-serif text-2xl font-semibold tracking-[0.04em] text-[#D4AF37]"
            >
              Golden Dine
            </a>
            <p className="mt-4 text-sm leading-relaxed text-[#BBAE95]">
              Seasonal tasting menus, rare cellar vintages, and intimate candlelit dining in
              Manhattan’s Upper East Side.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {/* Instagram */}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                aria-label="Golden Dine on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/30 text-[#D4AF37] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/10"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              {/* Facebook */}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                aria-label="Golden Dine on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/30 text-[#D4AF37] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/10"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3V3z" />
                </svg>
              </a>
              {/* X */}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                aria-label="Golden Dine on X"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/30 text-[#D4AF37] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/10"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M4 4l16 16M20 4L4 20" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF37]">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="transition-colors hover:text-[#D4AF37]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF37]">
              Opening Hours
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              {OPENING_HOURS.map((slot) => (
                <li key={slot.days}>
                  <p className="font-medium text-[#F5E9D0]">{slot.days}</p>
                  <p className="mt-0.5 text-[#D4AF37] tabular-nums">{slot.hours}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Address */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF37]">
              Concierge
            </h3>
            <div className="mt-5 space-y-2.5 text-sm">
              <p className="text-[#F5E9D0]">{CONTACT_INFO.addressLine1}</p>
              <p>{CONTACT_INFO.addressLine2}</p>
              <p className="pt-2 text-[#D4AF37] tabular-nums">{CONTACT_INFO.phone}</p>
              <p>{CONTACT_INFO.email}</p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#D4AF37]/20 pt-8 text-xs text-[#BBAE95]/80">
          <p>© {new Date().getFullYear()} Golden Dine. All rights reserved.</p>
          <p className="tracking-[0.14em] uppercase text-[#D4AF37]/75">
            Fine Dining · Cellar &amp; Tasting Room
          </p>
        </div>
      </div>
    </footer>
  );
}
