import { DollarSign, PackageCheck, ShoppingCart, TrendingUp } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { RevealSection } from "../../../components/motion/RevealSection.js";
import type { AppLanguage } from "../../../i18n/index.js";
import { formatEgp } from "../../../lib/money.js";
import { PREVIEW_REVENUE_SERIES } from "../preview-data.js";

interface PreviewDashboardSectionProps {
  lang: AppLanguage;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: readonly { value?: number }[];
  label?: string | number;
  lang: AppLanguage;
}

function RevenueTooltip({ active, payload, label, lang }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const value = payload[0]?.value ?? 0;

  return (
    <div className="bg-elevated border-line-strong rounded-[3px] border px-3.5 py-2.5 text-xs shadow-lg">
      <p className="text-ink-muted font-medium">{String(label ?? "")}</p>
      <p className="text-ink tabular-nums-isolate mt-1 text-sm font-bold">
        {formatEgp(value, lang)}
      </p>
    </div>
  );
}

export function PreviewDashboardSection({ lang }: PreviewDashboardSectionProps) {
  const isRtl = lang === "ar";
  const chartData = PREVIEW_REVENUE_SERIES.map((item) => ({
    label: isRtl ? item.labelAr : item.labelEn,
    revenue: item.revenue,
    orders: item.orders,
  }));

  const kpis = [
    {
      title: isRtl ? "إجمالي الإيرادات" : "Paid Revenue",
      value: formatEgp(181550, lang),
      icon: DollarSign,
      accent: "text-gold bg-gold-bg",
    },
    {
      title: isRtl ? "الطلبات المدفوعة" : "Paid Orders",
      value: "139",
      icon: ShoppingCart,
      accent: "text-sage bg-sage-bg",
    },
    {
      title: isRtl ? "نسبة التسليم" : "Fulfillment Rate",
      value: "96.4%",
      icon: PackageCheck,
      accent: "text-terracotta bg-terracotta-bg",
    },
    {
      title: isRtl ? "النمو الشهري" : "Monthly Growth",
      value: "+20.1%",
      icon: TrendingUp,
      accent: "text-gold bg-gold-bg",
    },
  ];

  return (
    <RevealSection>
      <div className="bg-surface border-line-subtle shadow-card rounded-[3px] border p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-gold text-xs font-semibold tracking-[0.16em] uppercase rtl:tracking-normal">
              {isRtl ? "معاينة لوحة تحكم الإدارة" : "Admin Analytics Preview"}
            </span>
            <h2 className="font-display text-ink mt-1 text-2xl font-semibold sm:text-3xl">
              {isRtl
                ? "تقارير الإيرادات المتجاوبة مع الوضع الداكن والفاتح"
                : "Theme-Adaptive Revenue & Operations Insights"}
            </h2>
          </div>
          <span className="bg-mat border-line-subtle text-ink-secondary rounded-full border px-3 py-1 text-xs font-medium">
            Africa/Cairo
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi) => {
            const Icon = kpi.icon;

            return (
              <div
                key={kpi.title}
                className="bg-canvas border-line-subtle flex items-center gap-3.5 rounded-[3px] border p-4"
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[3px] ${kpi.accent}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-ink-muted truncate text-xs">{kpi.title}</p>
                  <p className="text-ink tabular-nums-isolate mt-0.5 text-lg font-bold">
                    {kpi.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="border-line-subtle bg-canvas mt-6 min-w-0 rounded-[3px] border p-4 sm:p-6">
          <p className="text-ink-secondary mb-4 text-xs font-semibold sm:text-sm">
            {isRtl ? "الإيرادات الشهرية (ج.م)" : "Monthly Paid Revenue (EGP)"}
          </p>
          <div className="h-64 w-full min-w-0 sm:h-72" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="previewRevenueFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent-gold)" stopOpacity={0.38} />
                    <stop offset="95%" stopColor="var(--accent-gold)" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--border-subtle)"
                  vertical={false}
                />
                <XAxis
                  dataKey="label"
                  stroke="var(--text-muted)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="var(--text-muted)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  width={54}
                />
                <Tooltip content={<RevenueTooltip lang={lang} />} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="var(--accent-gold)"
                  strokeWidth={2.5}
                  fill="url(#previewRevenueFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
