import Chart from "../Chart";

export default function StockChart({ data = [] }) {
  return <Chart title="Stock Overview" data={data} type="bar" color="#0d9488" />;
}
