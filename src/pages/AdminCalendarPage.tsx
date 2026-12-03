import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  Edit3,
  MapPin,
  Phone,
  Plus,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { useToast } from '../components/ToastContext';
import { getAdminUsers, getCalendarSlots, saveCalendarSlots } from '../store/adminStore';
import { getLeads } from '../store/leadStore';
import type { CalendarSlot } from '../types/solar';

const TIME_WINDOWS = [
  '09:30 AM – 11:00 AM',
  '10:30 AM – 12:00 PM',
  '11:30 AM – 01:00 PM',
  '02:30 PM – 04:00 PM',
  '04:30 PM – 06:00 PM',
];

export function AdminCalendarPage() {
  const { showToast } = useToast();
  const salesReps = getAdminUsers().filter((u) => u.active);
  const leads = getLeads();

  const [slots, setSlots] = useState<CalendarSlot[]>(() => getCalendarSlots());
  const [yearMonth, setYearMonth] = useState({ year: 2026, month: 11 }); // 0-indexed -> 11 = Dec 2026
  const [repFilter, setRepFilter] = useState<string>('ALL');

  const [selectedSlot, setSelectedSlot] = useState<CalendarSlot | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editingSlotId, setEditingSlotId] = useState<string | null>(null);

  const [formDate, setFormDate] = useState('2026-12-10');
  const [formTime, setFormTime] = useState(TIME_WINDOWS[0]);
  const [formRep, setFormRep] = useState(salesReps[0]?.name ?? 'Rohan Kulkarni');
  const [formCity, setFormCity] = useState('Mathura');
  const [formStatus, setFormStatus] = useState<'available' | 'booked'>('available');
  const [formCustomer, setFormCustomer] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formNotes, setFormNotes] = useState('');

  // Merge calendar slots with any lead bookings not yet listed in slots
  const mergedSlots = useMemo(() => {
    const existingLeadIds = new Set(slots.map((s) => s.leadId).filter(Boolean));
    const leadSlots: CalendarSlot[] = leads
      .filter((l) => l.booking && !existingLeadIds.has(l.id))
      .map((l) => ({
        id: `lead-slot-${l.id}`,
        date: l.booking!.date,
        timeSlot: l.booking!.timeSlot,
        salesperson: l.assignedTo ?? 'Rohan Kulkarni',
        city: l.city,
        status: 'booked',
        leadId: l.id,
        customerName: l.name,
        customerPhone: l.phone,
        notes: `${l.booking!.roofType} • ${l.booking!.notes}`,
      }));

    const all = [...slots, ...leadSlots];
    return repFilter === 'ALL'
      ? all
      : all.filter((s) => s.salesperson === repFilter);
  }, [slots, leads, repFilter]);

  const monthLabel = new Date(yearMonth.year, yearMonth.month, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const calendarDays = useMemo(() => {
    const firstDay = new Date(yearMonth.year, yearMonth.month, 1).getDay();
    const totalDays = new Date(yearMonth.year, yearMonth.month + 1, 0).getDate();
    const cells: (number | null)[] = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= totalDays; d++) cells.push(d);
    return cells;
  }, [yearMonth]);

  const changeMonth = (delta: number) => {
    setYearMonth((prev) => {
      const next = new Date(prev.year, prev.month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  };

  const openCreate = (presetDate?: string) => {
    setEditingSlotId(null);
    setFormDate(
      presetDate ??
        `${yearMonth.year}-${String(yearMonth.month + 1).padStart(2, '0')}-12`
    );
    setFormTime(TIME_WINDOWS[0]);
    setFormRep(salesReps[0]?.name ?? 'Rohan Kulkarni');
    setFormCity('Mathura');
    setFormStatus('available');
    setFormCustomer('');
    setFormPhone('');
    setFormNotes('');
    setFormOpen(true);
  };

  const openEdit = (slot: CalendarSlot) => {
    setSelectedSlot(null);
    setEditingSlotId(slot.id);
    setFormDate(slot.date);
    setFormTime(slot.timeSlot);
    setFormRep(slot.salesperson);
    setFormCity(slot.city);
    setFormStatus(slot.status);
    setFormCustomer(slot.customerName ?? '');
    setFormPhone(slot.customerPhone ?? '');
    setFormNotes(slot.notes ?? '');
    setFormOpen(true);
  };

  const handleSaveSlot = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: CalendarSlot = {
      id: editingSlotId ?? `slot-${Date.now()}`,
      date: formDate,
      timeSlot: formTime,
      salesperson: formRep,
      city: formCity,
      status: formStatus,
      customerName: formStatus === 'booked' ? formCustomer.trim() || 'Walk-in Lead' : undefined,
      customerPhone: formStatus === 'booked' ? formPhone.trim() : undefined,
      notes: formNotes.trim() || undefined,
    };

    const existsInSaved = slots.some((s) => s.id === payload.id);
    const next = existsInSaved
      ? slots.map((s) => (s.id === payload.id ? payload : s))
      : [payload, ...slots];

    setSlots(next);
    saveCalendarSlots(next);
    setFormOpen(false);
    showToast({
      type: 'success',
      title: existsInSaved ? 'Visit slot updated' : 'Visit slot created',
      description: `${formDate} • ${formRep}`,
    });
  };

  const handleDeleteSlot = (slotId: string) => {
    const next = slots.filter((s) => s.id !== slotId);
    setSlots(next);
    saveCalendarSlots(next);
    setSelectedSlot(null);
    showToast({ type: 'info', title: 'Slot removed' });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">Site Visit Calendar</h1>
          <p className="text-xs text-slate-500">
            Manage available survey slots, booked customer visits, and engineer assignments.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={repFilter}
            onChange={(e) => setRepFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold outline-none"
          >
            <option value="ALL">All Engineers / Reps</option>
            {salesReps.map((r) => (
              <option key={r.id} value={r.name}>
                {r.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => openCreate()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B3D2E] px-4 py-2 text-xs font-bold text-white hover:bg-[#14533F]"
          >
            <Plus className="h-4 w-4 text-[#F59E0B]" />
            Create Visit Slot
          </button>
        </div>
      </div>

      {/* Month Controls + Legend */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => changeMonth(-1)}
            className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-50"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-sm font-extrabold text-[#0F172A] min-w-[140px] text-center">
            {monthLabel}
          </span>
          <button
            type="button"
            onClick={() => changeMonth(1)}
            className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-50"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5 text-[#0B3D2E]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
            Booked Visit
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#16A34A]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
            Available Slot
          </span>
        </div>
      </div>

      {/* Monthly Grid */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="min-w-[640px]">
          <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50 text-center text-[11px] font-bold uppercase text-slate-500">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d} className="py-2.5">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 divide-x divide-y divide-slate-100">
          {calendarDays.map((day, idx) => {
            if (!day) {
              return <div key={`empty-${idx}`} className="min-h-[104px] bg-slate-50/40" />;
            }
            const dateStr = `${yearMonth.year}-${String(yearMonth.month + 1).padStart(
              2,
              '0'
            )}-${String(day).padStart(2, '0')}`;
            const daySlots = mergedSlots.filter((s) => s.date === dateStr);

            return (
              <div
                key={dateStr}
                className="min-h-[104px] p-1.5 sm:p-2 transition-colors hover:bg-slate-50/60"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">{day}</span>
                  <button
                    type="button"
                    onClick={() => openCreate(dateStr)}
                    className="rounded p-0.5 text-slate-400 hover:bg-slate-200 hover:text-[#0B3D2E]"
                    title="Add slot on this date"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>

                <div className="mt-1.5 space-y-1">
                  {daySlots.map((slot) => (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`w-full rounded-lg px-2 py-1 text-left text-[10px] font-bold transition-all truncate ${
                        slot.status === 'booked'
                          ? 'bg-[#0B3D2E] text-white hover:bg-[#14533F]'
                          : 'bg-emerald-50 text-[#16A34A] border border-emerald-200 hover:bg-emerald-100'
                      }`}
                    >
                      {slot.status === 'booked'
                        ? `● ${slot.customerName ?? 'Booked'}`
                        : `○ Open (${slot.salesperson.split(' ')[0]})`}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
          </div>
        </div>
      </div>

      {/* Booking Details Popup */}
      {selectedSlot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                    selectedSlot.status === 'booked'
                      ? 'bg-amber-100 text-amber-900'
                      : 'bg-emerald-100 text-[#16A34A]'
                  }`}
                >
                  {selectedSlot.status === 'booked' ? 'Booked Site Visit' : 'Available Window'}
                </span>
                <h2 className="mt-1.5 text-lg font-extrabold text-[#0F172A]">
                  {selectedSlot.customerName ?? 'Open Engineering Slot'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSlot(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-2.5 rounded-2xl bg-slate-50 p-4 text-xs">
              <p className="flex items-center gap-2 font-semibold text-slate-700">
                <CalendarIcon className="h-4 w-4 text-[#0B3D2E]" />
                {selectedSlot.date}
              </p>
              <p className="flex items-center gap-2 font-semibold text-slate-700">
                <Clock className="h-4 w-4 text-[#F59E0B]" />
                {selectedSlot.timeSlot}
              </p>
              <p className="flex items-center gap-2 font-semibold text-slate-700">
                <User className="h-4 w-4 text-[#0B3D2E]" />
                Assigned: {selectedSlot.salesperson}
              </p>
              <p className="flex items-center gap-2 font-semibold text-slate-700">
                <MapPin className="h-4 w-4 text-[#16A34A]" />
                City: {selectedSlot.city}
              </p>
              {selectedSlot.customerPhone && (
                <p className="flex items-center gap-2 font-semibold text-slate-700">
                  <Phone className="h-4 w-4 text-slate-500" />
                  {selectedSlot.customerPhone}
                </p>
              )}
              {selectedSlot.notes && (
                <p className="border-t border-slate-200 pt-2 text-slate-600">
                  {selectedSlot.notes}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              {selectedSlot.leadId && (
                <Link
                  to={`/book/${selectedSlot.leadId}`}
                  className="rounded-xl bg-[#0B3D2E] px-4 py-2 text-xs font-bold text-white hover:bg-[#14533F]"
                >
                  Open Booking Page
                </Link>
              )}

              <div className="ml-auto flex gap-2">
                {!selectedSlot.id.startsWith('lead-slot-') && (
                  <>
                    <button
                      type="button"
                      onClick={() => openEdit(selectedSlot)}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteSlot(selectedSlot.id)}
                      className="inline-flex items-center gap-1 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create / Edit Slot Modal */}
      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[#0F172A]">
                {editingSlotId ? 'Edit Visit Slot' : 'Create Site Visit Slot'}
              </h2>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSlot} className="mt-4 space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-bold text-slate-600">Date</label>
                  <input
                    type="date"
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 font-semibold"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-600">Time Slot</label>
                  <select
                    value={formTime}
                    onChange={(e) => setFormTime(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2"
                  >
                    {TIME_WINDOWS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-bold text-slate-600">Assign Rep</label>
                  <select
                    value={formRep}
                    onChange={(e) => setFormRep(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2"
                  >
                    {salesReps.map((r) => (
                      <option key={r.id} value={r.name}>
                        {r.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-600">City</label>
                  <input
                    type="text"
                    value={formCity}
                    onChange={(e) => setFormCity(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block font-bold text-slate-600">Slot Status</label>
                <select
                  value={formStatus}
                  onChange={(e) => setFormStatus(e.target.value as 'available' | 'booked')}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-bold"
                >
                  <option value="available">Available Window</option>
                  <option value="booked">Booked Customer Visit</option>
                </select>
              </div>

              {formStatus === 'booked' && (
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Customer Name"
                    value={formCustomer}
                    onChange={(e) => setFormCustomer(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2"
                  />
                  <input
                    type="tel"
                    placeholder="Customer Phone"
                    value={formPhone}
                    onChange={(e) => setFormPhone(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
              )}

              <div>
                <label className="mb-1 block font-bold text-slate-600">Notes</label>
                <input
                  type="text"
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  placeholder="Optional roof or territory notes"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#0B3D2E] py-3 font-bold text-white hover:bg-[#14533F]"
              >
                Save Calendar Slot
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
