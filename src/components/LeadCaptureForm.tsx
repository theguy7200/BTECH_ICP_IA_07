import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { INDIAN_CITIES } from '../data/solarData';
import { createLead } from '../store/leadStore';
import type { PropertyCategory, SolarLead } from '../types/solar';
import { useToast } from './ToastContext';

interface LeadCaptureFormProps {
  defaultPropertyType?: PropertyCategory;
  source?: SolarLead['source'];
  title?: string;
  subtitle?: string;
  compact?: boolean;
}

export function LeadCaptureForm({
  defaultPropertyType = 'residential',
  source = 'contact',
  title = 'Get a Free Solar Site Survey & Custom Quote',
  subtitle = 'Our solar engineer visits your roof, maps shadows, and delivers an exact ROI & subsidy plan.',
  compact = false,
}: LeadCaptureFormProps) {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Bengaluru');
  const [propertyType, setPropertyType] = useState<PropertyCategory>(defaultPropertyType);
  const [monthlyBill, setMonthlyBill] = useState('4500');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) nextErrors.name = 'Please enter your full name.';
    if (!/^[6-9]\d{9}$/.test(phone.replace(/\D/g, '').slice(-10))) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    const billNum = Number(monthlyBill);
    if (!billNum || billNum < 500) {
      nextErrors.monthlyBill = 'Enter a monthly electricity bill of at least ₹500.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      showToast({
        type: 'error',
        title: 'Please check highlighted fields',
        description: 'Some required contact details need attention.',
      });
      return;
    }

    const cleanPhone = phone.replace(/\D/g, '').slice(-10);
    const lead = createLead({
      name: name.trim(),
      phone: `+91 ${cleanPhone.slice(0, 5)} ${cleanPhone.slice(5)}`,
      email: email.trim(),
      city,
      propertyType,
      monthlyBillInr: Number(monthlyBill),
      source,
      notes: notes.trim() || undefined,
    });

    setSubmittedLeadId(lead.id);
    showToast({
      type: 'success',
      title: 'Solar consultation request saved!',
      description: `Lead ID ${lead.id} created. Choose your site survey slot next.`,
    });
  };

  if (submittedLeadId) {
    return (
      <div className="rounded-[28px] border border-[#32BFA0]/30 bg-gradient-to-br from-[#F7F4FF] via-white to-[#BFE8FF]/30 p-7 text-center shadow-[0_20px_50px_-18px_rgba(118,87,246,0.2)] sm:p-9">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-[#32BFA0] to-[#7657F6] text-white shadow-lg">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <span className="mt-4 inline-block rounded-full bg-[#EEE9FF] px-3.5 py-1 text-xs font-extrabold text-[#5336C9]">
          Reference ID: {submittedLeadId}
        </span>
        <h3 className="mt-3 text-xl font-extrabold text-[#17152D]">
          Thank you, {name.split(' ')[0]}! Your solar profile is ready.
        </h3>
        <p className="mt-2 text-sm text-[#77748A]">
          Reserve your preferred date and time for a free 3D roof survey, or submit another request.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => navigate(`/book/${submittedLeadId}`)}
            className="btn-press inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] px-6 py-3.5 text-sm font-bold text-white shadow-lg hover:brightness-110"
          >
            Schedule Site Survey Slot
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setSubmittedLeadId(null);
              setName('');
              setPhone('');
              setEmail('');
              setNotes('');
            }}
            className="btn-press inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-[#7657F6]/20 bg-white px-5 py-3.5 text-sm font-bold text-[#17152D] hover:bg-[#F7F4FF]"
          >
            Submit Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[28px] border border-[#7657F6]/15 bg-white p-6 shadow-[0_24px_60px_-20px_rgba(118,87,246,0.18)] sm:p-8"
    >
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEE9FF] px-3.5 py-1 text-xs font-bold text-[#5336C9]">
          <Sparkles className="h-3.5 w-3.5 text-[#FF7D91]" />
          Zero-Obligation Assessment
        </span>
        <h3 className="mt-3 text-xl font-extrabold text-[#17152D] sm:text-2xl">{title}</h3>
        {!compact && <p className="mt-1.5 text-sm text-[#77748A]">{subtitle}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#77748A]">
            Full Name *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Rohan Deshmukh"
            className={`w-full rounded-2xl border px-4 py-2.5 text-sm outline-none transition-colors ${
              errors.name
                ? 'border-[#FF7D91] bg-[#FFE0D2]/30'
                : 'border-[#7657F6]/15 bg-[#F7F4FF]/40 focus:border-[#7657F6] focus:bg-white'
            }`}
          />
          {errors.name && <p className="mt-1 text-xs font-semibold text-[#FF7D91]">{errors.name}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#77748A]">
            Mobile Number *
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="98450 12345"
            className={`w-full rounded-2xl border px-4 py-2.5 text-sm outline-none transition-colors ${
              errors.phone
                ? 'border-[#FF7D91] bg-[#FFE0D2]/30'
                : 'border-[#7657F6]/15 bg-[#F7F4FF]/40 focus:border-[#7657F6] focus:bg-white'
            }`}
          />
          {errors.phone && <p className="mt-1 text-xs font-semibold text-[#FF7D91]">{errors.phone}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#77748A]">
            Email Address *
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.in"
            className={`w-full rounded-2xl border px-4 py-2.5 text-sm outline-none transition-colors ${
              errors.email
                ? 'border-[#FF7D91] bg-[#FFE0D2]/30'
                : 'border-[#7657F6]/15 bg-[#F7F4FF]/40 focus:border-[#7657F6] focus:bg-white'
            }`}
          />
          {errors.email && <p className="mt-1 text-xs font-semibold text-[#FF7D91]">{errors.email}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#77748A]">
            City *
          </label>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-2xl border border-[#7657F6]/15 bg-[#F7F4FF]/40 px-4 py-2.5 text-sm font-semibold text-[#17152D] outline-none focus:border-[#7657F6] focus:bg-white"
          >
            {INDIAN_CITIES.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name} ({c.state})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#77748A]">
            Property Segment
          </label>
          <select
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value as PropertyCategory)}
            className="w-full rounded-2xl border border-[#7657F6]/15 bg-[#F7F4FF]/40 px-4 py-2.5 text-sm font-semibold text-[#17152D] outline-none focus:border-[#7657F6] focus:bg-white"
          >
            <option value="residential">Residential Home / Villa</option>
            <option value="commercial">Commercial / Office / Clinic</option>
            <option value="industrial">Industrial Factory / Warehouse</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#77748A]">
            Avg. Monthly Bill (₹) *
          </label>
          <input
            type="number"
            min={500}
            value={monthlyBill}
            onChange={(e) => setMonthlyBill(e.target.value)}
            placeholder="4500"
            className={`w-full rounded-2xl border px-4 py-2.5 text-sm outline-none transition-colors ${
              errors.monthlyBill
                ? 'border-[#FF7D91] bg-[#FFE0D2]/30'
                : 'border-[#7657F6]/15 bg-[#F7F4FF]/40 focus:border-[#7657F6] focus:bg-white'
            }`}
          />
          {errors.monthlyBill && (
            <p className="mt-1 text-xs font-semibold text-[#FF7D91]">{errors.monthlyBill}</p>
          )}
        </div>
      </div>

      {!compact && (
        <div className="mt-4">
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#77748A]">
            Roof Notes (Optional)
          </label>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g. Need elevated pergola structure, or 3-phase meter upgrade..."
            className="w-full rounded-2xl border border-[#7657F6]/15 bg-[#F7F4FF]/40 px-4 py-2.5 text-sm outline-none focus:border-[#7657F6] focus:bg-white"
          />
        </div>
      )}

      <button
        type="submit"
        className="btn-press mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] px-6 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-10px_rgba(118,87,246,0.55)] hover:brightness-110"
      >
        Book Free Site Survey &amp; Quote
        <ArrowRight className="h-4 w-4 text-[#FFE0D2]" />
      </button>
    </form>
  );
}
