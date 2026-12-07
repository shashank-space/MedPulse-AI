import Chart from "../Chart";

export default function DemandChart({ data = [] }) {
  return <Chart title="Medicine Demand" data={data} type="bar" color="#6366f1" />;
}
