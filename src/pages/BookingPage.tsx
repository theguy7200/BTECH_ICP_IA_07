import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
  Sun,
  UserCheck,
} from 'lucide-react';
import { useToast } from '../components/ToastContext';
import { formatInr, getLeadById, saveSurveyBooking } from '../store/leadStore';
import type { SolarLead, SurveyBooking } from '../types/solar';

const TIME_SLOTS = [
  '09:00 AM – 10:30 AM',
  '10:30 AM – 12:00 PM',
  '12:30 PM – 02:00 PM',
  '03:00 PM – 04:30 PM',
  '04:30 PM – 06:00 PM',
];

const ROOF_TYPES: SurveyBooking['roofType'][] = [
  'RCC Flat Roof',
  'Elevated Pergola',
  'Metal Tin Shed',
  'Sloped Tile Roof',
];

export function BookingPage() {
  const { leadId = 'SG-DEMO-1001' } = useParams<{ leadId: string }>();
  const { showToast } = useToast();

  const [lead, setLead] = useState<SolarLead | undefined>(() => getLeadById(leadId));
  const [date, setDate] = useState(() => {
    const tomorrow = new Date(Date.now() + 86400000);
    return tomorrow.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [roofType, setRoofType] = useState<SurveyBooking['roofType']>('RCC Flat Roof');
  const [visitMode, setVisitMode] = useState<SurveyBooking['visitMode']>(
    'On-Site Engineer Visit'
  );
  const [notes, setNotes] = useState('');
  const [confirmed, setConfirmed] = useState<SurveyBooking | undefined>(lead?.booking);

  useEffect(() => {
    const found = getLeadById(leadId);
    setLead(found);
    if (found?.booking) {
      setConfirmed(found.booking);
      setDate(found.booking.date);
      setTimeSlot(found.booking.timeSlot);
      setRoofType(found.booking.roofType);
      setVisitMode(found.booking.visitMode);
      setNotes(found.booking.notes);
    }
  }, [leadId]);

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) {
      showToast({
        type: 'error',
        title: 'Select a survey date',
        description: 'Please pick an available date for our solar engineer.',
      });
      return;
    }

    const booking: SurveyBooking = {
      date,
      timeSlot,
      roofType,
      visitMode,
      notes: notes.trim(),
      bookedAt: new Date().toISOString(),
    };

    const updated = saveSurveyBooking(leadId, booking);
    setLead(updated);
    setConfirmed(booking);
    showToast({
      type: 'success',
      title: 'Site survey confirmed!',
      description: `Scheduled for ${date} (${timeSlot}).`,
    });
  };

  return (
    <div className="bg-gradient-to-b from-[#F7F4FF] via-[#FFF9F4] to-[#FFF9F4] py-10 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/solar-calculator"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#77748A] hover:text-[#5336C9]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Solar Calculator
        </Link>

        <div className="mt-5 grid gap-8 lg:grid-cols-12">
          {/* Lead & Estimate Summary */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-[28px] bg-gradient-to-br from-[#7657F6] via-[#5336C9] to-[#17152D] p-6 text-white shadow-xl">
              <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold text-[#FFE0D2]">
                Booking Ref: {leadId}
              </span>
              <h1 className="mt-3 font-display text-2xl font-extrabold">
                Free 3D Solar Site Survey
              </h1>
              <p className="mt-1.5 text-sm text-[#EEE9FF]/85">
                {lead
                  ? `Prepared for ${lead.name} (${lead.city})`
                  : 'Reserve your rooftop assessment with a SuryaGrid certified engineer.'}
              </p>

              {lead && (
                <div className="mt-5 space-y-2.5 rounded-2xl bg-white/10 p-4 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#EEE9FF]/75">Segment</span>
                    <span className="font-bold capitalize">{lead.propertyType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#EEE9FF]/75">Monthly Bill</span>
                    <span className="font-bold">{formatInr(lead.monthlyBillInr)}</span>
                  </div>
                  {lead.quote && (
                    <>
                      <div className="flex justify-between">
                        <span className="text-[#EEE9FF]/75">Estimated Capacity</span>
                        <span className="font-extrabold text-[#BFE8FF]">
                          {lead.quote.recommendedKw} kW
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#EEE9FF]/75">Net Estimated Price</span>
                        <span className="font-bold">{formatInr(lead.quote.netCostInr)}</span>
                      </div>
                    </>
                  )}
                </div>
              )}

              <div className="mt-5 space-y-2.5 text-xs text-[#EEE9FF]/90">
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#32BFA0]" />
                  Shade path &amp; parapet height LiDAR mapping
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#32BFA0]" />
                  DISCOM sanctioned load &amp; meter box check
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#32BFA0]" />
                  Zero-obligation final CAD + subsidy report
                </p>
              </div>
            </div>
          </div>

          {/* Booking Scheduler or Confirmation */}
          <div className="lg:col-span-7">
            {confirmed ? (
              <div className="rounded-[28px] border border-[#32BFA0]/30 bg-white p-7 shadow-lg sm:p-9">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#32BFA0] to-[#7657F6] text-white">
                    <UserCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#32BFA0]">
                      Survey Confirmed
                    </span>
                    <h2 className="font-display text-2xl font-extrabold text-[#17152D]">
                      Your Solar Engineer Visit Is Booked!
                    </h2>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 rounded-2xl bg-[#F7F4FF] p-5 sm:grid-cols-2 text-sm">
                  <div>
                    <p className="text-xs font-semibold text-[#77748A]">Survey Date</p>
                    <p className="mt-0.5 font-bold text-[#17152D] flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-[#7657F6]" />
                      {confirmed.date}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#77748A]">Arrival Window</p>
                    <p className="mt-0.5 font-bold text-[#17152D] flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-[#FF7D91]" />
                      {confirmed.timeSlot}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#77748A]">Roof Type</p>
                    <p className="mt-0.5 font-bold text-[#17152D] flex items-center gap-1.5">
                      <Sun className="h-4 w-4 text-[#5336C9]" />
                      {confirmed.roofType}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#77748A]">Inspection Mode</p>
                    <p className="mt-0.5 font-bold text-[#17152D] flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-[#32BFA0]" />
                      {confirmed.visitMode}
                    </p>
                  </div>
                </div>

                {confirmed.notes && (
                  <p className="mt-4 rounded-2xl bg-[#EEE9FF]/60 px-4 py-3 text-xs text-[#17152D]">
                    <span className="font-bold">Access Notes:</span> {confirmed.notes}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setConfirmed(undefined)}
                    className="btn-press rounded-full border border-[#7657F6]/20 px-5 py-2.5 text-sm font-bold text-[#5336C9] hover:bg-[#F7F4FF]"
                  >
                    Reschedule Slot
                  </button>
                  <Link
                    to="/projects"
                    className="btn-press rounded-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] px-5 py-2.5 text-sm font-bold text-white hover:brightness-110"
                  >
                    Explore Installed Projects
                  </Link>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleConfirm}
                className="rounded-[28px] border border-[#7657F6]/15 bg-white p-7 shadow-lg sm:p-8 space-y-6"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-extrabold text-[#17152D]">
                    Select Date &amp; Roof Details
                  </h2>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#32BFA0]">
                    <ShieldCheck className="h-4 w-4" />
                    100% Free Visit
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#77748A]">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      value={date}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full rounded-2xl border border-[#7657F6]/15 bg-[#F7F4FF]/40 px-3.5 py-2.5 text-sm font-semibold outline-none focus:border-[#7657F6] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#77748A]">
                      Assessment Mode
                    </label>
                    <select
                      value={visitMode}
                      onChange={(e) =>
                        setVisitMode(e.target.value as SurveyBooking['visitMode'])
                      }
                      className="w-full rounded-2xl border border-[#7657F6]/15 bg-[#F7F4FF]/40 px-3.5 py-2.5 text-sm font-semibold outline-none focus:border-[#7657F6] focus:bg-white"
                    >
                      <option value="On-Site Engineer Visit">On-Site Engineer Visit</option>
                      <option value="Video + Drone Assessment">Video + Drone Assessment</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#77748A]">
                    Preferred Arrival Window
                  </label>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={`btn-press rounded-full border px-3 py-2.5 text-xs font-bold transition-all ${
                          timeSlot === slot
                            ? 'border-[#7657F6] bg-gradient-to-r from-[#7657F6] to-[#5336C9] text-white shadow-sm'
                            : 'border-[#7657F6]/15 bg-white text-[#17152D] hover:bg-[#F7F4FF]'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#77748A]">
                    Roof Surface Type
                  </label>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {ROOF_TYPES.map((rt) => (
                      <button
                        key={rt}
                        type="button"
                        onClick={() => setRoofType(rt)}
                        className={`btn-press rounded-2xl border px-3.5 py-2.5 text-left text-xs font-bold transition-all ${
                          roofType === rt
                            ? 'border-[#7657F6] bg-[#EEE9FF] text-[#5336C9]'
                            : 'border-[#7657F6]/15 bg-white text-[#17152D] hover:bg-[#F7F4FF]'
                        }`}
                      >
                        {rt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#77748A]">
                    Terrace Access / Gate Instructions
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Call upon arrival at main gate; roof key is with security..."
                    className="w-full rounded-2xl border border-[#7657F6]/15 bg-[#F7F4FF]/40 px-3.5 py-2.5 text-sm outline-none focus:border-[#7657F6] focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-press w-full rounded-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg hover:brightness-110"
                >
                  Confirm Free Site Survey Slot
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
