import Table from "../common/Table";

export default function BatchTable({ batches = [] }) {
  const columns = [
    { key: "id", label: "Batch #" },
    { key: "medicine", label: "Medicine" },
    { key: "qty", label: "Quantity" },
    { key: "expiry", label: "Expiry" },
  ];
  return <Table columns={columns} data={batches} emptyMessage="No batches recorded." />;
}
