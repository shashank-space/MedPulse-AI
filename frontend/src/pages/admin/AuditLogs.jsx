import { useCallback, useState } from "react";
import PageHeader from "../../components/common/PageHeader";
import SearchBar from "../../components/common/SearchBar";
import Table from "../../components/common/Table";
import useWorkflowSync from "../../hooks/useWorkflowSync";
import { getStorageItem } from "../../utils/storage";
import { formatDateTime } from "../../utils/formatDate";

const DEFAULT_LOGS = [
  { id: "AUD-101", actor: "System Administrator", action: "PHARMACY_VERIFIED", target: "MedCare Apollo Pharmacy", status: "SUCCESS", timestamp: "2026-12-03T09:10:00Z" },
  { id: "AUD-102", actor: "Dr. Ananya Verma", action: "PRESCRIPTION_ISSUED", target: "RX-901 (Kavita Deshmukh)", status: "SUCCESS", timestamp: "2026-12-02T16:40:00Z" },
  { id: "AUD-103", actor: "Rohan Patel", action: "DELIVERY_COMPLETED", target: "DEL-1039", status: "SUCCESS", timestamp: "2026-12-02T15:02:00Z" },
];

export default function AuditLogs() {
  const [search, setSearch] = useState("");
  const [logs, setLogs] = useState(() => getStorageItem("medpulse_admin_audit_logs", DEFAULT_LOGS));

  useWorkflowSync(
    useCallback(() => {
      setLogs(getStorageItem("medpulse_admin_audit_logs", DEFAULT_LOGS));
    }, [])
  );

  const merged = logs.length > 0 ? logs : DEFAULT_LOGS;

  const filtered = merged.filter((l) =>
    [l.id, l.actor, l.action, l.target].some((v) =>
      String(v || "").toLowerCase().includes(search.toLowerCase())
    )
  );

  const columns = [
    { key: "id", label: "Event ID", render: (r) => <span className="font-mono text-xs font-semibold">{r.id}</span> },
    { key: "actor", label: "Actor" },
    { key: "action", label: "Action", render: (r) => <span className="rounded-lg bg-slate-100 px-2 py-0.5 font-mono text-xs dark:bg-slate-800">{r.action}</span> },
    { key: "target", label: "Target" },
    { key: "timestamp", label: "Timestamp", render: (r) => formatDateTime(r.timestamp) },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Security & Governance"
        title="Audit Logs"
        description="Chronological trail of cross-role workflow events, verifications, and dispatches."
      />
      <SearchBar value={search} onChange={setSearch} placeholder="Filter audit trail..." className="max-w-md" />
      <Table columns={columns} data={filtered} />
    </div>
  );
}
