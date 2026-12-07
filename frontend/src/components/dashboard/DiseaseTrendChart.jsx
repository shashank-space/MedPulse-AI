import Chart from "../Chart";

export default function DiseaseTrendChart({ data = [] }) {
  return <Chart title="Disease Trends" data={data} type="line" color="#0284c7" />;
}
