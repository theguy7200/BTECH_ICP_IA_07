import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bell,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquarePlus,
  Phone,
  Trash2,
  UserCheck,
  X,
  XCircle,
} from 'lucide-react';
import { getAdminSession, getAdminUsers } from '../store/adminStore';
import { addLeadNote, formatInr, updateLead } from '../store/leadStore';
import type { CrmStage, SolarLead } from '../types/solar';
import { useToast } from './ToastContext';

export const CRM_STAGES: { id: CrmStage; label: string; badge: string; headerBg: string }[] = [
  { id: 'NEW', label: 'New', badge: 'bg-sky-100 text-sky-900', headerBg: 'bg-sky-50 border-sky-200' },
  { id: 'CONTACTED', label: 'Contacted', badge: 'bg-amber-100 text-amber-900', headerBg: 'bg-amber-50 border-amber-200' },
  {
    id: 'SITE_VISIT_SCHEDULED',
    label: 'Site Visit Scheduled',
    badge: 'bg-indigo-100 text-indigo-900',
    headerBg: 'bg-indigo-50 border-indigo-200',
  },
  { id: 'QUOTED', label: 'Quoted', badge: 'bg-purple-100 text-purple-900', headerBg: 'bg-purple-50 border-purple-200' },
  { id: 'WON', label: 'Won', badge: 'bg-emerald-100 text-[#16A34A]', headerBg: 'bg-emerald-50 border-emerald-200' },
  { id: 'LOST', label: 'Lost', badge: 'bg-red-100 text-red-700', headerBg: 'bg-red-50 border-red-200' },
];

const LOST_REASONS = [
  'Price / Budget Mismatch',
  'Heavy Tree / Neighbor Shading',
  'Roof Structural / Waterproofing Concern',
  'Rented Property / No NOC',
  'Selected Another EPC Vendor',
  'Deferred Purchase Timeline',
];

interface LeadDetailDrawerProps {
  lead: SolarLead | null;
  onClose: () => void;
  onLeadUpdated: (leads: SolarLead[]) => void;
  onDeleteLead: (leadId: string) => void;
}

