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
  { id: 'NEW', label: 'New', badge: 'bg-[#BFE8FF] text-[#17152D]', headerBg: 'bg-[#BFE8FF]/55 border-[#BFE8FF]' },
  { id: 'CONTACTED', label: 'Contacted', badge: 'bg-[#FFE0D2] text-[#17152D]', headerBg: 'bg-[#FFE0D2]/75 border-[#FFB454]/40' },
  {
    id: 'SITE_VISIT_SCHEDULED',
    label: 'Site Visit Scheduled',
    badge: 'bg-[#EEE9FF] text-[#5336C9]',
    headerBg: 'bg-[#EEE9FF] border-[#7657F6]/25',
  },
  { id: 'QUOTED', label: 'Quoted', badge: 'bg-[#7657F6]/15 text-[#5336C9]', headerBg: 'bg-[#F7F4FF] border-[#7657F6]/30' },
  { id: 'WON', label: 'Won', badge: 'bg-[#32BFA0]/20 text-[#32BFA0]', headerBg: 'bg-[#32BFA0]/15 border-[#32BFA0]/35' },
  { id: 'LOST', label: 'Lost', badge: 'bg-[#FF7D91]/20 text-[#FF7D91]', headerBg: 'bg-[#FF7D91]/15 border-[#FF7D91]/35' },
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

  const estKw =
    lead.quote?.actualSystemKw ??
    lead.quote?.recommendedKw ??
    Math.max(2, Math.round(lead.monthlyBillInr / 1000));
  const estPanels = lead.quote?.panelsCount ?? Math.ceil((estKw * 1000) / 540);
  const estValue = lead.quote?.estimatedCostInr ?? Math.round(estKw * 55000);
  const estSavingsYr = lead.quote?.annualSavingsInr ?? Math.round(lead.monthlyBillInr * 10.5);
  const estRoofSqM =
    lead.quote?.roofAreaSqM ?? Math.round((lead.quote?.roofAreaSqFt ?? 550) / 10.7639);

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
    <div className="fixed inset-0 z-50 flex justify-end bg-[#17152D]/55 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-xl flex-col bg-white shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-start justify-between bg-gradient-to-r from-[#7657F6] to-[#5336C9] px-6 py-5 text-white">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-bold text-[#FFE0D2]">
                {lead.id}
              </span>
              <span className="text-xs text-[#EEE9FF]/85 capitalize">
                {lead.propertyType} • {lead.source.replace('_', ' ')}
              </span>
            </div>
            <h2 className="mt-1.5 font-display text-xl font-extrabold">{lead.name}</h2>
            <p className="mt-0.5 flex items-center gap-3 text-xs text-[#EEE9FF]/90">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[#FFE0D2]" />
                {lead.city}
              </span>
              <span className="inline-flex items-center gap-1">
                <Phone className="h-3.5 w-3.5 text-[#BFE8FF]" />
                {lead.phone}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-white/80 hover:bg-white/15 hover:text-white"
            aria-label="Close drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#77748A]">
                Pipeline Stage
              </label>
              <select
                value={lead.status}
                onChange={(e) => handleStageChange(e.target.value as CrmStage)}
                className="w-full rounded-2xl border border-[#7657F6]/15 bg-[#F7F4FF]/40 px-3 py-2 text-xs font-bold text-[#17152D] outline-none focus:border-[#7657F6]"
              >
                {CRM_STAGES.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#77748A]">
                Assigned Salesperson
              </label>
              <select
                value={lead.assignedTo ?? ''}
                onChange={(e) => handleAssigneeChange(e.target.value)}
                className="w-full rounded-2xl border border-[#7657F6]/15 bg-[#F7F4FF]/40 px-3 py-2 text-xs font-bold text-[#17152D] outline-none focus:border-[#7657F6]"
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
              className="btn-press inline-flex items-center gap-1.5 rounded-full bg-[#32BFA0] px-4 py-2 text-xs font-bold text-white hover:brightness-105"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Mark as Won
            </button>
            <button
              type="button"
              onClick={() => setLostModalOpen(true)}
              className="btn-press inline-flex items-center gap-1.5 rounded-full border border-[#FF7D91]/40 bg-[#FFE0D2]/50 px-4 py-2 text-xs font-bold text-[#FF7D91] hover:bg-[#FF7D91] hover:text-white"
            >
              <XCircle className="h-3.5 w-3.5" />
              Mark as Lost
            </button>
            <Link
              to={`/book/${lead.id}`}
              className="btn-press ml-auto inline-flex items-center gap-1.5 rounded-full border border-[#7657F6]/20 px-4 py-2 text-xs font-bold text-[#5336C9] hover:bg-[#F7F4FF]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Survey Page
            </Link>
          </div>

          {lostModalOpen && (
            <div className="rounded-2xl border border-[#FF7D91]/40 bg-[#FFE0D2]/40 p-4 space-y-3">
              <p className="text-xs font-bold text-[#17152D]">Select Lost Reason</p>
              <select
                value={selectedLostReason}
                onChange={(e) => setSelectedLostReason(e.target.value)}
                className="w-full rounded-xl border border-[#FF7D91]/30 bg-white px-3 py-2 text-xs font-semibold outline-none"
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
                  className="rounded-full bg-[#FF7D91] px-4 py-1.5 text-xs font-bold text-white"
                >
                  Confirm Lost
                </button>
                <button
                  type="button"
                  onClick={() => setLostModalOpen(false)}
                  className="rounded-full border border-[#7657F6]/15 bg-white px-4 py-1.5 text-xs font-semibold text-[#77748A]"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {lead.status === 'LOST' && lead.lostReason && (
            <div className="rounded-2xl border border-[#FF7D91]/30 bg-[#FFE0D2]/45 px-4 py-2.5 text-xs text-[#17152D]">
              <span className="font-bold text-[#FF7D91]">Lost Reason:</span> {lead.lostReason}
            </div>
          )}

          <div className="rounded-2xl border border-[#7657F6]/12 bg-[#F7F4FF] p-4 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#5336C9]">
              Customer &amp; Solar Quotation Specs
            </h3>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <p className="text-[#77748A]">Email</p>
                <p className="font-bold text-[#17152D] flex items-center gap-1 truncate">
                  <Mail className="h-3.5 w-3.5 text-[#7657F6] shrink-0" />
                  {lead.email}
                </p>
              </div>
              <div>
                <p className="text-[#77748A]">Monthly Bill</p>
                <p className="font-extrabold text-[#5336C9]">{formatInr(lead.monthlyBillInr)}</p>
              </div>
              <div>
                <p className="text-[#77748A]">Roof Area</p>
                <p className="font-bold text-[#17152D]">{estRoofSqM} m²</p>
              </div>
              <div>
                <p className="text-[#77748A]">Recommended Capacity</p>
                <p className="font-bold text-[#17152D]">
                  {estKw} kW ({estPanels} panels)
                </p>
              </div>
              <div>
                <p className="text-[#77748A]">Quotation Value</p>
                <p className="font-extrabold text-[#17152D]">{formatInr(estValue)}</p>
              </div>
              <div>
                <p className="text-[#77748A]">Est. Annual Savings</p>
                <p className="font-extrabold text-[#32BFA0]">{formatInr(estSavingsYr)}/yr</p>
              </div>
            </div>
            {lead.booking && (
              <div className="mt-2 rounded-xl bg-white border border-[#7657F6]/20 p-3 text-xs">
                <p className="font-bold text-[#5336C9] flex items-center gap-1.5">
                  <UserCheck className="h-3.5 w-3.5" />
                  Site Visit: {lead.booking.date} ({lead.booking.timeSlot})
                </p>
                <p className="mt-0.5 text-[#77748A]">
                  {lead.booking.roofType} • {lead.booking.visitMode}
                </p>
              </div>
            )}
          </div>

          {/* Follow-up & Reminder */}
          <form
            onSubmit={handleSaveFollowUp}
            className="rounded-2xl border border-[#7657F6]/15 bg-white p-4 space-y-3"
          >
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#5336C9] flex items-center gap-1.5">
              <Bell className="h-3.5 w-3.5 text-[#FF7D91]" />
              Follow-Up Date &amp; Reminder
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[#77748A]">
                  Next Follow-up Date
                </label>
                <div className="relative">
                  <Calendar className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#77748A]" />
                  <input
                    type="date"
                    value={followUpDate}
                    onChange={(e) => setFollowUpDate(e.target.value)}
                    className="w-full rounded-xl border border-[#7657F6]/15 pl-8 pr-3 py-2 text-xs font-semibold outline-none focus:border-[#7657F6]"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[#77748A]">
                  Reminder Note
                </label>
                <input
                  type="text"
                  value={reminderText}
                  onChange={(e) => setReminderText(e.target.value)}
                  placeholder="e.g. Call after 4 PM"
                  className="w-full rounded-xl border border-[#7657F6]/15 px-3 py-2 text-xs outline-none focus:border-[#7657F6]"
                />
              </div>
            </div>
            <button
              type="submit"
              className="btn-press rounded-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] px-4 py-2 text-xs font-bold text-white"
            >
              Save Follow-Up
            </button>
          </form>

          {/* Notes Timeline */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#77748A]">
              Notes Timeline
            </h3>
            <form onSubmit={handleAddNote} className="flex gap-2">
              <input
                type="text"
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Log call outcome, site feedback, or quote update..."
                className="flex-1 rounded-full border border-[#7657F6]/15 px-4 py-2 text-xs outline-none focus:border-[#7657F6]"
              />
              <button
                type="submit"
                className="btn-press inline-flex items-center gap-1.5 rounded-full bg-[#17152D] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#5336C9]"
              >
                <MessageSquarePlus className="h-3.5 w-3.5" />
                Add
              </button>
            </form>

            <div className="space-y-2.5 pt-1">
              {(lead.notesTimeline ?? []).length === 0 && !lead.notes ? (
                <p className="text-xs text-[#77748A] italic">No activity notes yet.</p>
              ) : (
                <>
                  {(lead.notesTimeline ?? []).map((n) => (
                    <div
                      key={n.id}
                      className="rounded-2xl border border-[#EEE9FF] bg-[#F7F4FF]/70 p-3 text-xs"
                    >
                      <div className="flex items-center justify-between text-[11px] text-[#77748A]">
                        <span className="font-bold text-[#5336C9]">{n.author}</span>
                        <span>{new Date(n.createdAt).toLocaleString('en-IN')}</span>
                      </div>
                      <p className="mt-1 text-[#17152D]">{n.text}</p>
                    </div>
                  ))}
                  {lead.notes && (
                    <div className="rounded-2xl border border-[#EEE9FF] bg-[#F7F4FF]/70 p-3 text-xs">
                      <span className="text-[11px] font-bold text-[#77748A]">
                        Initial Inquiry Note
                      </span>
                      <p className="mt-1 text-[#17152D]">{lead.notes}</p>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#EEE9FF] bg-[#F7F4FF] px-6 py-3">
          <span className="text-[11px] text-[#77748A]">
            Created {new Date(lead.createdAt).toLocaleDateString('en-IN')}
          </span>
          <button
            type="button"
            onClick={() => onDeleteLead(lead.id)}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#FF7D91] hover:underline"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete Lead
          </button>
        </div>
      </div>
    </div>
  );
}
