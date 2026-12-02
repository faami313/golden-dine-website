import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { Calendar, CheckCircle2, Mail, MapPin, Phone, Users } from 'lucide-react';
import { CONTACT_INFO } from '../data/restaurantData';

interface BookingConfirmation {
  reference: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
}

const TIME_SLOTS = [
  '12:30 PM',
  '1:30 PM',
  '6:00 PM',
  '7:00 PM',
  '7:30 PM',
  '8:30 PM',
  '9:30 PM',
  '10:30 PM',
];

const GUEST_OPTIONS = [
  '1 Guest',
  '2 Guests',
  '3 Guests',
  '4 Guests',
  '5 Guests',
  '6 Guests',
  '8+ Guests (Private Salon)',
];

export function ReservationSection() {
  const todayIso = new Date().toISOString().split('T')[0];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(todayIso);
  const [time, setTime] = useState('7:30 PM');
  const [guests, setGuests] = useState('2 Guests');
  const [requests, setRequests] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);
  const [mapMode, setMapMode] = useState<'arrival' | 'private'>('arrival');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name for the table reservation.');
      return;
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      setError('Please provide a valid contact phone number.');
      return;
    }

    if (!date || date < todayIso) {
      setError('Please select today or an upcoming reservation date.');
      return;
    }

    setError(null);
    const refCode = `GD-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmation({
      reference: refCode,
      name: trimmedName,
      phone: trimmedPhone,
      date,
      time,
      guests,
    });
  };

  const resetForm = () => {
    setConfirmation(null);
    setName('');
    setPhone('');
    setRequests('');
    setError(null);
  };

  return (
    <section
      id="contact"
      className="relative border-t border-[#D4AF37]/20 bg-[#0A0A0A] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#D4AF37]">
            Reservations &amp; Concierge
          </p>
          <h2 className="mt-3 font-serif text-3xl md:text-5xl font-medium text-[#F5E9D0] text-balance">
            Book Your Table
          </h2>
          <div className="mx-auto my-6 h-px w-20 bg-[#D4AF37]/60" aria-hidden="true" />
          <p className="text-sm md:text-base leading-relaxed text-[#BBAE95]">
            Secure your evening at Golden Dine. Our maitre d’ confirms every reservation and
            accommodates dietary preferences with care.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          {/* Left Column: Booking Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 flex flex-col rounded-xl border border-[#D4AF37]/30 bg-[#121212] p-7 md:p-10"
          >
            {confirmation ? (
              <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/10 text-[#D4AF37]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <p className="mt-5 text-xs font-medium tracking-[0.24em] uppercase text-[#D4AF37]">
                  Table Reserved
                </p>
                <h3 className="mt-2 font-serif text-3xl font-medium text-[#F5E9D0]">
                  We Look Forward to Welcoming You
                </h3>
                <p className="mt-3 max-w-md text-sm text-[#BBAE95]">
                  Your request has been logged with our concierge desk. Reference{' '}
                  <span className="font-semibold text-[#D4AF37] tabular-nums">
                    {confirmation.reference}
                  </span>{' '}
                  is held under <span className="text-[#F5E9D0]">{confirmation.name}</span>.
                </p>

                <div className="mt-8 w-full max-w-md divide-y divide-[#D4AF37]/15 rounded-lg border border-[#D4AF37]/25 bg-[#0A0A0A] px-6 py-2 text-left text-sm">
                  <div className="flex justify-between py-3">
                    <span className="text-[#BBAE95]">Date</span>
                    <span className="font-medium text-[#F5E9D0] tabular-nums">
                      {confirmation.date}
                    </span>
                  </div>
                  <div className="flex justify-between py-3">
                    <span className="text-[#BBAE95]">Seating Time</span>
                    <span className="font-medium text-[#D4AF37] tabular-nums">
                      {confirmation.time}
                    </span>
                  </div>
                  <div className="flex justify-between py-3">
                    <span className="text-[#BBAE95]">Party Size</span>
                    <span className="font-medium text-[#F5E9D0]">
                      {confirmation.guests}
                    </span>
                  </div>
                  <div className="flex justify-between py-3">
                    <span className="text-[#BBAE95]">Contact</span>
                    <span className="font-medium text-[#F5E9D0] tabular-nums">
                      {confirmation.phone}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-8 min-h-[44px] rounded-full border border-[#D4AF37]/60 px-7 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#F5E9D0] hover:border-[#D4AF37] hover:text-[#E8CA64] cursor-pointer"
                >
                  Book Another Table
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-1 flex-col justify-between gap-6">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-[#F5E9D0]">
                    Table Reservation Request
                  </h3>
                  <p className="mt-1.5 text-xs text-[#BBAE95]">
                    All fields marked with * are required.
                  </p>

                  {error && (
                    <div
                      role="alert"
                      className="mt-5 rounded-lg border border-amber-500/50 bg-amber-950/30 px-4 py-3 text-xs text-amber-200"
                    >
                      {error}
                    </div>
                  )}

                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="res-name"
                        className="block text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF37]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        required
                        placeholder="e.g. Sophia Laurent"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-2 w-full min-h-[46px] rounded-lg border border-[#D4AF37]/25 bg-[#0A0A0A] px-4 py-3 text-sm text-[#F5E9D0] placeholder-[#BBAE95]/45 transition-colors focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="res-phone"
                        className="block text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF37]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        required
                        placeholder="+1 (212) 555-0182"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="mt-2 w-full min-h-[46px] rounded-lg border border-[#D4AF37]/25 bg-[#0A0A0A] px-4 py-3 text-sm text-[#F5E9D0] placeholder-[#BBAE95]/45 tabular-nums transition-colors focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="res-date"
                        className="flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF37]"
                      >
                        <Calendar className="h-3.5 w-3.5" />
                        <span>Date *</span>
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        required
                        min={todayIso}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="mt-2 w-full min-h-[46px] rounded-lg border border-[#D4AF37]/25 bg-[#0A0A0A] px-4 py-3 text-sm text-[#F5E9D0] tabular-nums transition-colors focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="res-time"
                        className="block text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF37]"
                      >
                        Preferred Seating *
                      </label>
                      <select
                        id="res-time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="mt-2 w-full min-h-[46px] rounded-lg border border-[#D4AF37]/25 bg-[#0A0A0A] px-4 py-3 text-sm text-[#F5E9D0] tabular-nums transition-colors focus:border-[#D4AF37] focus:outline-none"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot} className="bg-[#121212] text-[#F5E9D0]">
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="res-guests"
                        className="flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF37]"
                      >
                        <Users className="h-3.5 w-3.5" />
                        <span>Number of Guests *</span>
                      </label>
                      <select
                        id="res-guests"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="mt-2 w-full min-h-[46px] rounded-lg border border-[#D4AF37]/25 bg-[#0A0A0A] px-4 py-3 text-sm text-[#F5E9D0] transition-colors focus:border-[#D4AF37] focus:outline-none"
                      >
                        {GUEST_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="bg-[#121212] text-[#F5E9D0]">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="res-notes"
                        className="block text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF37]"
                      >
                        Occasion or Dietary Preferences
                      </label>
                      <textarea
                        id="res-notes"
                        rows={3}
                        placeholder="Anniversary table, shellfish allergy, sommelier pairing request..."
                        value={requests}
                        onChange={(e) => setRequests(e.target.value)}
                        className="mt-2 w-full rounded-lg border border-[#D4AF37]/25 bg-[#0A0A0A] px-4 py-3 text-sm text-[#F5E9D0] placeholder-[#BBAE95]/45 transition-colors focus:border-[#D4AF37] focus:outline-none resize-none"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-2 inline-flex min-h-[50px] w-full items-center justify-center rounded-full bg-[#D4AF37] px-8 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase text-[#0A0A0A] gold-glow-btn hover:bg-[#E8CA64] cursor-pointer"
                >
                  Confirm Reservation
                </button>
              </form>
            )}
          </motion.div>

          {/* Right Column: Contact Details & Dark Gold Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col justify-between gap-6"
          >
            {/* Contact Info Card */}
            <div className="rounded-xl border border-[#D4AF37]/25 bg-[#121212] p-7 md:p-8 space-y-6">
              <div>
                <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#D4AF37]">
                  Location &amp; Direct Line
                </p>
                <h3 className="mt-2 font-serif text-2xl font-medium text-[#F5E9D0]">
                  Visit Golden Dine
                </h3>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 text-[#D4AF37] shrink-0" />
                  <div>
                    <p className="font-medium text-[#F5E9D0]">{CONTACT_INFO.addressLine1}</p>
                    <p className="text-[#BBAE95]">{CONTACT_INFO.addressLine2}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <Phone className="h-4 w-4 text-[#D4AF37] shrink-0" />
                  <a
                    href="tel:+12125550194"
                    className="text-[#F5E9D0] hover:text-[#D4AF37] transition-colors tabular-nums"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </div>

                <div className="flex items-center gap-3.5">
                  <Mail className="h-4 w-4 text-[#D4AF37] shrink-0" />
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="text-[#F5E9D0] hover:text-[#D4AF37] transition-colors"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Interactive Dark-Gold Architectural Map Placeholder */}
            <div className="flex-1 flex flex-col justify-between overflow-hidden rounded-xl border border-[#D4AF37]/30 bg-[#121212]">
              <div className="relative h-64 w-full overflow-hidden bg-[#0D0D0D]">
                {/* Stylized Architectural Street Grid SVG */}
                <svg
                  viewBox="0 0 420 260"
                  className="h-full w-full"
                  aria-label="Architectural map locating Golden Dine at 742 Madison Avenue"
                >
                  <defs>
                    <radialGradient id="goldPinGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <rect width="420" height="260" fill="#0B0B0B" />
                  {/* City blocks */}
                  <g stroke="#D4AF37" strokeOpacity="0.14" strokeWidth="1">
                    <line x1="0" y1="55" x2="420" y2="55" />
                    <line x1="0" y1="125" x2="420" y2="125" />
                    <line x1="0" y1="195" x2="420" y2="195" />
                    <line x1="85" y1="0" x2="85" y2="260" />
                    <line x1="210" y1="0" x2="210" y2="260" />
                    <line x1="335" y1="0" x2="335" y2="260" />
                  </g>
                  {/* Highlighted Madison Ave & 64th St */}
                  <line x1="210" y1="0" x2="210" y2="260" stroke="#D4AF37" strokeOpacity="0.45" strokeWidth="2.5" />
                  <line x1="0" y1="125" x2="420" y2="125" stroke="#D4AF37" strokeOpacity="0.35" strokeWidth="1.75" />

                  {/* Street labels */}
                  <text x="218" y="28" fill="#BBAE95" fontSize="9" letterSpacing="2" opacity="0.75">
                    MADISON AVE
                  </text>
                  <text x="18" y="117" fill="#BBAE95" fontSize="9" letterSpacing="2" opacity="0.75">
                    E 64TH ST
                  </text>
                  <text x="93" y="28" fill="#BBAE95" fontSize="8" letterSpacing="1.5" opacity="0.5">
                    FIFTH AVE
                  </text>
                  <text x="342" y="28" fill="#BBAE95" fontSize="8" letterSpacing="1.5" opacity="0.5">
                    PARK AVE
                  </text>

                  {/* Location beacon */}
                  <circle cx="210" cy="125" r="46" fill="url(#goldPinGlow)" />
                  <circle cx="210" cy="125" r="14" fill="#121212" stroke="#D4AF37" strokeWidth="1.75" />
                  <circle cx="210" cy="125" r="5" fill="#D4AF37" />
                </svg>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-lg border border-[#D4AF37]/30 bg-[#0A0A0A]/90 px-4 py-2.5 backdrop-blur-sm">
                  <div>
                    <p className="font-serif text-sm font-medium text-[#F5E9D0]">
                      Golden Dine Flagship
                    </p>
                    <p className="text-[11px] text-[#BBAE95]">
                      Madison Ave &amp; E 64th St · Upper East Side
                    </p>
                  </div>
                  <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#D4AF37]">
                    Valet Ready
                  </span>
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2 border-b border-[#D4AF37]/15 pb-3">
                  <button
                    type="button"
                    onClick={() => setMapMode('arrival')}
                    className={`rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                      mapMode === 'arrival'
                        ? 'bg-[#D4AF37] text-[#0A0A0A]'
                        : 'text-[#BBAE95] hover:text-[#F5E9D0]'
                    }`}
                  >
                    Valet &amp; Arrival
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapMode('private')}
                    className={`rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                      mapMode === 'private'
                        ? 'bg-[#D4AF37] text-[#0A0A0A]'
                        : 'text-[#BBAE95] hover:text-[#F5E9D0]'
                    }`}
                  >
                    Private Dining
                  </button>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#BBAE95]">
                  {mapMode === 'arrival'
                    ? CONTACT_INFO.valetNote
                    : 'Private Salon seating for 8 to 20 guests with dedicated sommelier service. Please contact concierge@goldendine.com.'}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
