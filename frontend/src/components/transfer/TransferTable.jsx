import Table from "../common/Table";
import TransferStatus from "./TransferStatus";

export default function TransferTable({ transfers = [] }) {
  const columns = [
    { key: "id", label: "ID" },
    { key: "medicine", label: "Medicine" },
    { key: "to", label: "Destination" },
    { key: "qty", label: "Quantity" },
    { key: "status", label: "Status", render: (r) => <TransferStatus status={r.status} /> },
  ];
  return <Table columns={columns} data={transfers} />;
}
