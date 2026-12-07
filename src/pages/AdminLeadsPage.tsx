import React, { useMemo, useState } from 'react';
import {
  Calendar,
  Kanban,
  MapPin,
  Phone,
  Plus,
  RotateCcw,
  Search,
  Table2,
  User,
  X,
} from 'lucide-react';
import { CRM_STAGES, LeadDetailDrawer } from '../components/LeadDetailDrawer';
import { useToast } from '../components/ToastContext';
import { getAdminUsers } from '../store/adminStore';
import {
  createLead,
  deleteLead,
  formatInr,
  getLeads,
  resetDemoLeads,
  updateLeadStatus,
} from '../store/leadStore';
import type { CrmStage, PropertyCategory, SolarLead } from '../types/solar';

export function AdminLeadsPage() {
  const { showToast } = useToast();
  const users = getAdminUsers().filter((u) => u.active);

  const [leads, setLeads] = useState<SolarLead[]>(() => getLeads());
  const [view, setView] = useState<'kanban' | 'table'>('kanban');
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState<'ALL' | CrmStage>('ALL');
  const [cityFilter, setCityFilter] = useState<string>('ALL');
  const [assigneeFilter, setAssigneeFilter] = useState<string>('ALL');
  const [dateFilter, setDateFilter] = useState<'all' | '7d' | '30d'>('all');

  const [activeLeadId, setActiveLeadId] = useState<string | null>(null);
  const [draggedLeadId, setDraggedLeadId] = useState<string | null>(null);
  const [dragOverStage, setDragOverStage] = useState<CrmStage | null>(null);

  const [addOpen, setAddOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newCity, setNewCity] = useState('Mathura');
  const [newType, setNewType] = useState<PropertyCategory>('residential');
  const [newBill, setNewBill] = useState('3500');
  const [newAssignee, setNewAssignee] = useState(users[0]?.name ?? 'Rohan Kulkarni');

  const cities = useMemo(
    () => Array.from(new Set(leads.map((l) => l.city))).sort(),
    [leads]
  );

  const filteredLeads = useMemo(() => {
    const now = new Date('2026-12-03T23:59:59Z').getTime();
    return leads.filter((lead) => {
      if (stageFilter !== 'ALL' && lead.status !== stageFilter) return false;
      if (cityFilter !== 'ALL' && lead.city !== cityFilter) return false;
      if (assigneeFilter !== 'ALL' && (lead.assignedTo ?? '') !== assigneeFilter) return false;

      if (dateFilter !== 'all') {
        const created = new Date(lead.createdAt).getTime();
        const days = dateFilter === '7d' ? 7 : 30;
        if (now - created > days * 86400000) return false;
      }

      const q = search.trim().toLowerCase();
      if (q) {
        const hit =
          lead.name.toLowerCase().includes(q) ||
          lead.phone.toLowerCase().includes(q) ||
          lead.email.toLowerCase().includes(q) ||
          lead.city.toLowerCase().includes(q) ||
          lead.id.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [leads, stageFilter, cityFilter, assigneeFilter, dateFilter, search]);

  const activeLead = useMemo(
    () => leads.find((l) => l.id === activeLeadId) ?? null,
    [leads, activeLeadId]
  );

  const handleStageChange = (leadId: string, nextStage: CrmStage) => {
    const updated = updateLeadStatus(leadId, nextStage);
    setLeads(updated);
    const label = CRM_STAGES.find((s) => s.id === nextStage)?.label ?? nextStage;
    showToast({
      type: 'success',
      title: `Moved ${leadId} → ${label}`,
    });
  };

  const handleDropOnStage = (stage: CrmStage) => {
    setDragOverStage(null);
    if (!draggedLeadId) return;
    handleStageChange(draggedLeadId, stage);
    setDraggedLeadId(null);
  };

  const handleDeleteLead = (leadId: string) => {
    const updated = deleteLead(leadId);
    setLeads(updated);
    setActiveLeadId(null);
    showToast({ type: 'info', title: `Deleted ${leadId}` });
  };

  const handleResetDemo = () => {
    const restored = resetDemoLeads();
    setLeads(restored);
    setActiveLeadId(null);
    showToast({ type: 'info', title: 'Restored initial demo CRM leads' });
  };

  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (newName.trim().length < 2 || !newEmail.includes('@') || !newPhone.trim()) {
      showToast({
        type: 'error',
        title: 'Fill required fields',
        description: 'Name, phone, and valid email are required.',
      });
      return;
    }
    const created = createLead({
      name: newName.trim(),
      phone: newPhone.trim(),
      email: newEmail.trim(),
      city: newCity,
      propertyType: newType,
      monthlyBillInr: Math.max(500, Number(newBill) || 3500),
      source: 'contact',
      assignedTo: newAssignee,
    });
    setLeads(getLeads());
    setAddOpen(false);
    setNewName('');
    setNewPhone('');
    setNewEmail('');
    showToast({
      type: 'success',
      title: `Created lead ${created.id}`,
      description: `Assigned to ${newAssignee}.`,
    });
  };

  const getLeadMetrics = (lead: SolarLead) => {
    const kw =
      lead.quote?.actualSystemKw ??
      lead.quote?.recommendedKw ??
      Math.max(2, Math.round(lead.monthlyBillInr / 1000));
    const value = lead.quote?.estimatedCostInr ?? Math.round(kw * 55000);
    return { kw, value };
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#17152D]">
            Sales CRM &amp; Pipeline
          </h1>
          <p className="text-xs text-[#77748A]">
            Drag and drop leads across stages or switch to table view. Click any lead to open
            details.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded-full border border-[#7657F6]/15 bg-white p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => setView('kanban')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-all ${
                view === 'kanban'
                  ? 'bg-gradient-to-r from-[#7657F6] to-[#5336C9] text-white'
                  : 'text-[#77748A]'
              }`}
            >
              <Kanban className="h-3.5 w-3.5" />
              Kanban
            </button>
            <button
              type="button"
              onClick={() => setView('table')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-all ${
                view === 'table'
                  ? 'bg-gradient-to-r from-[#7657F6] to-[#5336C9] text-white'
                  : 'text-[#77748A]'
              }`}
            >
              <Table2 className="h-3.5 w-3.5" />
              Table
            </button>
          </div>

          <button
            type="button"
            onClick={() => setAddOpen(true)}
            className="btn-press inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF7D91] to-[#FFB454] px-4 py-2 text-xs font-extrabold text-[#17152D] shadow-sm hover:brightness-105"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Lead
          </button>

          <button
            type="button"
            onClick={handleResetDemo}
            className="btn-press inline-flex items-center gap-1.5 rounded-full border border-[#7657F6]/20 bg-white px-3.5 py-2 text-xs font-bold text-[#5336C9] hover:bg-[#F7F4FF]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="grid gap-3 rounded-[22px] border border-[#7657F6]/12 bg-white p-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="relative lg:col-span-2">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77748A]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, phone, city, ID..."
            className="w-full rounded-full border border-[#7657F6]/15 bg-[#F7F4FF]/40 pl-9 pr-3 py-2 text-xs font-medium outline-none focus:border-[#7657F6] focus:bg-white"
          />
        </div>

        <select
          value={stageFilter}
          onChange={(e) => setStageFilter(e.target.value as 'ALL' | CrmStage)}
          className="rounded-full border border-[#7657F6]/15 bg-[#F7F4FF]/40 px-3.5 py-2 text-xs font-semibold outline-none focus:border-[#7657F6]"
        >
          <option value="ALL">All Stages</option>
          {CRM_STAGES.map((st) => (
            <option key={st.id} value={st.id}>
              {st.label}
            </option>
          ))}
        </select>

        <select
          value={cityFilter}
          onChange={(e) => setCityFilter(e.target.value)}
          className="rounded-full border border-[#7657F6]/15 bg-[#F7F4FF]/40 px-3.5 py-2 text-xs font-semibold outline-none focus:border-[#7657F6]"
        >
          <option value="ALL">All Cities</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <div className="grid grid-cols-2 gap-2">
          <select
            value={assigneeFilter}
            onChange={(e) => setAssigneeFilter(e.target.value)}
            className="rounded-full border border-[#7657F6]/15 bg-[#F7F4FF]/40 px-2.5 py-2 text-xs font-semibold outline-none focus:border-[#7657F6]"
          >
            <option value="ALL">All Reps</option>
            {users.map((u) => (
              <option key={u.id} value={u.name}>
                {u.name.split(' ')[0]}
              </option>
            ))}
          </select>

          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value as 'all' | '7d' | '30d')}
            className="rounded-full border border-[#7657F6]/15 bg-[#F7F4FF]/40 px-2.5 py-2 text-xs font-semibold outline-none focus:border-[#7657F6]"
          >
            <option value="all">Any Date</option>
            <option value="7d">Last 7d</option>
            <option value="30d">Last 30d</option>
          </select>
        </div>
      </div>

      {/* KANBAN VIEW */}
      {view === 'kanban' ? (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {CRM_STAGES.map((stage) => {
            const stageLeads = filteredLeads.filter((l) => l.status === stage.id);
            const stageValue = stageLeads.reduce((acc, l) => acc + getLeadMetrics(l).value, 0);

            return (
              <div
                key={stage.id}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOverStage(stage.id);
                }}
                onDragLeave={() => setDragOverStage(null)}
                onDrop={() => handleDropOnStage(stage.id)}
                className={`flex w-74 shrink-0 flex-col rounded-[24px] border p-3 transition-colors ${
                  dragOverStage === stage.id
                    ? 'border-[#7657F6] bg-[#EEE9FF]/80'
                    : 'border-[#7657F6]/12 bg-[#F7F4FF]/70'
                }`}
              >
                <div className={`rounded-2xl border px-3.5 py-2.5 ${stage.headerBg}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-[#17152D]">{stage.label}</span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-[#5336C9]">
                      {stageLeads.length}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] font-semibold text-[#77748A]">
                    {formatInr(stageValue)}
                  </p>
                </div>

                <div className="mt-3 flex flex-1 flex-col gap-2.5 min-h-[200px]">
                  {stageLeads.length === 0 ? (
                    <div className="flex flex-1 items-center justify-center rounded-2xl border border-dashed border-[#7657F6]/25 p-4 text-center text-[11px] text-[#77748A]">
                      Drop lead here
                    </div>
                  ) : (
                    stageLeads.map((lead) => {
                      const { kw, value } = getLeadMetrics(lead);
                      return (
                        <div
                          key={lead.id}
                          draggable
                          onDragStart={() => setDraggedLeadId(lead.id)}
                          onDragEnd={() => {
                            setDraggedLeadId(null);
                            setDragOverStage(null);
                          }}
                          onClick={() => setActiveLeadId(lead.id)}
                          className="bubbly-card cursor-pointer bg-white p-3.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-xs font-extrabold text-[#17152D] leading-snug">
                              {lead.name}
                            </p>
                            <span className="shrink-0 rounded-full bg-[#EEE9FF] px-2 py-0.5 text-[10px] font-extrabold text-[#5336C9]">
                              {kw} kW
                            </span>
                          </div>

                          <div className="mt-2 space-y-1 text-[11px] text-[#77748A]">
                            <p className="flex items-center gap-1.5">
                              <MapPin className="h-3 w-3 text-[#FF7D91]" />
                              {lead.city} • <span className="capitalize">{lead.propertyType}</span>
                            </p>
                            <p className="flex items-center gap-1.5">
                              <Phone className="h-3 w-3 text-[#7657F6]" />
                              {lead.phone}
                            </p>
                          </div>

                          <div className="mt-3 flex items-center justify-between border-t border-[#EEE9FF] pt-2.5 text-[11px]">
                            <span className="font-extrabold text-[#32BFA0]">
                              {formatInr(value)}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[#77748A]">
                              <User className="h-3 w-3" />
                              {(lead.assignedTo ?? 'Unassigned').split(' ')[0]}
                            </span>
                          </div>

                          <div
                            className="mt-2.5"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <select
                              value={lead.status}
                              onChange={(e) =>
                                handleStageChange(lead.id, e.target.value as CrmStage)
                              }
                              className="w-full rounded-full border border-[#7657F6]/15 bg-[#F7F4FF] px-3 py-1 text-[11px] font-bold text-[#5336C9] outline-none"
                            >
                              {CRM_STAGES.map((st) => (
                                <option key={st.id} value={st.id}>
                                  Move: {st.label}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="overflow-hidden rounded-[24px] border border-[#7657F6]/12 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#EEE9FF] bg-[#F7F4FF] text-[11px] font-bold uppercase text-[#5336C9]">
                <tr>
                  <th className="px-4 py-3.5">Lead</th>
                  <th className="px-4 py-3.5">City &amp; Segment</th>
                  <th className="px-4 py-3.5">System &amp; Value</th>
                  <th className="px-4 py-3.5">Assigned To</th>
                  <th className="px-4 py-3.5">Follow-Up</th>
                  <th className="px-4 py-3.5">Stage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEE9FF]">
                {filteredLeads.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-[#77748A]">
                      No leads match your current filters.
                    </td>
                  </tr>
                ) : (
                  filteredLeads.map((lead) => {
                    const { kw, value } = getLeadMetrics(lead);
                    const stageMeta = CRM_STAGES.find((s) => s.id === lead.status);
                    return (
                      <tr
                        key={lead.id}
                        onClick={() => setActiveLeadId(lead.id)}
                        className="cursor-pointer transition-colors hover:bg-[#F7F4FF]/60"
                      >
                        <td className="px-4 py-3.5">
                          <p className="font-bold text-[#17152D]">{lead.name}</p>
                          <p className="text-[11px] text-[#77748A]">
                            {lead.id} • {lead.phone}
                          </p>
                        </td>
                        <td className="px-4 py-3.5">
                          <p className="font-semibold text-[#17152D]">{lead.city}</p>
                          <p className="capitalize text-[11px] text-[#77748A]">
                            {lead.propertyType}
                          </p>
                        </td>
                        <td className="px-4 py-3.5">
                          <p className="font-extrabold text-[#5336C9]">{kw} kW</p>
                          <p className="text-[11px] font-bold text-[#32BFA0]">
                            {formatInr(value)}
                          </p>
                        </td>
                        <td className="px-4 py-3.5 font-semibold text-[#17152D]">
                          {lead.assignedTo ?? 'Unassigned'}
                        </td>
                        <td className="px-4 py-3.5 text-[11px] text-[#77748A]">
                          {lead.followUpDate ? (
                            <span className="inline-flex items-center gap-1 font-semibold text-[#17152D]">
                              <Calendar className="h-3 w-3 text-[#FF7D91]" />
                              {lead.followUpDate}
                            </span>
                          ) : (
                            '—'
                          )}
                        </td>
                        <td
                          className="px-4 py-3.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <select
                            value={lead.status}
                            onChange={(e) =>
                              handleStageChange(lead.id, e.target.value as CrmStage)
                            }
                            className={`rounded-full px-3 py-1 text-[11px] font-bold outline-none ${
                              stageMeta?.badge ?? ''
                            }`}
                          >
                            {CRM_STAGES.map((st) => (
                              <option key={st.id} value={st.id}>
                                {st.label}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <LeadDetailDrawer
        lead={activeLead}
        onClose={() => setActiveLeadId(null)}
        onLeadUpdated={(updated) => setLeads(updated)}
        onDeleteLead={handleDeleteLead}
      />

      {addOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#17152D]/55 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-[28px] border border-[#7657F6]/20 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-extrabold text-[#17152D]">
                Create New Solar Lead
              </h2>
              <button
                type="button"
                onClick={() => setAddOpen(false)}
                className="rounded-full p-1 text-[#77748A] hover:bg-[#F7F4FF]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreateLead} className="mt-4 space-y-3 text-xs">
              <input
                type="text"
                placeholder="Customer Full Name *"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full rounded-2xl border border-[#7657F6]/15 px-3.5 py-2.5 outline-none focus:border-[#7657F6]"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="tel"
                  placeholder="Mobile *"
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  className="w-full rounded-2xl border border-[#7657F6]/15 px-3.5 py-2.5 outline-none focus:border-[#7657F6]"
                />
                <input
                  type="email"
                  placeholder="Email *"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="w-full rounded-2xl border border-[#7657F6]/15 px-3.5 py-2.5 outline-none focus:border-[#7657F6]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={newCity}
                  onChange={(e) => setNewCity(e.target.value)}
                  className="rounded-2xl border border-[#7657F6]/15 bg-white px-3 py-2.5 outline-none"
                >
                  <option value="Mathura">Mathura</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Agra">Agra</option>
                  <option value="Lucknow">Lucknow</option>
                  <option value="Bengaluru">Bengaluru</option>
                </select>
                <select
                  value={newType}
                  onChange={(e) => setNewType(e.target.value as PropertyCategory)}
                  className="rounded-2xl border border-[#7657F6]/15 bg-white px-3 py-2.5 outline-none"
                >
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                  <option value="industrial">Industrial</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  placeholder="Monthly Bill (₹)"
                  value={newBill}
                  onChange={(e) => setNewBill(e.target.value)}
                  className="rounded-2xl border border-[#7657F6]/15 px-3.5 py-2.5 outline-none"
                />
                <select
                  value={newAssignee}
                  onChange={(e) => setNewAssignee(e.target.value)}
                  className="rounded-2xl border border-[#7657F6]/15 bg-white px-3 py-2.5 outline-none"
                >
                  {users.map((u) => (
                    <option key={u.id} value={u.name}>
                      {u.name}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                className="btn-press w-full rounded-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] py-3 font-bold text-white hover:brightness-110"
              >
                Add Lead to Pipeline
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
