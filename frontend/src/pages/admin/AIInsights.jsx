import { Brain, Sparkles, TrendingUp, AlertCircle } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import StatCard from "../../components/StatCard";
import Chart from "../../components/Chart";

const forecastData = [
  { name: "Week 1", value: 420 },
  { name: "Week 2", value: 495 },
  { name: "Week 3", value: 580 },
  { name: "Week 4", value: 640 },
];

const insights = [
  {
    title: "Seasonal Respiratory Demand Spike (+28%)",
    detail:
      "AI demand modeling predicts increased demand for Azithromycin, Cetirizine, and cough syrups across Bhopal & Sehore over the next 14 days.",
    confidence: "92% confidence",
    action: "Pre-allocate +250 units to Sehore PHCs",
  },
  {
    title: "Cold-Chain Buffer Recommendation",
    detail:
      "Insulin Glargine safety stock at 2 partner pharmacies is projected to drop below 5-day coverage within 72 hours.",
    confidence: "89% confidence",
    action: "Trigger automated distributor reorder",
  },
  {
    title: "Multilingual AI Chatbot Resolution",
    detail:
      "Hindi and Tamil medicine guidance queries grew 34% this month with 96% user satisfaction.",
    confidence: "95% confidence",
    action: "Expand regional generic medicine synonym index",
  },
];

export default function AdminAIInsights() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Predictive Intelligence"
        title="AI Insights & Demand Forecasting"
        description="Machine learning projections for medicine demand, regional shortage risks, and chatbot analytics."
      />

      <div className="grid gap-5 sm:grid-cols-3">
        <StatCard title="Forecast Accuracy" value="92.4%" change="30-day rolling validation" icon={Brain} color="purple" />
        <StatCard title="Prevented Stockouts" value="18" change="This quarter" icon={Sparkles} color="teal" />
        <StatCard title="AI Chatbot Queries" value="1,940" change="+34% regional languages" icon={TrendingUp} color="blue" />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Chart
            title="Predicted Essential Medicine Demand"
            subtitle="4-week AI forecast index"
            data={forecastData}
            type="area"
            color="#6366f1"
          />
        </div>

        <div className="space-y-3 lg:col-span-6">
          {insights.map((item) => (
            <div key={item.title} className="surface-card p-5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
                  <AlertCircle size={17} className="shrink-0 text-indigo-500" />
                  {item.title}
                </h3>
                <span className="shrink-0 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                  {item.confidence}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {item.detail}
              </p>
              <p className="mt-2.5 text-xs font-semibold text-teal-600 dark:text-teal-400">
                Recommended Action: {item.action}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
