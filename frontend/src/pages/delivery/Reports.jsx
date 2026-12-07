import { CheckCircle2, Clock, Download, Navigation, Truck } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import StatCard from "../../components/StatCard";
import Chart from "../../components/Chart";
import Button from "../../components/Button";
import { getDeliveries } from "./deliveryData";
import { downloadCsv } from "../../utils/helpers";

const monthlyTrips = [
  { name: "Week 1", value: 34 },
  { name: "Week 2", value: 42 },
  { name: "Week 3", value: 39 },
  { name: "Week 4", value: 51 },
];

const distanceTrend = [
  { name: "Week 1", value: 112 },
  { name: "Week 2", value: 146 },
  { name: "Week 3", value: 129 },
  { name: "Week 4", value: 168 },
];

export default function DeliveryReports() {
  const deliveries = getDeliveries();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Performance"
        title="Delivery Reports"
        description="Track completion rates, route mileage, and dispatch turnaround times."
        actions={
          <Button
            variant="secondary"
            onClick={() => downloadCsv(deliveries, "delivery-performance.csv")}
          >
            <Download size={16} />
            Export Report
          </Button>
        }
      />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Monthly Trips" value="166" change="+18% vs last month" icon={Truck} color="teal" />
        <StatCard title="On-Time Delivery" value="96.4%" change="+2.1% improvement" icon={CheckCircle2} color="green" />
        <StatCard title="Distance Logged" value="555 km" subtitle="Across Bhopal & Sehore" icon={Navigation} color="blue" />
        <StatCard title="Avg. Turnaround" value="23 min" subtitle="Pickup to doorstep" icon={Clock} color="orange" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Chart title="Completed Trips by Week" data={monthlyTrips} type="bar" color="#0d9488" />
        <Chart title="Distance Covered (km)" data={distanceTrend} type="area" color="#0284c7" />
      </div>
    </div>
  );
}
