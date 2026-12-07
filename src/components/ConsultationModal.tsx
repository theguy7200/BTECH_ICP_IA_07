import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { createLead, formatInr, saveSurveyBooking } from '../store/leadStore';
import type { PropertyCategory, SolarQuoteSummary, SurveyBooking } from '../types/solar';
import { useToast } from './ToastContext';

interface ConsultationModalProps {
  open: boolean;
  onClose: () => void;
  defaultCity: string;
  defaultPropertyType: PropertyCategory;
  defaultRoofType: SurveyBooking['roofType'];
  quoteSummary: SolarQuoteSummary;
}

const TIME_SLOTS = [
  '09:30 AM – 11:00 AM',
  '11:30 AM – 01:00 PM',
  '02:30 PM – 04:00 PM',
  '04:30 PM – 06:00 PM',
];

export function ConsultationModal({
  open,
  onClose,
  defaultCity,
  defaultPropertyType,
  defaultRoofType,
  quoteSummary,
}: ConsultationModalProps) {
  const { showToast } = useToast();

  const [step, setStep] = useState<'lead' | 'booking' | 'confirmed'>('lead');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState(defaultCity);
  const [propertyType, setPropertyType] = useState<PropertyCategory>(defaultPropertyType);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [createdLeadId, setCreatedLeadId] = useState<string>('');
  const [bookingDate, setBookingDate] = useState(() => {
    const tmrw = new Date(Date.now() + 86400000);
    return tmrw.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [bookingNotes, setBookingNotes] = useState('');

  useEffect(() => {
    if (open && step === 'lead') {
      setCity(defaultCity);
      setPropertyType(defaultPropertyType);
    }
  }, [open, step, defaultCity, defaultPropertyType]);

  if (!open) return null;

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) nextErrors.name = 'Please enter your full name.';
    if (!/^[6-9]\d{9}$/.test(phone.replace(/\D/g, '').slice(-10))) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!city.trim()) {
      nextErrors.city = 'Enter your city.';
    }
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      showToast({
        type: 'error',
        title: 'Please check your contact details',
        description: 'All fields are required for your custom solar consultation.',
      });
      return;
    }

    const cleanPhone = phone.replace(/\D/g, '').slice(-10);
    const lead = createLead({
      name: name.trim(),
      phone: `+91 ${cleanPhone.slice(0, 5)} ${cleanPhone.slice(5)}`,
      email: email.trim(),
      city: city.trim(),
      propertyType,
      monthlyBillInr: quoteSummary.monthlyBillInr,
      source: 'calculator',
      notes: `Calculator estimate: ${quoteSummary.recommendedKw} kW (${quoteSummary.panelsCount ?? ''} panels, ${quoteSummary.actualSystemKw ?? quoteSummary.recommendedKw} kW DC) in ${city.trim()}.`,
      quote: quoteSummary,
    });

    setCreatedLeadId(lead.id);
    setStep('booking');
    showToast({
      type: 'success',
      title: `Consultation saved (${lead.id})`,
      description: 'You can now pick a date & time for your free roof survey.',
    });
  };

  const handleBookingConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDate) {
      showToast({ type: 'error', title: 'Select a preferred date' });
      return;
    }

    saveSurveyBooking(createdLeadId, {
      date: bookingDate,
      timeSlot,
      roofType: defaultRoofType,
      visitMode: 'On-Site Engineer Visit',
      notes: bookingNotes.trim(),
      bookedAt: new Date().toISOString(),
    });

    setStep('confirmed');
    showToast({
      type: 'success',
      title: 'Site Survey Scheduled!',
      description: `Confirmed for ${bookingDate} (${timeSlot}).`,
    });
  };

  const handleResetAndClose = () => {
    setStep('lead');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#17152D]/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Free Solar Consultation"
    >
      <div className="animate-fade-up relative w-full max-w-lg overflow-hidden rounded-[28px] border border-[#7657F6]/20 bg-white shadow-2xl">
        <div className="flex items-center justify-between bg-gradient-to-r from-[#7657F6] to-[#5336C9] px-6 py-4 text-white">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#FFE0D2]" />
            <span className="text-sm font-extrabold">
              {step === 'lead'
                ? 'Get Free Solar Consultation'
                : step === 'booking'
                  ? 'Book Your Free Site Survey'
                  : 'Survey Booking Confirmed'}
            </span>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            className="rounded-full p-1 text-white/80 hover:bg-white/15 hover:text-white"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-7 max-h-[85vh] overflow-y-auto">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#EEE9FF]/75 px-4 py-3 text-xs">
            <div>
              <span className="font-extrabold text-[#5336C9]">
                {quoteSummary.actualSystemKw ?? quoteSummary.recommendedKw} kW System
              </span>
              <span className="text-[#77748A]">
                {' '}
                • {quoteSummary.panelsCount ?? Math.ceil((quoteSummary.recommendedKw * 1000) / 540)} Panels
              </span>
            </div>
            <div className="font-extrabold text-[#17152D]">
              Net: {formatInr(quoteSummary.netCostInr)}
            </div>
          </div>

          {step === 'lead' && (
            <form onSubmit={handleLeadSubmit} noValidate className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-[#77748A]">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ankur Sharma"
                  className={`w-full rounded-2xl border px-3.5 py-2.5 text-sm outline-none ${
                    errors.name
                      ? 'border-[#FF7D91] bg-[#FFE0D2]/30'
                      : 'border-[#7657F6]/15 bg-[#F7F4FF]/40 focus:border-[#7657F6] focus:bg-white'
                  }`}
                />
                {errors.name && <p className="mt-1 text-xs font-semibold text-[#FF7D91]">{errors.name}</p>}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-[#77748A]">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98765 43210"
                    className={`w-full rounded-2xl border px-3.5 py-2.5 text-sm outline-none ${
                      errors.phone
                        ? 'border-[#FF7D91] bg-[#FFE0D2]/30'
                        : 'border-[#7657F6]/15 bg-[#F7F4FF]/40 focus:border-[#7657F6] focus:bg-white'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-semibold text-[#FF7D91]">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-[#77748A]">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.in"
                    className={`w-full rounded-2xl border px-3.5 py-2.5 text-sm outline-none ${
                      errors.email
                        ? 'border-[#FF7D91] bg-[#FFE0D2]/30'
                        : 'border-[#7657F6]/15 bg-[#F7F4FF]/40 focus:border-[#7657F6] focus:bg-white'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-semibold text-[#FF7D91]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-[#77748A]">
                    City *
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Mathura"
                    className={`w-full rounded-2xl border px-3.5 py-2.5 text-sm outline-none ${
                      errors.city
                        ? 'border-[#FF7D91] bg-[#FFE0D2]/30'
                        : 'border-[#7657F6]/15 bg-[#F7F4FF]/40 focus:border-[#7657F6] focus:bg-white'
                    }`}
                  />
                  {errors.city && (
                    <p className="mt-1 text-xs font-semibold text-[#FF7D91]">{errors.city}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-[#77748A]">
                    Property Type
                  </label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value as PropertyCategory)}
                    className="w-full rounded-2xl border border-[#7657F6]/15 bg-[#F7F4FF]/40 px-3.5 py-2.5 text-sm outline-none focus:border-[#7657F6] focus:bg-white"
                  >
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="industrial">Industrial</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-2xl bg-[#32BFA0]/10 px-3.5 py-2.5 text-xs font-medium text-[#17152D]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#32BFA0]" />
                Saved locally for demo Lead Engine tracking. Zero spam guarantee.
              </div>

              <button
                type="submit"
                className="btn-press inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] px-5 py-3.5 text-sm font-extrabold text-white shadow-lg hover:brightness-110"
              >
                Save Lead &amp; Choose Survey Slot
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}

          {step === 'booking' && (
            <form onSubmit={handleBookingConfirm} className="space-y-4">
              <div className="rounded-2xl border border-[#32BFA0]/30 bg-[#32BFA0]/10 p-4 text-xs text-[#17152D]">
                <p className="font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#32BFA0]" />
                  Lead Saved — Reference ID: {createdLeadId}
                </p>
                <p className="mt-1 text-[#77748A]">
                  Pick a preferred date and time slot below for our solar engineer visit.
                </p>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase text-[#77748A]">
                  Survey Date *
                </label>
                <input
                  type="date"
                  value={bookingDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="w-full rounded-2xl border border-[#7657F6]/15 px-3.5 py-2.5 text-sm font-semibold outline-none focus:border-[#7657F6]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase text-[#77748A]">
                  Available Time Slots
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`btn-press rounded-full border px-3 py-2 text-xs font-bold transition-all ${
                        timeSlot === slot
                          ? 'border-[#7657F6] bg-gradient-to-r from-[#7657F6] to-[#5336C9] text-white'
                          : 'border-[#7657F6]/15 text-[#17152D] hover:bg-[#F7F4FF]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase text-[#77748A]">
                  Site Notes (Optional)
                </label>
                <input
                  type="text"
                  value={bookingNotes}
                  onChange={(e) => setBookingNotes(e.target.value)}
                  placeholder="e.g. Gate landmark or roof access timing"
                  className="w-full rounded-2xl border border-[#7657F6]/15 px-3.5 py-2.5 text-sm outline-none focus:border-[#7657F6]"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <button
                  type="submit"
                  className="btn-press flex-1 rounded-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] px-5 py-3 text-sm font-bold text-white hover:brightness-110"
                >
                  Confirm Survey Slot
                </button>
                <Link
                  to={`/book/${createdLeadId}`}
                  onClick={onClose}
                  className="btn-press inline-flex items-center justify-center rounded-full border border-[#7657F6]/20 px-4 py-3 text-xs font-bold text-[#5336C9] hover:bg-[#F7F4FF]"
                >
                  Full Booking Page
                </Link>
              </div>
            </form>
          )}

          {step === 'confirmed' && (
            <div className="text-center space-y-4 py-2">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#32BFA0] to-[#7657F6] text-white shadow-md">
                <UserCheck className="h-7 w-7" />
              </div>
              <div>
                <span className="rounded-full bg-[#32BFA0]/15 px-3 py-1 text-xs font-bold text-[#32BFA0]">
                  Booking Ref: {createdLeadId}
                </span>
                <h3 className="mt-2.5 font-display text-xl font-extrabold text-[#17152D]">
                  Site Survey Scheduled!
                </h3>
                <p className="mt-1 text-sm text-[#77748A]">
                  Our solar engineer will visit <span className="font-semibold text-[#17152D]">{city}</span> on{' '}
                  <span className="font-semibold text-[#17152D]">{bookingDate}</span>.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[#F7F4FF] p-4 text-left text-xs">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-[#7657F6]" />
                  <div>
                    <p className="text-[#77748A]">Date</p>
                    <p className="font-bold text-[#17152D]">{bookingDate}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#FF7D91]" />
                  <div>
                    <p className="text-[#77748A]">Time Slot</p>
                    <p className="font-bold text-[#17152D]">{timeSlot}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                <Link
                  to={`/book/${createdLeadId}`}
                  onClick={onClose}
                  className="btn-press flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] px-5 py-3 text-sm font-bold text-white hover:brightness-110"
                >
                  View Confirmation Page
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="btn-press rounded-full border border-[#7657F6]/20 px-5 py-3 text-sm font-semibold text-[#17152D] hover:bg-[#F7F4FF]"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
