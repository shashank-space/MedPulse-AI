import Table from "../common/Table";
import StockBadge from "./StockBadge";

export default function InventoryTable({ items = [] }) {
  const columns = [
    { key: "name", label: "Medicine" },
    { key: "category", label: "Category" },
    { key: "quantity", label: "Quantity" },
    { key: "status", label: "Status", render: (r) => <StockBadge quantity={r.quantity} /> },
  ];
  return <Table columns={columns} data={items} />;
}
