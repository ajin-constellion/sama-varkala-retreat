import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BOOKING_ADDONS, ROOMS } from '../data/content';

function formatDateInput(date) {
  return date.toISOString().split('T')[0];
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function formatINR(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function BookingModal({
  isOpen,
  initialRoomId,
  onClose,
  onConfirmBooking,
}) {
  const today = useMemo(() => new Date(), []);
  const defaultCheckIn = useMemo(() => formatDateInput(addDays(today, 7)), [today]);
  const defaultCheckOut = useMemo(() => formatDateInput(addDays(today, 10)), [today]);

  const [step, setStep] = useState(1);
  const [selectedRoomId, setSelectedRoomId] = useState(initialRoomId || ROOMS[0].id);
  const [checkIn, setCheckIn] = useState(defaultCheckIn);
  const [checkOut, setCheckOut] = useState(defaultCheckOut);
  const [guests, setGuests] = useState(2);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [bookingRef, setBookingRef] = useState('');

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setError('');
      if (initialRoomId) {
        setSelectedRoomId(initialRoomId);
      }
    }
  }, [isOpen, initialRoomId]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const selectedRoom = useMemo(
    () => ROOMS.find((r) => r.id === selectedRoomId) || ROOMS[0],
    [selectedRoomId]
  );

  const nights = useMemo(() => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }, [checkIn, checkOut]);

  const addonsTotal = useMemo(
    () =>
      selectedAddons.reduce((sum, id) => {
        const addon = BOOKING_ADDONS.find((a) => a.id === id);
        return sum + (addon ? addon.price : 0);
      }, 0),
    [selectedAddons]
  );

  const roomSubtotal = selectedRoom.nightlyRate * nights;
  const totalEstimate = roomSubtotal + addonsTotal;

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleContinueToGuest = () => {
    if (new Date(checkOut) <= new Date(checkIn)) {
      setError('Check-out date must be after check-in date.');
      return;
    }
    setError('');
    setStep(2);
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!guestEmail.trim() || !guestEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    const refCode = `SVR-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingRef(refCode);
    setStep(3);
    if (onConfirmBooking) {
      onConfirmBooking(selectedRoom.id, refCode);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="booking-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Reserve a stay at Sama Varkala Retreat"
        >
          <motion.div
            className="booking-modal"
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.2, 0.7, 0.1, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="booking-header">
              <div>
                <p className="eyebrow-dark">
                  Sama Varkala Retreat · Step {step} of 3
                </p>
                <h2 className="booking-title">
                  {step === 1 && 'Reserve your cliffside room'}
                  {step === 2 && 'Guest details'}
                  {step === 3 && 'Your stay is requested'}
                </h2>
              </div>
              <button
                type="button"
                className="booking-close"
                onClick={onClose}
                aria-label="Close booking dialog"
              >
                ✕
              </button>
            </div>

            {step === 1 && (
              <div className="booking-body">
                <div className="booking-room-preview">
                  <img
                    src={selectedRoom.image}
                    alt={selectedRoom.title}
                    className="booking-room-thumb"
                  />
                  <div className="booking-room-info">
                    <p className="eyebrow-dark">Room {selectedRoom.number} of 09</p>
                    <p className="booking-room-name">{selectedRoom.title}</p>
                    <p className="eyebrow-dark">{selectedRoom.specs}</p>
                    <p className="italic-accent" style={{ marginTop: 4 }}>
                      {formatINR(selectedRoom.nightlyRate)} / night
                    </p>
                  </div>
                </div>

                <div className="booking-grid">
                  <label className="booking-field booking-field--full">
                    <span className="eyebrow-dark">Select Room (9 available)</span>
                    <select
                      className="booking-input"
                      value={selectedRoomId}
                      onChange={(e) => setSelectedRoomId(e.target.value)}
                    >
                      {ROOMS.map((room) => (
                        <option key={room.id} value={room.id}>
                          {room.number} · {room.title} ({formatINR(room.nightlyRate)}/night)
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="booking-field">
                    <span className="eyebrow-dark">Check-in</span>
                    <input
                      type="date"
                      className="booking-input"
                      value={checkIn}
                      min={formatDateInput(today)}
                      onChange={(e) => setCheckIn(e.target.value)}
                    />
                  </label>

                  <label className="booking-field">
                    <span className="eyebrow-dark">Check-out</span>
                    <input
                      type="date"
                      className="booking-input"
                      value={checkOut}
                      min={checkIn}
                      onChange={(e) => setCheckOut(e.target.value)}
                    />
                  </label>

                  <label className="booking-field booking-field--full">
                    <span className="eyebrow-dark">Guests</span>
                    <select
                      className="booking-input"
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                    >
                      <option value={1}>1 Guest</option>
                      <option value={2}>2 Guests</option>
                      <option value={3}>3 Guests</option>
                    </select>
                  </label>
                </div>

                <div className="booking-addons">
                  <p className="eyebrow-dark">Optional cliffside rituals</p>
                  {BOOKING_ADDONS.map((addon) => (
                    <label key={addon.id} className="booking-addon-row">
                      <input
                        type="checkbox"
                        checked={selectedAddons.includes(addon.id)}
                        onChange={() => toggleAddon(addon.id)}
                      />
                      <span className="booking-addon-label">{addon.label}</span>
                      <span className="eyebrow-dark">
                        +{formatINR(addon.price)}
                      </span>
                    </label>
                  ))}
                </div>

                <div className="booking-summary">
                  <div className="booking-summary-row">
                    <span>
                      {selectedRoom.title} × {nights} night{nights > 1 ? 's' : ''}
                    </span>
                    <span>{formatINR(roomSubtotal)}</span>
                  </div>
                  {addonsTotal > 0 && (
                    <div className="booking-summary-row">
                      <span>Selected rituals &amp; transfers</span>
                      <span>{formatINR(addonsTotal)}</span>
                    </div>
                  )}
                  <div className="booking-summary-total">
                    <span>Estimated total (breakfast &amp; dinner included)</span>
                    <span className="italic-accent">{formatINR(totalEstimate)}</span>
                  </div>
                </div>

                {error && <p className="booking-error">{error}</p>}

                <div className="booking-actions">
                  <button
                    type="button"
                    className="booking-btn-secondary"
                    onClick={onClose}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="booking-btn-primary"
                    onClick={handleContinueToGuest}
                  >
                    Continue to guest details
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <form className="booking-body" onSubmit={handleConfirm}>
                <div className="booking-grid">
                  <label className="booking-field booking-field--full">
                    <span className="eyebrow-dark">Full name *</span>
                    <input
                      type="text"
                      className="booking-input"
                      placeholder="e.g. Ananya Menon"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                    />
                  </label>

                  <label className="booking-field">
                    <span className="eyebrow-dark">Email address *</span>
                    <input
                      type="email"
                      className="booking-input"
                      placeholder="you@example.com"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                    />
                  </label>

                  <label className="booking-field">
                    <span className="eyebrow-dark">Phone / WhatsApp</span>
                    <input
                      type="tel"
                      className="booking-input"
                      placeholder="+91 98..."
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                    />
                  </label>

                  <label className="booking-field booking-field--full">
                    <span className="eyebrow-dark">
                      Dietary notes or arrival time
                    </span>
                    <textarea
                      rows={3}
                      className="booking-input"
                      placeholder="Evening table preferences, Trivandrum flight number, etc."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </label>
                </div>

                <div className="booking-summary">
                  <div className="booking-summary-total">
                    <span>
                      {selectedRoom.title} · {nights} night{nights > 1 ? 's' : ''} ·{' '}
                      {guests} guest{guests > 1 ? 's' : ''}
                    </span>
                    <span className="italic-accent">{formatINR(totalEstimate)}</span>
                  </div>
                </div>

                {error && <p className="booking-error">{error}</p>}

                <div className="booking-actions">
                  <button
                    type="button"
                    className="booking-btn-secondary"
                    onClick={() => {
                      setError('');
                      setStep(1);
                    }}
                  >
                    Back
                  </button>
                  <button type="submit" className="booking-btn-primary">
                    Confirm reservation request
                  </button>
                </div>
              </form>
            )}

            {step === 3 && (
              <div className="booking-body">
                <div className="booking-confirm-card">
                  <p className="eyebrow-dark">Reference · {bookingRef}</p>
                  <p className="booking-confirm-lead">
                    Thank you, {guestName}. We have held {selectedRoom.title} for{' '}
                    {nights} night{nights > 1 ? 's' : ''} ({checkIn} to {checkOut}).
                  </p>
                  <p className="body-dark">
                    A confirmation note has been queued for{' '}
                    <strong>{guestEmail}</strong>. Our cliffside host will reach
                    out shortly to finalize your arrival at Papanasham.
                  </p>
                  <div className="booking-summary-total" style={{ marginTop: 12 }}>
                    <span>Estimated stay total</span>
                    <span className="italic-accent">{formatINR(totalEstimate)}</span>
                  </div>
                </div>

                <div className="booking-actions">
                  <button
                    type="button"
                    className="booking-btn-secondary"
                    onClick={() => {
                      setStep(1);
                      setBookingRef('');
                    }}
                  >
                    Book another room
                  </button>
                  <button
                    type="button"
                    className="booking-btn-primary"
                    onClick={onClose}
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
