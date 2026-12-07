import PageHeader from "../../components/common/PageHeader";
import Table from "../../components/common/Table";

const EXPIRY_LIST = [
  { id: "EXP-11", medicine: "Insulin Glargine", facility: "MedCare Apollo Pharmacy", batch: "B-2025-19", qty: 24, expiry: "2026-12-28" },
  { id: "EXP-12", medicine: "Amoxicillin Syrup", facility: "Sehore District PHC", batch: "B-2025-14", qty: 45, expiry: "2027-01-15" },
];

export default function AdminExpiry() {
  const columns = [
    { key: "medicine", label: "Medicine", render: (r) => <span className="font-semibold">{r.medicine}</span> },
    { key: "facility", label: "Facility" },
    { key: "batch", label: "Batch" },
    { key: "qty", label: "Units" },
    { key: "expiry", label: "Expiry Date" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Inventory Quality" title="Network Expiry Watch" description="Batches approaching expiration across pharmacies and PHCs." />
      <Table columns={columns} data={EXPIRY_LIST} />
    </div>
  );
}
