import { useEffect, useState } from "react";
import api from "../api/axios";

function TelemetryStrip({ onMetricClick }) {
  const [metrics, setMetrics] = useState({
    todaysDcrs: 1,
    overdueDoctors: 1,
    monthlyTvaPct: 78.0,
    territory: "IND-01",
  });

  useEffect(() => {
    let mounted = true;
    api
      .get("/pharma/dashboard")
      .then((res) => {
        if (!mounted || !res.data) return;
        const d = res.data;
        const tva =
          typeof d.tva_percentage === "number"
            ? d.tva_percentage
            : typeof d.monthly_tva_pct === "number"
            ? d.monthly_tva_pct
            : 78.0;
        setMetrics({
          todaysDcrs: d.today_dcr_count ?? d.todays_dcrs ?? 1,
          overdueDoctors: d.overdue_doctors_count ?? 1,
          monthlyTvaPct: Number(tva),
          territory: d.territory_code || "IND-01",
        });
      })
      .catch(() => {
        // Retain seeded baseline if dashboard endpoint returns non-200
      });
    return () => {
      mounted = false;
    };
  }, []);

  const tvaBehind = metrics.monthlyTvaPct < 85;

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(255,255,255,0.05)] bg-[#090A0D] px-6 py-2.5 text-xs">
      <div className="flex flex-wrap items-center gap-6">
        <button
          type="button"
          onClick={() => onMetricClick?.("Show today's DCR entries")}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]/80" />
          <span className="text-[#A1A1AA]">Today&apos;s DCRs</span>
          <span className="font-mono font-medium text-[#F4F4F5] tabular-nums">
            {metrics.todaysDcrs}
          </span>
        </button>

        <span className="h-3 w-px bg-[rgba(255,255,255,0.06)]" />

        <button
          type="button"
          onClick={() => onMetricClick?.("Show overdue Tier-A doctors")}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]/80" />
          <span className="text-[#A1A1AA]">Overdue Doctors</span>
          <span className="font-mono font-medium text-[#F59E0B]/90 tabular-nums">
            {metrics.overdueDoctors}
          </span>
        </button>

        <span className="h-3 w-px bg-[rgba(255,255,255,0.06)]" />

        <button
          type="button"
          onClick={() => onMetricClick?.("Show monthly TVA gap by territory")}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              tvaBehind ? "bg-[#F59E0B]/80" : "bg-[#10B981]/80"
            }`}
          />
          <span className="text-[#A1A1AA]">Monthly Target ({metrics.territory})</span>
          <span
            className={`font-mono font-medium tabular-nums ${
              tvaBehind ? "text-[#F59E0B]/90" : "text-[#10B981]/90"
            }`}
          >
            {metrics.monthlyTvaPct.toFixed(1)}%
          </span>
        </button>
      </div>
    </div>
  );
}

export default TelemetryStrip;
