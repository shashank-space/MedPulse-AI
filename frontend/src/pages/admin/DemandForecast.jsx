import PageHeader from "../../components/common/PageHeader";
import Chart from "../../components/Chart";

const data = [
  { name: "Paracetamol", value: 1450 },
  { name: "Amoxicillin", value: 780 },
  { name: "Cetirizine", value: 920 },
  { name: "ORS", value: 1120 },
  { name: "Insulin", value: 390 },
];

export default function DemandForecast() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="AI Supply Planning" title="Demand Forecast" description="30-day regional demand projections across essential medicine categories." />
      <Chart title="Projected Unit Demand (Next 30 Days)" data={data} type="bar" color="#6366f1" height={320} />
    </div>
  );
}
