import Chart from "../Chart";

export default function RevenueChart({ data = [] }) {
  return <Chart title="Revenue Summary" data={data} type="area" color="#10b981" />;
}
