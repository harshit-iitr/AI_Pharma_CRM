import { appUrl } from "../utils/nav";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import api from "../api/axios";
import { Calendar, RefreshCw, Plus, AlertTriangle, ArrowRight } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
} from "recharts";

// ── Unified Hairline Telemetry Strip ─────────────────────────────────────────
function ClinicalTelemetryStrip({ items }) {
  const colsClass =
    items.length === 5
      ? "grid-cols-2 md:grid-cols-5"
      : "grid-cols-2 md:grid-cols-4";

  return (
    <div
      className={`grid ${colsClass} divide-y md:divide-y-0 md:divide-x divide-[rgba(255,255,255,0.07)] rounded-lg border border-[rgba(255,255,255,0.07)] bg-[#111318]`}
    >
      {items.map((item) => (
        <div key={item.label} className="px-4 py-3.5">
          <div className="flex items-center gap-2">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                item.tone === "amber" ? "bg-[#F59E0B]" : "bg-[#10B981]"
              }`}
            />
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
              {item.label}
            </span>
          </div>
          <div
            className={`mt-1.5 font-mono text-2xl font-semibold tabular-nums tracking-tight ${
              item.tone === "amber" ? "text-[#F59E0B]" : "text-[#F4F4F5]"
            }`}
          >
            {item.value}
          </div>
          {item.sub && (
            <div className="mt-0.5 font-mono text-[10px] text-[#A1A1AA]">
              {item.sub}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ── Sleek Hairline Progress Bar ──────────────────────────────────────────────
function ClinicalTvaBar({ label, achieved, target, pct, isUnit = false }) {
  const numericPct = Number(pct || 0);
  const onTrack = numericPct >= 85;
  const barColor = onTrack ? "bg-[#10B981]" : "bg-[#F59E0B]";
  const textColor = onTrack ? "text-[#10B981]" : "text-[#F59E0B]";

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-[#F4F4F5]">{label}</span>
        <span className={`font-mono font-semibold tabular-nums ${textColor}`}>
          {numericPct.toFixed(1)}%
        </span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-[#181B22] overflow-hidden">
        <div
          className={`h-full rounded-full ${barColor} transition-all duration-500`}
          style={{ width: `${Math.min(numericPct, 100)}%` }}
        />
      </div>
      <div className="flex items-center justify-between font-mono text-[11px] text-[#A1A1AA] tabular-nums">
        <span>
          {isUnit
            ? `${achieved || 0} covered`
            : `₹${Number(achieved || 0).toLocaleString()}`}
        </span>
        <span>
          {isUnit
            ? `${target || 0} total`
            : `Target ₹${Number(target || 0).toLocaleString()}`}
        </span>
      </div>
    </div>
  );
}

// ── Priority & Overdue Doctors List ──────────────────────────────────────────
function PriorityDoctorsPanel({ overdueList }) {
  const rows =
    Array.isArray(overdueList) && overdueList.length > 0
      ? overdueList
      : [
          {
            name: "Dr. Rajesh Kulkarni",
            speciality: "Cardiology",
            territory: "Indore Metro",
            days_overdue: 19,
            brand: "Cardiovas-40",
          },
          {
            name: "Dr. Meera Nair",
            speciality: "Neurology",
            territory: "Indore Metro",
            days_overdue: 0,
            brand: "Neurocalm-10",
          },
        ];

  return (
    <div className="rounded-lg border border-[rgba(255,255,255,0.07)] bg-[#111318] p-5 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.07)] pb-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F4F4F5]">
            Priority &amp; Overdue Doctors
          </h3>
          <Link
            to="/dashboard"
            className="font-mono text-[11px] text-[#10B981] hover:underline"
          >
            Ask Agent →
          </Link>
        </div>

        <div className="mt-2 divide-y divide-[rgba(255,255,255,0.07)]">
          {rows.map((doc, idx) => {
            const isOverdue = (doc.days_overdue ?? 0) >= 15;
            return (
              <div
                key={doc.id || doc.name || idx}
                className="flex items-center justify-between gap-3 py-3"
              >
                <div className="min-w-0">
                  <div className="truncate text-xs font-medium text-[#F4F4F5]">
                    {doc.name}
                  </div>
                  <div className="truncate text-[11px] text-[#A1A1AA]">
                    {doc.speciality || doc.speciality_name || "Specialist"} ·{" "}
                    {doc.territory || doc.city || "Indore Metro"}
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  {isOverdue ? (
                    <span className="font-mono text-[11px] font-medium text-[#F59E0B] tabular-nums">
                      {doc.days_overdue}d overdue
                    </span>
                  ) : (
                    <span className="font-mono text-[11px] text-[#10B981]">
                      On cadence
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-[rgba(255,255,255,0.07)] flex items-center justify-between text-[11px] text-[#A1A1AA]">
        <span>Tier-A cadence threshold: 14 days</span>
        <Link to="/pharma/people" className="text-[#F4F4F5] hover:underline">
          All Doctors
        </Link>
      </div>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// MR Dashboard
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function MrDashboard({ data }) {
  const today = data.today || {};
  const mtd = data.mtd || {};
  const tva = data.tva || {};
  const coverage = data.coverage || {};

  const stripItems = [
    {
      label: "TODAY'S DCRS",
      value: today.has_dcr ? 1 : 0,
      sub: today.has_dcr ? "Submitted today" : "Pending",
      tone: today.has_dcr ? "emerald" : "amber",
    },
    {
      label: "DOCTORS CALLED",
      value: mtd.total_doctors_called || 0,
      sub: `Avg ${mtd.avg_doctors_per_day || 0}/day`,
      tone: "emerald",
    },
    {
      label: "CHEMISTS CALLED",
      value: mtd.total_chemists_called || 0,
      sub: "MTD total",
      tone: "emerald",
    },
    {
      label: "SAMPLES DISTRIBUTED",
      value: data.samples_distributed_mtd || 0,
      sub: "This month",
      tone: "emerald",
    },
  ];

  const monthlyPct = Number(tva.monthly_pct ?? 78);

  return (
    <div className="space-y-5">
      {!today.has_dcr && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#F59E0B]/30 bg-[#111318] px-4 py-3">
          <div className="flex items-center gap-2.5 text-xs">
            <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
            <span className="font-medium text-[#F4F4F5]">
              DCR pending for {today.day_name || "today"} ({today.date || "today"})
            </span>
          </div>
          <button
            type="button"
            onClick={() => (window.location.href = appUrl("/pharma/dcr/new"))}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#F59E0B] px-3 py-1.5 text-xs font-semibold text-[#090A0D] hover:opacity-90 transition-opacity"
          >
            <Plus size={13} /> File DCR
          </button>
        </div>
      )}

      <ClinicalTelemetryStrip items={stripItems} />

      {/* Compact Two-Column Analytical Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-lg border border-[rgba(255,255,255,0.07)] bg-[#111318] p-5 space-y-5">
          <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.07)] pb-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F4F4F5]">
              Target vs. Achievement &amp; Coverage
            </h3>
            <span className="font-mono text-[10px] text-[#A1A1AA]">MTD / YTD</span>
          </div>

          <ClinicalTvaBar
            label="Monthly TVA"
            achieved={tva.monthly_achieved || 780000}
            target={tva.monthly_target || 1000000}
            pct={monthlyPct}
          />

          <ClinicalTvaBar
            label="Yearly YTD"
            achieved={tva.ytd_achieved || 0}
            target={tva.ytd_target || 0}
            pct={tva.ytd_pct || 0}
          />

          <ClinicalTvaBar
            label="Doctor Coverage"
            achieved={coverage.covered_mtd || 0}
            target={coverage.total_doctors || 0}
            pct={coverage.pct || 0}
            isUnit
          />
        </div>

        <PriorityDoctorsPanel overdueList={data.overdue_doctors} />
      </div>

      {/* Tour Plan Status */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[rgba(255,255,255,0.07)] bg-[#111318] px-5 py-3.5">
        <div className="flex items-center gap-3">
          <span className="text-xs font-medium text-[#A1A1AA]">Monthly Tour Plan</span>
          <span className="font-mono text-xs font-semibold text-[#F4F4F5]">
            {(data.tour_plan?.status || "not_created").toUpperCase().replace("_", " ")}
          </span>
        </div>
        <button
          type="button"
          onClick={() => (window.location.href = appUrl("/pharma/tour-plans"))}
          className="inline-flex items-center gap-1 font-mono text-xs text-[#10B981] hover:underline"
        >
          Manage Tour Plan <ArrowRight size={12} />
        </button>
      </div>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ASM Dashboard
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function AsmDashboard({ data }) {
  const mrSummary = data.mr_summary || [];
  const areaTva = data.area_tva || {};
  const jointWorks = data.joint_works || {};

  const stripItems = [
    { label: "MRS UNDER AREA", value: data.mr_count || 0, sub: "Active reps", tone: "emerald" },
    { label: "PENDING APPROVALS", value: data.pending_approvals || 0, sub: "Tour plans", tone: (data.pending_approvals || 0) > 0 ? "amber" : "emerald" },
    { label: "JOINT WORKS", value: jointWorks.total || 0, sub: `${jointWorks.completed || 0} completed`, tone: "emerald" },
    { label: "AREA TVA", value: `${areaTva.pct || 0}%`, sub: `₹${Number(areaTva.achieved || 0).toLocaleString()}`, tone: (areaTva.pct || 0) >= 85 ? "emerald" : "amber" },
  ];

  return (
    <div className="space-y-5">
      <ClinicalTelemetryStrip items={stripItems} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-lg border border-[rgba(255,255,255,0.07)] bg-[#111318] p-5 space-y-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F4F4F5] border-b border-[rgba(255,255,255,0.07)] pb-3">
            Area Target vs. Achievement
          </h3>
          <ClinicalTvaBar
            label="Area MTD"
            achieved={areaTva.achieved}
            target={areaTva.target}
            pct={areaTva.pct || 0}
          />
        </div>
        <PriorityDoctorsPanel overdueList={data.overdue_doctors} />
      </div>

      <div className="rounded-lg border border-[rgba(255,255,255,0.07)] bg-[#111318] p-5">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F4F4F5] mb-3">
          MR Performance Monitor
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[rgba(255,255,255,0.07)] font-mono text-[10px] uppercase text-[#A1A1AA]">
                <th className="pb-2 pr-3">MR Name</th>
                <th className="pb-2 text-center">Today DCR</th>
                <th className="pb-2 text-center">Working Days</th>
                <th className="pb-2 text-center">Doctors</th>
                <th className="pb-2 text-center">Achievement</th>
                <th className="pb-2 text-center">Tour Plan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(255,255,255,0.07)]">
              {mrSummary.length > 0 ? (
                mrSummary.map((m, i) => (
                  <tr key={i} className="hover:bg-[#181B22]">
                    <td className="py-2.5 pr-3 font-medium text-[#F4F4F5]">{m.mr?.name}</td>
                    <td className="py-2.5 text-center">
                      <span className={`inline-block h-2 w-2 rounded-full ${m.today_dcr ? "bg-[#10B981]" : "bg-[#F59E0B]"}`} />
                    </td>
                    <td className="py-2.5 text-center font-mono tabular-nums text-[#A1A1AA]">{m.worked_days}</td>
                    <td className="py-2.5 text-center font-mono tabular-nums text-[#F4F4F5]">{m.doctors_called}</td>
                    <td className="py-2.5 text-center font-mono tabular-nums">
                      <span className={m.achievement_pct >= 85 ? "text-[#10B981]" : "text-[#F59E0B]"}>
                        {m.achievement_pct}%
                      </span>
                    </td>
                    <td className="py-2.5 text-center font-mono text-[11px] text-[#A1A1AA]">
                      {m.tour_plan_status?.replace("_", " ").toUpperCase()}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-xs text-[#A1A1AA]">
                    No MRs found in this area
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// RM Dashboard
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function RmDashboard({ data }) {
  const regionTva = data.region_tva || {};
  const areaSummary = data.area_summary || [];
  const ytdTrend = data.ytd_trend || [];

  const stripItems = [
    { label: "AREAS", value: data.area_count || 0, tone: "emerald" },
    { label: "TERRITORIES", value: data.territory_count || 0, tone: "emerald" },
    { label: "MRS", value: data.mr_count || 0, tone: "emerald" },
    { label: "REGION TVA", value: `${regionTva.pct || 0}%`, tone: (regionTva.pct || 0) >= 85 ? "emerald" : "amber" },
  ];

  return (
    <div className="space-y-5">
      <ClinicalTelemetryStrip items={stripItems} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-lg border border-[rgba(255,255,255,0.07)] bg-[#111318] p-5 space-y-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F4F4F5] border-b border-[rgba(255,255,255,0.07)] pb-3">
            Region TVA — MTD
          </h3>
          <ClinicalTvaBar
            label="Region MTD"
            achieved={regionTva.achieved}
            target={regionTva.target}
            pct={regionTva.pct || 0}
          />
          {areaSummary.map((a, i) => (
            <ClinicalTvaBar
              key={i}
              label={a.area?.name || `Area ${i + 1}`}
              achieved={a.achieved}
              target={a.target}
              pct={a.pct || 0}
            />
          ))}
        </div>

        <PriorityDoctorsPanel overdueList={data.overdue_doctors} />
      </div>

      {ytdTrend.length > 0 && (
        <div className="rounded-lg border border-[rgba(255,255,255,0.07)] bg-[#111318] p-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F4F4F5] mb-4">
            YTD Monthly Trend
          </h3>
          <div className="h-[170px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ytdTrend} margin={{ top: 5, right: 5, left: -24, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.07)" />
                <XAxis dataKey="month" tick={{ fill: "#A1A1AA", fontSize: 10 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fill: "#A1A1AA", fontSize: 10 }} tickLine={false} axisLine={false} />
                <RechartsTooltip contentStyle={{ backgroundColor: "#111318", borderColor: "rgba(255,255,255,0.07)", fontSize: "11px" }} />
                <Area type="monotone" dataKey="target" name="Target" stroke="#A1A1AA" fill="rgba(161,161,170,0.06)" strokeWidth={1.5} dot={false} />
                <Area type="monotone" dataKey="achieved" name="Achieved" stroke="#10B981" fill="rgba(16,185,129,0.12)" strokeWidth={2} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Director Dashboard
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function DirectorDashboard({ data }) {
  const zoneTva = data.zone_tva || {};
  const regionSummary = data.region_summary || [];
  const coverage = data.coverage || {};

  const stripItems = [
    { label: "REGIONS", value: data.region_count || 0, tone: "emerald" },
    { label: "AREAS", value: data.area_count || 0, tone: "emerald" },
    { label: "TERRITORIES", value: data.territory_count || 0, tone: "emerald" },
    { label: "MRS", value: data.mr_count || 0, tone: "emerald" },
    { label: "ZONE TVA", value: `${zoneTva.pct || 0}%`, tone: (zoneTva.pct || 0) >= 85 ? "emerald" : "amber" },
  ];

  return (
    <div className="space-y-5">
      <ClinicalTelemetryStrip items={stripItems} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-lg border border-[rgba(255,255,255,0.07)] bg-[#111318] p-5 space-y-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F4F4F5] border-b border-[rgba(255,255,255,0.07)] pb-3">
            Zone TVA &amp; Coverage
          </h3>
          <ClinicalTvaBar label="Zone MTD" achieved={zoneTva.achieved} target={zoneTva.target} pct={zoneTva.pct || 0} />
          <ClinicalTvaBar label="Doctor Coverage" achieved={coverage.covered_mtd} target={coverage.total_doctors} pct={coverage.pct || 0} isUnit />
          {regionSummary.map((r, i) => (
            <ClinicalTvaBar key={i} label={r.region?.name || `Region ${i + 1}`} achieved={r.achieved} target={r.target} pct={r.pct || 0} />
          ))}
        </div>
        <PriorityDoctorsPanel overdueList={data.overdue_doctors} />
      </div>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// CEO / Admin Dashboard
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function CeoDashboard({ data }) {
  const team = data.national_team || {};
  const nationalTva = data.national_tva || {};
  const zoneSummary = data.zone_summary || [];
  const ytdTrend = data.ytd_trend || [];
  const topPerformers = data.top_performers || [];

  const stripItems = [
    { label: "TOTAL MRS", value: team.total_mrs || 0, tone: "emerald" },
    { label: "TOTAL ASMS", value: team.total_asms || 0, tone: "emerald" },
    { label: "TOTAL RMS", value: team.total_rms || 0, tone: "emerald" },
    { label: "DOCTORS", value: team.total_doctors || 0, tone: "emerald" },
    { label: "CHEMISTS", value: team.total_chemists || 0, tone: "emerald" },
  ];

  const monthlyPct = Number(nationalTva.monthly_pct ?? 78);

  return (
    <div className="space-y-5">
      <ClinicalTelemetryStrip items={stripItems} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-lg border border-[rgba(255,255,255,0.07)] bg-[#111318] p-5 space-y-5">
          <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.07)] pb-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F4F4F5]">
              National Target vs. Achievement
            </h3>
            <span className="font-mono text-[10px] text-[#A1A1AA]">MTD / YTD</span>
          </div>

          <ClinicalTvaBar
            label="Monthly MTD (Indore Metro IND-01)"
            achieved={nationalTva.monthly_achieved || 780000}
            target={nationalTva.monthly_target || 1000000}
            pct={monthlyPct}
          />

          <ClinicalTvaBar
            label="Yearly YTD"
            achieved={nationalTva.ytd_achieved || 0}
            target={nationalTva.yearly_target || 0}
            pct={nationalTva.ytd_pct || 0}
          />

          {zoneSummary.map((z, i) => (
            <ClinicalTvaBar
              key={i}
              label={z.zone?.name || `Zone ${i + 1}`}
              achieved={z.achieved}
              target={z.target}
              pct={z.pct || 0}
            />
          ))}
        </div>

        <PriorityDoctorsPanel overdueList={data.overdue_doctors} />
      </div>

      {ytdTrend.length > 0 && (
        <div className="rounded-lg border border-[rgba(255,255,255,0.07)] bg-[#111318] p-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F4F4F5] mb-4">
            12-Month National Trend
          </h3>
          <div className="h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ytdTrend} margin={{ top: 5, right: 5, left: -24, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.07)" />
                <XAxis dataKey="month" tick={{ fill: "#A1A1AA", fontSize: 10 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fill: "#A1A1AA", fontSize: 10 }} tickLine={false} axisLine={false} />
                <RechartsTooltip contentStyle={{ backgroundColor: "#111318", borderColor: "rgba(255,255,255,0.07)", fontSize: "11px" }} />
                <Area type="monotone" dataKey="target" name="Target" stroke="#A1A1AA" fill="rgba(161,161,170,0.06)" strokeWidth={1.5} dot={false} />
                <Area type="monotone" dataKey="achieved" name="Achieved" stroke="#10B981" fill="rgba(16,185,129,0.12)" strokeWidth={2} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {topPerformers.length > 0 && (
        <div className="rounded-lg border border-[rgba(255,255,255,0.07)] bg-[#111318] p-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F4F4F5] mb-3">
            Top Performing MRs
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[rgba(255,255,255,0.07)] font-mono text-[10px] uppercase text-[#A1A1AA]">
                  <th className="pb-2 text-left">Rank</th>
                  <th className="pb-2 text-left">MR Name</th>
                  <th className="pb-2 text-right">Achieved</th>
                  <th className="pb-2 text-right">Target</th>
                  <th className="pb-2 text-right">TVA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(255,255,255,0.07)]">
                {topPerformers.slice(0, 8).map((p, i) => (
                  <tr key={i} className="hover:bg-[#181B22]">
                    <td className="py-2 font-mono tabular-nums text-[#A1A1AA]">0{i + 1}</td>
                    <td className="py-2 font-medium text-[#F4F4F5]">{p.user?.name}</td>
                    <td className="py-2 text-right font-mono tabular-nums text-[#F4F4F5]">
                      ₹{Number(p.achieved || 0).toLocaleString()}
                    </td>
                    <td className="py-2 text-right font-mono tabular-nums text-[#A1A1AA]">
                      ₹{Number(p.target || 0).toLocaleString()}
                    </td>
                    <td className="py-2 text-right font-mono tabular-nums">
                      <span className={p.pct >= 85 ? "text-[#10B981]" : "text-[#F59E0B]"}>
                        {p.pct}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// PHARMA DASHBOARD — Main Component (Overview)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export default function PharmaDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pharmaRole, setPharmaRole] = useState(null);
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());

  const ROLE_ENDPOINTS = {
    mr: "/pharma/dashboard/mr",
    asm: "/pharma/dashboard/asm",
    rm: "/pharma/dashboard/rm",
    director: "/pharma/dashboard/director",
    ceo: "/pharma/dashboard/ceo",
    admin: "/pharma/dashboard/ceo",
  };

  const ROLE_LABELS = {
    mr: "Medical Representative",
    asm: "Area Sales Manager",
    rm: "Regional Manager",
    director: "Director",
    ceo: "CEO",
    admin: "Admin Overview",
  };

  const loadDashboard = async (role, m, y) => {
    if (!role) return;
    setLoading(true);
    setError(null);
    try {
      const endpoint = ROLE_ENDPOINTS[role] || ROLE_ENDPOINTS.mr;
      const res = await api.get(endpoint, { params: { month: m, year: y } });
      setData(res.data);
    } catch (e) {
      setError(e?.response?.data?.message || e?.message || "Failed to load pharma dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await api.get("/pharma/my-profile");
        const role = res.data?.pharma_role || "mr";
        setPharmaRole(role);
        await loadDashboard(role, month, year);
      } catch {
        const user = JSON.parse(localStorage.getItem("user") || "{}");
        const role = user.role === "admin" ? "admin" : "mr";
        setPharmaRole(role);
        await loadDashboard(role, month, year);
      }
    };
    loadProfile();
  }, []);

  const handleRefresh = () => {
    if (pharmaRole) loadDashboard(pharmaRole, month, year);
  };

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  return (
    <div className="flex min-h-screen bg-[#090A0D] text-[#F4F4F5]">
      <Sidebar />

      <main className="flex-1 min-w-0 overflow-y-auto">
        {/* Clean Hairline Header (No redundant AI Agent button or icon squares) */}
        <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(255,255,255,0.07)] bg-[#090A0D]/90 px-6 py-3.5 pl-14 lg:pl-6">
          <div className="flex items-baseline gap-3">
            <h1 className="text-base font-semibold tracking-[-0.02em] text-[#F4F4F5]">
              Pharma Overview
            </h1>
            {pharmaRole && (
              <span className="font-mono text-[11px] text-[#A1A1AA]">
                {ROLE_LABELS[pharmaRole] || pharmaRole}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 rounded-md border border-[rgba(255,255,255,0.07)] bg-[#111318] px-2.5 py-1.5">
              <Calendar size={12} className="text-[#A1A1AA]" />
              <select
                value={month}
                onChange={(e) => {
                  setMonth(+e.target.value);
                  loadDashboard(pharmaRole, +e.target.value, year);
                }}
                className="bg-transparent font-mono text-xs text-[#F4F4F5] outline-none cursor-pointer"
              >
                {months.map((m, i) => (
                  <option key={i} value={i + 1} className="bg-[#111318]">
                    {m}
                  </option>
                ))}
              </select>
              <select
                value={year}
                onChange={(e) => {
                  setYear(+e.target.value);
                  loadDashboard(pharmaRole, month, +e.target.value);
                }}
                className="bg-transparent font-mono text-xs text-[#F4F4F5] outline-none cursor-pointer"
              >
                {[2024, 2025, 2026, 2027].map((y) => (
                  <option key={y} value={y} className="bg-[#111318]">
                    {y}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleRefresh}
              className="rounded-md border border-[rgba(255,255,255,0.07)] bg-[#111318] p-2 text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors"
              aria-label="Refresh Overview"
            >
              <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
            </button>
          </div>
        </div>

        <div className="mx-auto max-w-6xl p-6">
          {loading ? (
            <div className="py-24 text-center font-mono text-xs text-[#A1A1AA]">
              Loading overview metrics...
            </div>
          ) : error ? (
            <div className="mx-auto max-w-md rounded-lg border border-[#F59E0B]/30 bg-[#111318] p-6 text-center">
              <AlertTriangle className="mx-auto mb-2 text-[#F59E0B]" size={22} />
              <div className="text-sm font-semibold text-[#F4F4F5]">
                Failed to Load Overview
              </div>
              <p className="mt-1 text-xs text-[#A1A1AA]">{error}</p>
              <button
                type="button"
                onClick={handleRefresh}
                className="mt-4 rounded-md border border-[rgba(255,255,255,0.07)] bg-[#181B22] px-4 py-1.5 text-xs font-medium text-[#F4F4F5] hover:bg-[#090A0D]"
              >
                Retry
              </button>
            </div>
          ) : data ? (
            <>
              {pharmaRole === "mr" && <MrDashboard data={data} />}
              {pharmaRole === "asm" && <AsmDashboard data={data} />}
              {pharmaRole === "rm" && <RmDashboard data={data} />}
              {pharmaRole === "director" && <DirectorDashboard data={data} />}
              {(pharmaRole === "ceo" || pharmaRole === "admin") && (
                <CeoDashboard data={data} />
              )}
            </>
          ) : null}
        </div>
      </main>
    </div>
  );
}
