'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import InsightDashboardCards from '@/components/insights/InsightDashboardCards';
import InsightsPagination, { INSIGHTS_PAGE_SIZE } from '@/components/insights/InsightsPagination';
import {
  fetchInsightDashboard,
  SEVERITY_FRIENDLY,
  SEVERITY_STYLES,
  type InsightDashboardData,
  type InsightSeverity,
} from '@/lib/insights';

const SEVERITY_ORDER: InsightSeverity[] = ['critical', 'warning', 'info'];

export default function HomeInsightsPanel() {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<InsightDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchInsightDashboard();
      setData(result);
      setPage(1);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load insights');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const insights = data?.insights || [];
  const pageInsights = useMemo(() => {
    const start = (page - 1) * INSIGHTS_PAGE_SIZE;
    return insights.slice(start, start + INSIGHTS_PAGE_SIZE);
  }, [insights, page]);

  /** Shown on the collapsed bar so alerts are not missed while it is closed. */
  const alertCounts = SEVERITY_ORDER.map((severity) => ({
    severity,
    count: insights.filter((i) => i.severity === severity && i.count > 0).length,
  })).filter((s) => s.count > 0);

  return (
    <div className="rounded-xl border border-gray-700/50 bg-gray-900/30">
      <div className="flex items-center gap-3 pr-3">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="home-insights-list"
          className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1 rounded-xl px-3 py-2.5 text-left hover:bg-gray-800/40 transition-colors"
        >
          <span className="flex items-center gap-1.5 text-[10px] text-gray-500 uppercase">
            <svg
              aria-hidden
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`h-4 w-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
            >
              <path d="M5 7.5l5 5 5-5" />
            </svg>
            Insights
          </span>
          {loading ? (
            <span className="text-xs text-gray-500">Checking…</span>
          ) : open ? (
            <span className="text-xs text-gray-500">
              Alerts from your rules — newest first{data ? ` · ${insights.length} shown` : ''}
            </span>
          ) : alertCounts.length > 0 ? (
            alertCounts.map(({ severity, count }) => (
              <span
                key={severity}
                className={`inline-flex items-center gap-1.5 text-xs ${SEVERITY_STYLES[severity].text}`}
              >
                <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${SEVERITY_STYLES[severity].dot}`} />
                {count} {severity === 'warning' && count > 1 ? 'need attention' : SEVERITY_FRIENDLY[severity].toLowerCase()}
              </span>
            ))
          ) : data ? (
            <span className="text-xs text-gray-500">No active alerts</span>
          ) : null}
        </button>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={load}
            className="text-xs text-gray-500 hover:text-gray-300"
          >
            Refresh
          </button>
          <Link href="/dashboard/insights" className="text-xs text-blue-400 hover:text-blue-300 no-underline">
            All insights →
          </Link>
        </div>
      </div>

      {error ? (
        <div className="mx-3 mb-3 px-3 py-2 rounded-lg border border-red-500/30 bg-red-500/10 text-red-300 text-sm">{error}</div>
      ) : null}
      <div id="home-insights-list" hidden={!open || Boolean(error)} className="px-3 pb-3 pt-1">
        <div className="space-y-2">
          <InsightDashboardCards
            insights={pageInsights}
            loading={loading}
            scrollable
            maxHeight="320px"
          />
          {!loading && (
            <InsightsPagination
              page={page}
              total={insights.length}
              onChange={setPage}
            />
          )}
        </div>
      </div>
    </div>
  );
}
