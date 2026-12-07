import Table from "../common/Table";

export default function StockHistory({ entries = [] }) {
  const columns = [
    { key: "date", label: "Date" },
    { key: "medicine", label: "Medicine" },
    { key: "change", label: "Adjustment" },
    { key: "reason", label: "Reason" },
  ];
  return <Table columns={columns} data={entries} emptyMessage="No stock history yet." />;
}
