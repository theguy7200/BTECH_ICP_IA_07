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
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#16A34A] text-white shadow-md shadow-emerald-600/20">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <span className="mt-4 inline-block rounded-full bg-white px-3 py-1 text-xs font-bold text-[#0B3D2E] border border-emerald-200">
          Reference ID: {submittedLeadId}
        </span>
        <h3 className="mt-3 text-xl font-bold text-[#0F172A]">
          Thank you, {name.split(' ')[0]}! Your solar profile is ready.
        </h3>
        <p className="mt-2 text-sm text-slate-600">
          Reserve your preferred date and time for a free 3D roof survey, or submit another request.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate(`/book/${submittedLeadId}`)}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#0B3D2E] px-5 py-3 text-sm font-bold text-white transition-all hover:bg-[#14533F]"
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
            className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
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
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8"
    >
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F2FE] px-3 py-1 text-xs font-bold text-[#0B3D2E]">
          <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" />
          Zero-Obligation Assessment
        </span>
        <h3 className="mt-3 text-xl font-bold text-[#0F172A] sm:text-2xl">{title}</h3>
        {!compact && <p className="mt-1.5 text-sm text-slate-600">{subtitle}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
            Full Name *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Rohan Deshmukh"
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors ${
              errors.name
                ? 'border-red-400 bg-red-50/40'
                : 'border-slate-200 focus:border-[#0B3D2E]'
            }`}
          />
          {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
            Mobile Number *
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="98450 12345"
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors ${
              errors.phone
                ? 'border-red-400 bg-red-50/40'
                : 'border-slate-200 focus:border-[#0B3D2E]'
            }`}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
            Email Address *
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.in"
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors ${
              errors.email
                ? 'border-red-400 bg-red-50/40'
                : 'border-slate-200 focus:border-[#0B3D2E]'
            }`}
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
            City *
          </label>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3D2E]"
          >
            {INDIAN_CITIES.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name} ({c.state})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
            Property Segment
          </label>
          <select
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value as PropertyCategory)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3D2E]"
          >
            <option value="residential">Residential Home / Villa</option>
            <option value="commercial">Commercial / Office / Clinic</option>
            <option value="industrial">Industrial Factory / Warehouse</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
            Avg. Monthly Bill (₹) *
          </label>
          <input
            type="number"
            min={500}
            value={monthlyBill}
            onChange={(e) => setMonthlyBill(e.target.value)}
            placeholder="4500"
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors ${
              errors.monthlyBill
                ? 'border-red-400 bg-red-50/40'
                : 'border-slate-200 focus:border-[#0B3D2E]'
            }`}
          />
          {errors.monthlyBill && (
            <p className="mt-1 text-xs text-red-600">{errors.monthlyBill}</p>
          )}
        </div>
      </div>

      {!compact && (
        <div className="mt-4">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
            Roof Notes (Optional)
          </label>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g. Need elevated pergola structure, or 3-phase meter upgrade..."
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0B3D2E]"
          />
        </div>
      )}

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B3D2E] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-950/15 transition-all hover:bg-[#14533F] hover:-translate-y-0.5"
      >
        Book Free Site Survey &amp; Quote
        <ArrowRight className="h-4 w-4 text-[#F59E0B]" />
      </button>
    </form>
  );
}
