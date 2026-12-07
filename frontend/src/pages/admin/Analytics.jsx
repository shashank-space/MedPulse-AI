import { Activity, BarChart3, CheckCircle2, TrendingUp } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import StatCard from "../../components/StatCard";
import Chart from "../../components/Chart";

const searchVolume = [
  { name: "Mon", value: 320 },
  { name: "Tue", value: 410 },
  { name: "Wed", value: 390 },
  { name: "Thu", value: 485 },
  { name: "Fri", value: 510 },
  { name: "Sat", value: 620 },
  { name: "Sun", value: 440 },
];

const categoryShare = [
  { name: "Pain Relief", value: 38 },
  { name: "Antibiotics", value: 24 },
  { name: "Chronic Care", value: 21 },
  { name: "Vitamins", value: 17 },
];

export default function AdminAnalytics() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Telemetry & Trends"
        title="Platform Analytics"
        description="System-wide search activity, prescription fulfillment rates, and therapeutic demand."
      />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Weekly Searches" value="3,175" change="+19% vs last week" icon={TrendingUp} color="teal" />
        <StatCard title="Fulfillment Rate" value="93.8%" change="+1.8% improvement" icon={CheckCircle2} color="green" />
        <StatCard title="Active Sessions" value="482" subtitle="Across 6 portals" icon={Activity} color="blue" />
        <StatCard title="Avg. Response Time" value="142 ms" subtitle="API Gateway SLA" icon={BarChart3} color="purple" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Chart title="Daily Medicine Search Volume" data={searchVolume} type="area" color="#0d9488" />
        <Chart title="Demand by Therapeutic Category (%)" data={categoryShare} type="bar" color="#0284c7" />
      </div>
    </div>
  );
}
