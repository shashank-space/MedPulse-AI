import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import SearchBar from "../../components/common/SearchBar";
import Table from "../../components/common/Table";
import Button from "../../components/Button";
import { getDeliveries } from "./deliveryData";
import { formatDateTime } from "../../utils/formatDate";
import { downloadCsv } from "../../utils/helpers";

export default function DeliveryHistory() {
  const [search, setSearch] = useState("");
  const deliveries = useMemo(() => getDeliveries(), []);

  const filtered = useMemo(() => {
    return deliveries.filter((d) =>
      [d.id, d.orderRef, d.dropoffName, d.pickupName, d.status].some((v) =>
        String(v || "").toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [deliveries, search]);

  const columns = [
    { key: "id", label: "Delivery ID", render: (r) => <span className="font-semibold text-slate-900 dark:text-white">{r.id}</span> },
    { key: "pickupName", label: "Pickup" },
    { key: "dropoffName", label: "Recipient" },
    { key: "distanceKm", label: "Distance", render: (r) => `${r.distanceKm} km` },
    {
      key: "status",
      label: "Status",
      render: (r) => (
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
            r.status === "DELIVERED"
              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
              : "bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300"
          }`}
        >
          {r.status.replace("_", " ")}
        </span>
      ),
    },
    {
      key: "assignedAt",
      label: "Timestamp",
      render: (r) => formatDateTime(r.deliveredAt || r.assignedAt),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Records"
        title="Delivery History"
        description="Review past and active dispatches and export trip logs."
        actions={
          <Button
            variant="secondary"
            onClick={() => downloadCsv(filtered, "medpulse-delivery-history.csv")}
          >
            <Download size={16} />
            Export CSV
          </Button>
        }
      />

      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Filter history by ID, recipient, or pickup..."
        className="max-w-md"
      />

      <Table columns={columns} data={filtered} />
    </div>
  );
}
