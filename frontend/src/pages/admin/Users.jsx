import { useCallback, useMemo, useState } from "react";
import { Plus, ShieldCheck, UserX } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import SearchBar from "../../components/common/SearchBar";
import Table from "../../components/common/Table";
import Modal from "../../components/Modal";
import Toast from "../../components/common/Toast";
import useWorkflowSync from "../../hooks/useWorkflowSync";
import { getAdminUsers, saveAdminUsers } from "./adminData";

export default function AdminUsers() {
  const [users, setUsers] = useState(getAdminUsers);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [form, setForm] = useState({ name: "", email: "", role: "CITIZEN", city: "Bhopal" });

  useWorkflowSync(
    useCallback(() => {
      setUsers(getAdminUsers());
    }, [])
  );

  const filtered = useMemo(() => {
    return users.filter((u) => {
      const q = search.toLowerCase();
      const matchesQ =
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.city.toLowerCase().includes(q);
      const matchesRole = roleFilter === "ALL" || u.role === roleFilter;
      return matchesQ && matchesRole;
    });
  }, [users, search, roleFilter]);

  const toggleStatus = (user) => {
    const nextStatus = user.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE";
    const updated = users.map((u) =>
      u.id === user.id ? { ...u, status: nextStatus } : u
    );
    setUsers(updated);
    saveAdminUsers(updated);
    setToast(`${user.name} is now ${nextStatus}.`);
  };

  const handleAdd = (e) => {
    e.preventDefault();
    const newUser = {
      id: `USR-${Date.now().toString().slice(-3)}`,
      ...form,
      status: "ACTIVE",
      joined: new Date().toISOString().slice(0, 10),
    };
    const updated = [newUser, ...users];
    setUsers(updated);
    saveAdminUsers(updated);
    setModalOpen(false);
    setForm({ name: "", email: "", role: "CITIZEN", city: "Bhopal" });
    setToast(`Added user ${newUser.name}.`);
  };

  const columns = [
    {
      key: "name",
      label: "User",
      render: (r) => (
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">{r.name}</p>
          <p className="text-xs text-slate-400">{r.email}</p>
        </div>
      ),
    },
    {
      key: "role",
      label: "Role",
      render: (r) => (
        <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-700 dark:bg-teal-950/60 dark:text-teal-300">
          {r.role}
        </span>
      ),
    },
    { key: "city", label: "City" },
    {
      key: "status",
      label: "Status",
      render: (r) => (
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
            r.status === "ACTIVE"
              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
              : r.status === "PENDING"
              ? "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
              : "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
          }`}
        >
          {r.status}
        </span>
      ),
    },
    {
      key: "actions",
      label: "Action",
      render: (r) => (
        <button
          type="button"
          onClick={() => toggleStatus(r)}
          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
        >
          {r.status === "ACTIVE" ? (
            <>
              <UserX size={13} className="text-rose-500" /> Suspend
            </>
          ) : (
            <>
              <ShieldCheck size={13} className="text-emerald-500" /> Activate
            </>
          )}
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Directory"
        title="User Management"
        description="Manage citizens, healthcare providers, pharmacies, and delivery accounts."
        actions={
          <button type="button" onClick={() => setModalOpen(true)} className="btn-primary">
            <Plus size={16} /> Add User
          </button>
        }
      />

      {toast && <Toast message={toast} onClose={() => setToast("")} />}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search users by name, email, or city..."
          className="sm:w-80"
        />

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="input-field sm:w-48"
        >
          <option value="ALL">All Roles</option>
          <option value="CITIZEN">Citizen</option>
          <option value="PHARMACY">Pharmacy</option>
          <option value="PHC">PHC</option>
          <option value="DOCTOR">Doctor</option>
          <option value="DELIVERY">Delivery</option>
        </select>
      </div>

      <Table columns={columns} data={filtered} />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Create User">
        <form onSubmit={handleAdd} className="space-y-4">
          <input
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
            className="input-field"
          />
          <input
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            className="input-field"
          />
          <div className="grid grid-cols-2 gap-3">
            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="input-field"
            >
              <option value="CITIZEN">Citizen</option>
              <option value="PHARMACY">Pharmacy</option>
              <option value="PHC">PHC</option>
              <option value="DOCTOR">Doctor</option>
              <option value="DELIVERY">Delivery</option>
            </select>
            <input
              placeholder="City"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              required
              className="input-field"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Create User
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
