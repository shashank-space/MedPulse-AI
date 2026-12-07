import PageHeader from "../../components/common/PageHeader";
import Chart from "../../components/Chart";

const trends = [
  { name: "Aug", value: 180 },
  { name: "Sep", value: 240 },
  { name: "Oct", value: 210 },
  { name: "Nov", value: 290 },
  { name: "Dec", value: 345 },
];

export default function DiseaseTrends() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Public Health Signals" title="Disease & Symptom Trends" description="Aggregated anonymized regional symptom and seasonal illness trends." />
      <Chart title="Seasonal Respiratory & Viral Consultations" data={trends} type="area" color="#0ea5e9" height={320} />
    </div>
  );
}