export function LeadDetailDrawer({
  lead,
  onClose,
  onLeadUpdated,
  onDeleteLead,
}: LeadDetailDrawerProps) {
  const { showToast } = useToast();
  const users = getAdminUsers().filter((u) => u.active);
  const session = getAdminSession();

  const [noteText, setNoteText] = useState('');
  const [followUpDate, setFollowUpDate] = useState('');
  const [reminderText, setReminderText] = useState('');
  const [lostModalOpen, setLostModalOpen] = useState(false);
  const [selectedLostReason, setSelectedLostReason] = useState(LOST_REASONS[0]);

  useEffect(() => {
    if (lead) {
      setFollowUpDate(lead.followUpDate ?? '');
      setReminderText(lead.reminderText ?? '');
      setSelectedLostReason(lead.lostReason ?? LOST_REASONS[0]);
      setLostModalOpen(false);
    }
  }, [lead]);

  if (!lead) return null;

  const estKw = lead.quote?.actualSystemKw ?? lead.quote?.recommendedKw ?? Math.max(2, Math.round(lead.monthlyBillInr / 1000));
  const estPanels = lead.quote?.panelsCount ?? Math.ceil((estKw * 1000) / 540);
  const estValue = lead.quote?.estimatedCostInr ?? Math.round(estKw * 55000);
  const estSavingsYr = lead.quote?.annualSavingsInr ?? Math.round(lead.monthlyBillInr * 10.5);
  const estRoofSqM = lead.quote?.roofAreaSqM ?? Math.round((lead.quote?.roofAreaSqFt ?? 550) / 10.7639);

  const handleStageChange = (nextStage: CrmStage) => {
    if (nextStage === 'LOST') {
      setLostModalOpen(true);
      return;
    }
    const updated = updateLead(lead.id, { status: nextStage, lostReason: undefined });
    onLeadUpdated(updated);
    showToast({
      type: 'success',
      title: `Stage updated to ${CRM_STAGES.find((s) => s.id === nextStage)?.label}`,
    });
  };

  const handleAssigneeChange = (assignedTo: string) => {
    const updated = updateLead(lead.id, { assignedTo });
    onLeadUpdated(updated);
    showToast({
      type: 'info',
      title: `Assigned to ${assignedTo}`,
    });
  };

  const handleSaveFollowUp = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = updateLead(lead.id, {
      followUpDate: followUpDate || undefined,
      reminderText: reminderText.trim() || undefined,
    });
    onLeadUpdated(updated);
    showToast({
      type: 'success',
      title: 'Follow-up & reminder saved',
      description: followUpDate ? `Scheduled for ${followUpDate}` : 'Reminder updated.',
    });
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    const updated = addLeadNote(lead.id, noteText, session?.name ?? 'Admin');
    onLeadUpdated(updated);
    setNoteText('');
    showToast({ type: 'success', title: 'Note added to timeline' });
  };

  const handleConfirmLost = () => {
    const updated = updateLead(lead.id, {
      status: 'LOST',
      lostReason: selectedLostReason,
    });
    addLeadNote(lead.id, `Marked LOST — Reason: ${selectedLostReason}`, session?.name ?? 'Admin');
    onLeadUpdated(updated);
    setLostModalOpen(false);
    showToast({
      type: 'info',
      title: 'Lead marked as Lost',
      description: selectedLostReason,
    });
  };

  const handleMarkWon = () => {
    const updated = updateLead(lead.id, { status: 'WON', lostReason: undefined });
    addLeadNote(lead.id, 'Deal marked WON! Proceeding to commissioning.', session?.name ?? 'Admin');
    onLeadUpdated(updated);
    showToast({
      type: 'success',
      title: 'Deal Marked Won!',
      description: `${lead.name} (${estKw} kW) added to Won revenue.`,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-xl flex-col bg-white shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-start justify-between border-b border-slate-200 bg-[#0B3D2E] px-6 py-5 text-white">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold text-[#F59E0B]">
                {lead.id}
              </span>
              <span className="text-xs text-emerald-100/80 capitalize">
                {lead.propertyType} • {lead.source.replace('_', ' ')}
              </span>
            </div>
            <h2 className="mt-1.5 text-xl font-extrabold">{lead.name}</h2>
            <p className="mt-0.5 flex items-center gap-3 text-xs text-emerald-100/85">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" />
                {lead.city}
              </span>
              <span className="inline-flex items-center gap-1">
                <Phone className="h-3.5 w-3.5 text-[#F59E0B]" />
                {lead.phone}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-emerald-100 hover:bg-white/10 hover:text-white"
            aria-label="Close drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Quick Stage & Assignee Controls */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Pipeline Stage
              </label>
              <select
                value={lead.status}
                onChange={(e) => handleStageChange(e.target.value as CrmStage)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-[#0F172A] outline-none focus:border-[#0B3D2E]"
              >
                {CRM_STAGES.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Assigned Salesperson
              </label>
              <select
                value={lead.assignedTo ?? ''}
                onChange={(e) => handleAssigneeChange(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-[#0F172A] outline-none focus:border-[#0B3D2E]"
              >
                <option value="">Unassigned</option>
                {users.map((u) => (
                  <option key={u.id} value={u.name}>
                    {u.name} ({u.role})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Win / Loss Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleMarkWon}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#16A34A] px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Mark as Won
            </button>
            <button
              type="button"
              onClick={() => setLostModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-bold text-red-700 hover:bg-red-100"
            >
              <XCircle className="h-3.5 w-3.5" />
              Mark as Lost
            </button>
            <Link
              to={`/book/${lead.id}`}
              className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-[#0B3D2E] hover:bg-slate-50"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Survey Page
            </Link>
          </div>

          {lostModalOpen && (
            <div className="rounded-2xl border border-red-200 bg-red-50/70 p-4 space-y-3">
              <p className="text-xs font-bold text-red-800">Select Lost Reason</p>
              <select
                value={selectedLostReason}
                onChange={(e) => setSelectedLostReason(e.target.value)}
                className="w-full rounded-xl border border-red-200 bg-white px-3 py-2 text-xs font-semibold outline-none"
              >
                {LOST_REASONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleConfirmLost}
                  className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-red-700"
                >
                  Confirm Lost
                </button>
                <button
                  type="button"
                  onClick={() => setLostModalOpen(false)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {lead.status === 'LOST' && lead.lostReason && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800">
              <span className="font-bold">Lost Reason:</span> {lead.lostReason}
            </div>
          )}

          {/* Customer & Solar Specs Grid */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Customer &amp; Solar Quotation Specs
            </h3>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <p className="text-slate-400">Email</p>
                <p className="font-bold text-[#0F172A] flex items-center gap-1 truncate">
                  <Mail className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                  {lead.email}
                </p>
              </div>
              <div>
                <p className="text-slate-400">Monthly Bill</p>
                <p className="font-extrabold text-[#0B3D2E]">{formatInr(lead.monthlyBillInr)}</p>
              </div>
              <div>
                <p className="text-slate-400">Roof Area</p>
                <p className="font-bold text-[#0F172A]">{estRoofSqM} m²</p>
              </div>
              <div>
                <p className="text-slate-400">Recommended Capacity</p>
                <p className="font-bold text-[#0F172A]">
                  {estKw} kW ({estPanels} panels)
                </p>
              </div>
              <div>
                <p className="text-slate-400">Quotation Value</p>
                <p className="font-extrabold text-[#0F172A]">{formatInr(estValue)}</p>
              </div>
              <div>
                <p className="text-slate-400">Est. Annual Savings</p>
                <p className="font-extrabold text-[#16A34A]">{formatInr(estSavingsYr)}/yr</p>
              </div>
            </div>
            {lead.booking && (
              <div className="mt-2 rounded-xl bg-white border border-indigo-200 p-3 text-xs">
                <p className="font-bold text-indigo-900 flex items-center gap-1.5">
                  <UserCheck className="h-3.5 w-3.5" />
                  Site Visit: {lead.booking.date} ({lead.booking.timeSlot})
                </p>
                <p className="mt-0.5 text-slate-600">
                  {lead.booking.roofType} • {lead.booking.visitMode}
                </p>
              </div>
            )}
          </div>

          {/* Follow-up & Reminder */}
          <form
            onSubmit={handleSaveFollowUp}
            className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3"
          >
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Bell className="h-3.5 w-3.5 text-[#F59E0B]" />
              Follow-Up Date &amp; Reminder
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-500">
                  Next Follow-up Date
                </label>
                <div className="relative">
                  <Calendar className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input
                    type="date"
                    value={followUpDate}
                    onChange={(e) => setFollowUpDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 pl-8 pr-3 py-2 text-xs font-semibold outline-none focus:border-[#0B3D2E]"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-slate-500">
                  Reminder Note
                </label>
                <input
                  type="text"
                  value={reminderText}
                  onChange={(e) => setReminderText(e.target.value)}
                  placeholder="e.g. Call after 4 PM"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-[#0B3D2E]"
                />
              </div>
            </div>
            <button
              type="submit"
              className="rounded-xl bg-[#0B3D2E] px-4 py-2 text-xs font-bold text-white hover:bg-[#14533F]"
            >
              Save Follow-Up
            </button>
          </form>

          {/* Notes Timeline */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Notes Timeline
            </h3>
            <form onSubmit={handleAddNote} className="flex gap-2">
              <input
                type="text"
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Log call outcome, site feedback, or quote update..."
                className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2 text-xs outline-none focus:border-[#0B3D2E]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#F59E0B] px-3.5 py-2 text-xs font-extrabold text-[#0F172A] hover:bg-amber-400"
              >
                <MessageSquarePlus className="h-3.5 w-3.5" />
                Add
              </button>
            </form>

            <div className="space-y-2.5 pt-1">
              {(lead.notesTimeline ?? []).length === 0 && !lead.notes ? (
                <p className="text-xs text-slate-400 italic">No activity notes yet.</p>
              ) : (
                <>
                  {(lead.notesTimeline ?? []).map((n) => (
                    <div
                      key={n.id}
                      className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs"
                    >
                      <div className="flex items-center justify-between text-[11px] text-slate-400">
                        <span className="font-bold text-[#0B3D2E]">{n.author}</span>
                        <span>{new Date(n.createdAt).toLocaleString('en-IN')}</span>
                      </div>
                      <p className="mt-1 text-slate-700">{n.text}</p>
                    </div>
                  ))}
                  {lead.notes && (
                    <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs">
                      <span className="text-[11px] font-bold text-slate-500">Initial Inquiry Note</span>
                      <p className="mt-1 text-slate-700">{lead.notes}</p>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {/* Footer Delete */}
        <div className="flex items-center justify-between border-t border-slate-200 px-6 py-3 bg-slate-50">
          <span className="text-[11px] text-slate-400">
            Created {new Date(lead.createdAt).toLocaleDateString('en-IN')}
          </span>
          <button
            type="button"
            onClick={() => onDeleteLead(lead.id)}
            className="inline-flex items-center gap-1 text-xs font-bold text-red-600 hover:text-red-700"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete Lead
          </button>
        </div>
      </div>
    </div>
  );
}
