import Chart from "../Chart";

export default function ActivityChart({ data = [] }) {
  return <Chart title="Activity Overview" data={data} type="area" color="#0d9488" />;
}
