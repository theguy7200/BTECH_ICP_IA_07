import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Download,
  IndianRupee,
  Sun,
  TrendingUp,
  Users,
} from 'lucide-react';
import { CRM_STAGES } from '../components/LeadDetailDrawer';
import { useToast } from '../components/ToastContext';
import { formatInr, getLeads } from '../store/leadStore';
import type { SolarLead } from '../types/solar';

export function AdminDashboardPage() {
  const { showToast } = useToast();
  const [leads] = useState<SolarLead[]>(() => getLeads());
  const [dateRange, setDateRange] = useState<'all' | '30d' | '7d'>('all');

  // Hover tooltip states for interactive charts
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);

  const filteredLeads = useMemo(() => {
    const refNow = new Date('2026-12-03T23:59:59Z').getTime();
    if (dateRange === 'all') return leads;
    const days = dateRange === '7d' ? 7 : 30;
    return leads.filter((l) => refNow - new Date(l.createdAt).getTime() <= days * 86400000);
  }, [leads, dateRange]);

  const metrics = useMemo(() => {
    const refNow = new Date('2026-12-03T23:59:59Z').getTime();
    const todayStr = '2026-12-03';
    const total = filteredLeads.length;
    const thisWeek = leads.filter(
      (l) => refNow - new Date(l.createdAt).getTime() <= 7 * 86400000
    ).length;
    const wonCount = filteredLeads.filter((l) => l.status === 'WON').length;
    const conversionRate = total > 0 ? Math.round((wonCount / total) * 100) : 0;

    let totalPipeline = 0;
    let totalKw = 0;
    filteredLeads.forEach((l) => {
      const kw =
        l.quote?.actualSystemKw ??
        l.quote?.recommendedKw ??
        Math.max(2, Math.round(l.monthlyBillInr / 1000));
      const val = l.quote?.estimatedCostInr ?? kw * 55000;
      if (l.status !== 'LOST') {
        totalPipeline += val;
      }
      totalKw += kw;
    });

    const avgSystemKw = total > 0 ? (totalKw / total).toFixed(1) : '0.0';
    const newEnquiries = filteredLeads.filter((l) => l.status === 'NEW').length;
    const overdueFollowUps = filteredLeads.filter(
      (l) =>
        l.followUpDate &&
        l.followUpDate < todayStr &&
        l.status !== 'WON' &&
        l.status !== 'LOST'
    ).length;

    return {
      total,
      thisWeek,
      conversionRate,
      totalPipeline,
      avgSystemKw,
      newEnquiries,
      overdueFollowUps,
    };
  }, [filteredLeads, leads]);

  // Leads over time (last 7 days sample + live counts merged)
  const leadsOverTime = useMemo(() => {
    const days = ['Nov 27', 'Nov 28', 'Nov 29', 'Nov 30', 'Dec 01', 'Dec 02', 'Dec 03'];
    const base = [2, 3, 2, 4, 3, 4, 0];
    const dec03Count = filteredLeads.filter((l) => l.createdAt.startsWith('2026-12-03')).length;
    base[6] = Math.max(2, dec03Count);
    return days.map((label, idx) => ({ label, count: base[idx] }));
  }, [filteredLeads]);

  // Leads by city
  const cityBreakdown = useMemo(() => {
    const map = new Map<string, { count: number; value: number }>();
    filteredLeads.forEach((l) => {
      const kw = l.quote?.recommendedKw ?? 4;
      const val = l.quote?.estimatedCostInr ?? kw * 55000;
      const prev = map.get(l.city) ?? { count: 0, value: 0 };
      map.set(l.city, { count: prev.count + 1, value: prev.value + val });
    });
    return Array.from(map.entries())
      .map(([city, data]) => ({ city, ...data }))
      .sort((a, b) => b.count - a.count);
  }, [filteredLeads]);

  // Monthly conversion & pipeline trend (demo 6-month trend)
  const monthlyTrends = [
    { month: 'Jul', leads: 18, won: 5, pipelineLakhs: 28 },
    { month: 'Aug', leads: 22, won: 7, pipelineLakhs: 36 },
    { month: 'Sep', leads: 26, won: 9, pipelineLakhs: 44 },
    { month: 'Oct', leads: 31, won: 11, pipelineLakhs: 52 },
    { month: 'Nov', leads: 35, won: 13, pipelineLakhs: 68 },
    {
      month: 'Dec',
      leads: Math.max(12, filteredLeads.length + 8),
      won: Math.max(4, filteredLeads.filter((l) => l.status === 'WON').length + 2),
      pipelineLakhs: Math.round(metrics.totalPipeline / 100000),
    },
  ];

  // Capacity distribution
  const capacityBuckets = useMemo(() => {
    let small = 0;
    let medium = 0;
    let large = 0;
    filteredLeads.forEach((l) => {
      const kw = l.quote?.recommendedKw ?? 4;
      if (kw <= 5) small += 1;
      else if (kw <= 25) medium += 1;
      else large += 1;
    });
    return [
      { label: 'Residential (1–5 kW)', count: small, color: 'bg-[#0B3D2E]' },
      { label: 'Mid-Size (6–25 kW)', count: medium, color: 'bg-[#F59E0B]' },
      { label: 'C&I Plants (25+ kW)', count: large, color: 'bg-[#16A34A]' },
    ];
  }, [filteredLeads]);

  // Recent activities
  const recentActivities = useMemo(() => {
    const items: { id: string; title: string; subtitle: string; time: string }[] = [];
    filteredLeads.slice(0, 5).forEach((l) => {
      const latestNote = l.notesTimeline?.[0];
      items.push({
        id: l.id,
        title: `${l.name} (${l.city})`,
        subtitle: latestNote ? latestNote.text : l.notes ?? `Stage: ${l.status}`,
        time: new Date(latestNote?.createdAt ?? l.createdAt).toLocaleDateString('en-IN'),
      });
    });
    return items;
  }, [filteredLeads]);

  const handleExportCsv = () => {
    const headers = ['ID', 'Name', 'Phone', 'Email', 'City', 'Segment', 'Monthly Bill', 'Stage', 'Assignee'];
    const rows = filteredLeads.map((l) => [
      l.id,
      `"${l.name}"`,
      `"${l.phone}"`,
      l.email,
      l.city,
      l.propertyType,
      String(l.monthlyBillInr),
      l.status,
      `"${l.assignedTo ?? ''}"`,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `suryagrid-crm-leads-${dateRange}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast({
      type: 'success',
      title: 'Exported CRM leads CSV',
      description: `${filteredLeads.length} records downloaded.`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header + Date Filters + Export */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">
            Executive Overview &amp; Sales Analytics
          </h1>
          <p className="text-xs text-slate-500">
            Live localStorage CRM metrics combined with historical trend snapshots.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 text-xs font-bold">
            {([
              { id: 'all', label: 'All Time' },
              { id: '30d', label: '30 Days' },
              { id: '7d', label: '7 Days' },
            ] as const).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setDateRange(opt.id)}
                className={`rounded-lg px-3 py-1.5 transition-colors ${
                  dateRange === opt.id ? 'bg-[#0B3D2E] text-white' : 'text-slate-600'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>

          <Link
            to="/admin/leads"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B3D2E] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#14533F]"
          >
            Open Kanban CRM
            <ArrowRight className="h-3.5 w-3.5 text-[#F59E0B]" />
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Total Leads</span>
            <Users className="h-4 w-4 text-[#0B3D2E]" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-[#0F172A]">{metrics.total}</p>
          <p className="mt-1 text-xs text-[#16A34A] font-semibold">
            {metrics.thisWeek} added this week • {metrics.newEnquiries} new enquiries
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Pipeline Value</span>
            <IndianRupee className="h-4 w-4 text-[#F59E0B]" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-[#0B3D2E]">
            {formatInr(metrics.totalPipeline)}
          </p>
          <p className="mt-1 text-xs text-slate-500">Active &amp; Won solar installations</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Conversion Rate</span>
            <TrendingUp className="h-4 w-4 text-[#16A34A]" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-[#16A34A]">
            {metrics.conversionRate}%
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Avg. System Size: <strong className="text-[#0F172A]">{metrics.avgSystemKw} kW</strong>
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Overdue Follow-Ups</span>
            <AlertCircle className="h-4 w-4 text-red-500" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-red-600">
            {metrics.overdueFollowUps}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Require immediate sales callback
          </p>
        </div>
      </div>

      {/* Charts Row 1: Leads Over Time + Monthly Conversion & Revenue Trends */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Leads Over Time */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-[#0F172A]">Leads Over Time (7-Day Pulse)</h2>
              <p className="text-xs text-slate-500">Hover any bar to inspect daily capture count</p>
            </div>
            {hoveredDay !== null && (
              <span className="rounded-lg bg-[#E0F2FE] px-2.5 py-1 text-xs font-bold text-[#0B3D2E]">
                {leadsOverTime[hoveredDay].label}: {leadsOverTime[hoveredDay].count} leads
              </span>
            )}
          </div>

          <div className="mt-6 flex h-44 items-end gap-3">
            {leadsOverTime.map((d, idx) => {
              const maxVal = Math.max(...leadsOverTime.map((x) => x.count), 1);
              const pct = Math.max(12, (d.count / maxVal) * 100);
              return (
                <div
                  key={d.label}
                  onMouseEnter={() => setHoveredDay(idx)}
                  onMouseLeave={() => setHoveredDay(null)}
                  className="flex flex-1 flex-col items-center gap-2 h-full justify-end cursor-pointer"
                >
                  <span className="text-[11px] font-bold text-slate-600">{d.count}</span>
                  <div
                    className={`w-full rounded-t-xl transition-all duration-200 ${
                      hoveredDay === idx ? 'bg-[#F59E0B]' : 'bg-[#0B3D2E]'
                    }`}
                    style={{ height: `${pct}%` }}
                  />
                  <span className="text-[10px] font-semibold text-slate-400">{d.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Monthly Conversion & Revenue Trend */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-[#0F172A]">
                Monthly Conversion &amp; Pipeline Trend
              </h2>
              <p className="text-xs text-slate-500">Total leads vs Won deals &amp; ₹ Lakhs pipeline</p>
            </div>
            {hoveredMonth !== null && (
              <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-[#16A34A]">
                {monthlyTrends[hoveredMonth].month}: {monthlyTrends[hoveredMonth].won}/
                {monthlyTrends[hoveredMonth].leads} Won (₹{monthlyTrends[hoveredMonth].pipelineLakhs}L)
              </span>
            )}
          </div>

          <div className="mt-6 flex h-44 items-end gap-3">
            {monthlyTrends.map((m, idx) => {
              const maxLeads = Math.max(...monthlyTrends.map((x) => x.leads), 1);
              const leadPct = Math.max(15, (m.leads / maxLeads) * 100);
              const wonPct = Math.max(10, (m.won / maxLeads) * 100);
              return (
                <div
                  key={m.month}
                  onMouseEnter={() => setHoveredMonth(idx)}
                  onMouseLeave={() => setHoveredMonth(null)}
                  className="flex flex-1 flex-col items-center gap-2 h-full justify-end cursor-pointer"
                >
                  <div className="flex w-full items-end justify-center gap-1 h-full">
                    <div
                      className="w-1/2 rounded-t-lg bg-[#E0F2FE] border border-[#0B3D2E]/20 transition-all"
                      style={{ height: `${leadPct}%` }}
                    />
                    <div
                      className={`w-1/2 rounded-t-lg transition-all ${
                        hoveredMonth === idx ? 'bg-[#F59E0B]' : 'bg-[#16A34A]'
                      }`}
                      style={{ height: `${wonPct}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-semibold text-slate-400">{m.month}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-3 flex items-center gap-4 text-[11px] font-semibold text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#E0F2FE] border border-[#0B3D2E]/30" />
              Total Leads
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#16A34A]" />
              Deals Won
            </span>
          </div>
        </div>
      </div>

      {/* Charts Row 2: City Distribution + Pipeline Stages + Capacity Buckets + Recent Activities */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Leads by City */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#0F172A]">City-Wise Lead Distribution</h2>
            {hoveredCity && (
              <span className="text-[11px] font-bold text-[#0B3D2E]">{hoveredCity}</span>
            )}
          </div>
          <div className="mt-5 space-y-3.5">
            {cityBreakdown.map((item) => {
              const pct = Math.round((item.count / Math.max(1, filteredLeads.length)) * 100);
              return (
                <div
                  key={item.city}
                  onMouseEnter={() =>
                    setHoveredCity(`${item.city}: ${formatInr(item.value)}`)
                  }
                  onMouseLeave={() => setHoveredCity(null)}
                  className="space-y-1 cursor-pointer"
                >
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-[#0F172A]">{item.city}</span>
                    <span className="text-slate-500">
                      {item.count} leads ({pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-[#0B3D2E] transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Capacity Distribution */}
          <div className="mt-6 border-t border-slate-100 pt-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Solar Capacity Distribution
            </h3>
            <div className="mt-3 space-y-2">
              {capacityBuckets.map((b) => (
                <div key={b.label} className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-2 font-medium text-slate-700">
                    <span className={`h-2.5 w-2.5 rounded-full ${b.color}`} />
                    {b.label}
                  </span>
                  <span className="font-extrabold text-[#0F172A]">{b.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Leads by Pipeline Stage */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-base font-bold text-[#0F172A]">Pipeline Stage Funnel</h2>
          <p className="text-xs text-slate-500">Current distribution across CRM stages</p>
          <div className="mt-5 space-y-3">
            {CRM_STAGES.map((st) => {
              const count = filteredLeads.filter((l) => l.status === st.id).length;
              const pct = Math.round((count / Math.max(1, filteredLeads.length)) * 100);
              return (
                <div key={st.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${st.badge}`}>
                      {st.label}
                    </span>
                    <span className="font-bold text-[#0F172A]">
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-[#F59E0B]"
                      style={{ width: `${Math.max(4, pct)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#0F172A]">Recent Activity Feed</h2>
            <Sun className="h-4 w-4 text-[#F59E0B]" />
          </div>
          <div className="mt-4 space-y-3">
            {recentActivities.map((act) => (
              <div
                key={act.id}
                className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#0B3D2E]">{act.title}</span>
                  <span className="text-[10px] font-semibold text-slate-400">{act.time}</span>
                </div>
                <p className="mt-1 text-slate-600 line-clamp-2">{act.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
