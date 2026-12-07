import Table from "../common/Table";

export default function PrescriptionHistory({ items = [] }) {
  const columns = [
    { key: "id", label: "Rx ID" },
    { key: "title", label: "Title" },
    { key: "doctor", label: "Doctor" },
    { key: "date", label: "Date" },
    { key: "status", label: "Status" },
  ];
  return <Table columns={columns} data={items} emptyMessage="No prescriptions found." />;
}
