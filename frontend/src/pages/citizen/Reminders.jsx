import { useEffect, useMemo, useState } from "react";
import {
  Bell,
  Plus,
  Search,
  Clock,
  CalendarDays,
  CheckCircle2,
  Circle,
  Pill,
  Trash2,
  Pencil,
  X,
  AlertCircle,
  ClipboardList,
  History,
  Repeat,
} from "lucide-react";

const STORAGE_KEY = "medpulse_demo_reminders";
const HISTORY_KEY = "medpulse_demo_reminder_history";

function getDateOffset(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getTimeOffset(hours) {
  const date = new Date();
  date.setHours(date.getHours() + hours, 0, 0, 0);
  return `${String(date.getHours()).padStart(2, "0")}:${String(
    date.getMinutes()
  ).padStart(2, "0")}`;
}

function readStoredArray(key) {
  try {
    const value = localStorage.getItem(key);
    const parsed = value ? JSON.parse(value) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function getInitialReminders() {
  const saved = readStoredArray(STORAGE_KEY);
  if (saved.length) {
    // Backward compatibility with reminders created before recurrence was added.
    return saved.map((reminder) => ({
      ...reminder,
      recurrence: reminder.recurrence || "Once",
      completedAt: reminder.completedAt || null,
    }));
  }

  return [
    {
      id: "REM1001",
      medicine: "Vitamin C",
      instructions: "As directed by your prescription",
      date: getDateOffset(0),
      time: getTimeOffset(2),
      recurrence: "Daily",
      notes: "Demo reminder",
      completedAt: null,
    },
    {
      id: "REM1002",
      medicine: "Paracetamol",
      instructions: "Follow the prescribed instructions",
      date: getDateOffset(1),
      time: "09:00",
      recurrence: "Once",
      notes: "Demo reminder",
      completedAt: null,
    },
    {
      id: "REM1003",
      medicine: "Cetirizine",
      instructions: "As directed by your prescription",
      date: getDateOffset(-1),
      time: "20:00",
      recurrence: "Once",
      notes: "Example of a past reminder",
      completedAt: null,
    },
  ];
}

function getReminderStatus(reminder) {
  if (reminder.completedAt) return "Completed";
  return new Date(`${reminder.date}T${reminder.time}`) < new Date()
    ? "Missed"
    : "Upcoming";
}

function formatDate(dateString) {
  if (!dateString) return "";
  return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatDateTime(value) {
  if (!value) return "";
  return new Date(value).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function formatTime(timeString) {
  if (!timeString) return "";
  const [hours, minutes] = timeString.split(":");
  const date = new Date();
  date.setHours(Number(hours), Number(minutes), 0, 0);
  return date.toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
  });
}

function getNextOccurrence(dateString, recurrence) {
  const nextDate = new Date(`${dateString}T00:00:00`);
  nextDate.setDate(nextDate.getDate() + (recurrence === "Weekly" ? 7 : 1));
  const year = nextDate.getFullYear();
  const month = String(nextDate.getMonth() + 1).padStart(2, "0");
  const day = String(nextDate.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const createEmptyForm = () => ({
  medicine: "",
  instructions: "",
  date: getDateOffset(0),
  time: getTimeOffset(1),
  recurrence: "Once",
  notes: "",
});

function Reminders() {
  const [reminders, setReminders] = useState(getInitialReminders);
  const [history, setHistory] = useState(() => readStoredArray(HISTORY_KEY));
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(createEmptyForm);
  const [message, setMessage] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reminders));
  }, [reminders]);

  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  }, [history]);

  const counts = useMemo(
    () =>
      reminders.reduce(
        (result, reminder) => {
          result[getReminderStatus(reminder)] += 1;
          result.All += 1;
          return result;
        },
        { All: 0, Upcoming: 0, Completed: 0, Missed: 0 }
      ),
    [reminders]
  );

  const filteredReminders = useMemo(() => {
    const query = search.trim().toLowerCase();
    return reminders
      .filter((reminder) => {
        const matchesSearch =
          reminder.medicine.toLowerCase().includes(query) ||
          reminder.instructions.toLowerCase().includes(query);
        const matchesFilter =
          activeFilter === "All" || getReminderStatus(reminder) === activeFilter;
        return matchesSearch && matchesFilter;
      })
      .sort(
        (a, b) =>
          new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`)
      );
  }, [reminders, search, activeFilter]);

  const openAddModal = () => {
    setEditingId(null);
    setForm(createEmptyForm());
    setMessage("");
    setShowModal(true);
  };

  const openEditModal = (reminder) => {
    setEditingId(reminder.id);
    setForm({
      medicine: reminder.medicine,
      instructions: reminder.instructions,
      date: reminder.date,
      time: reminder.time,
      recurrence: reminder.recurrence || "Once",
      notes: reminder.notes || "",
    });
    setMessage("");
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
    setForm(createEmptyForm());
    setMessage("");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.medicine.trim() || !form.instructions.trim()) {
      setMessage("Please enter the medicine name and prescription instructions.");
      return;
    }
    if (!form.date || !form.time) {
      setMessage("Please select a reminder date and time.");
      return;
    }

    const selectedDateTime = new Date(`${form.date}T${form.time}`);
    if (!editingId && selectedDateTime < new Date()) {
      setMessage("Please choose a future date and time for this reminder.");
      return;
    }

    const cleanedForm = {
      ...form,
      medicine: form.medicine.trim(),
      instructions: form.instructions.trim(),
      notes: form.notes.trim(),
    };

    if (editingId) {
      setReminders((previous) =>
        previous.map((reminder) =>
          reminder.id === editingId
            ? { ...reminder, ...cleanedForm }
            : reminder
        )
      );
    } else {
      setReminders((previous) => [
        ...previous,
        {
          id: `REM${Date.now()}`,
          ...cleanedForm,
          completedAt: null,
        },
      ]);
    }
    closeModal();
  };

  const markAsTaken = (reminder) => {
    const takenAt = new Date().toISOString();
    setHistory((previous) => [
      {
        id: `HIST${Date.now()}`,
        reminderId: reminder.id,
        medicine: reminder.medicine,
        instructions: reminder.instructions,
        scheduledDate: reminder.date,
        scheduledTime: reminder.time,
        takenAt,
      },
      ...previous,
    ]);

    if (reminder.recurrence && reminder.recurrence !== "Once") {
      setReminders((previous) =>
        previous.map((item) =>
          item.id === reminder.id
            ? {
                ...item,
                date: getNextOccurrence(item.date, item.recurrence),
                completedAt: null,
              }
            : item
        )
      );
    } else {
      setReminders((previous) =>
        previous.map((item) =>
          item.id === reminder.id ? { ...item, completedAt: takenAt } : item
        )
      );
    }
  };

  const undoTaken = (id) => {
    const reminder = reminders.find((item) => item.id === id);
    if (reminder?.completedAt) {
      setHistory((previous) =>
        previous.filter(
          (entry) =>
            !(
              entry.reminderId === id &&
              entry.takenAt === reminder.completedAt
            )
        )
      );
    }
    setReminders((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, completedAt: null } : item
      )
    );
  };

  const deleteReminder = (id) => {
    if (window.confirm("Are you sure you want to delete this reminder?")) {
      setReminders((previous) => previous.filter((reminder) => reminder.id !== id));
    }
  };

  const filters = ["All", "Upcoming", "Completed", "Missed"];
  const statusStyles = {
    Upcoming: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
    Completed:
      "bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-300",
    Missed: "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300",
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400">
            <Bell size={17} /> Medicine Management
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
            Medicine Reminders
          </h1>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Manage your medicine schedule and keep track of completed reminders.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <Plus size={18} /> Add Reminder
        </button>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 dark:border-blue-900/50 dark:bg-blue-500/10">
        <Bell className="mt-0.5 shrink-0 text-blue-600 dark:text-blue-400" size={20} />
        <div>
          <p className="text-sm font-semibold text-blue-900 dark:text-blue-200">
            Stay on track with your medicines
          </p>
          <p className="mt-1 text-xs leading-5 text-blue-800 dark:text-blue-300">
            Recurring reminders advance to their next scheduled date when marked as taken. This is a frontend demonstration: reminders are stored in this browser and do not send actual phone or browser notifications.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Total Reminders", value: counts.All, icon: ClipboardList, color: "text-blue-600 bg-blue-50 dark:bg-blue-500/10" },
          { label: "Upcoming", value: counts.Upcoming, icon: Clock, color: "text-indigo-600 bg-indigo-50 dark:bg-indigo-500/10" },
          { label: "Completed", value: counts.Completed, icon: CheckCircle2, color: "text-green-600 bg-green-50 dark:bg-green-500/10" },
          { label: "Missed", value: counts.Missed, icon: AlertCircle, color: "text-red-600 bg-red-50 dark:bg-red-500/10" },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
              <div className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl ${item.color}`}>
                <Icon size={20} />
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{item.value}</p>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{item.label}</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="relative mb-4">
          <Search size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by medicine name or instructions..."
            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:focus:ring-blue-900"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${activeFilter === filter ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"}`}
            >
              {filter} ({counts[filter]})
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            {activeFilter === "All" ? "All Reminders" : `${activeFilter} Reminders`}
          </h2>
          <span className="text-sm text-gray-500 dark:text-gray-400">{filteredReminders.length} found</span>
        </div>

        {filteredReminders.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center dark:border-gray-700 dark:bg-gray-900">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"><Pill size={26} /></div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">No reminders found</h3>
            <p className="mx-auto mt-2 max-w-sm text-sm text-gray-500 dark:text-gray-400">
              {search ? "Try another search term." : "You don't have any reminders in this category yet. Add one to get started."}
            </p>
            {!search && <button onClick={openAddModal} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"><Plus size={17} /> Add Reminder</button>}
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {filteredReminders.map((reminder) => {
              const status = getReminderStatus(reminder);
              return (
                <div key={reminder.id} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"><Pill size={22} /></div>
                      <div className="min-w-0">
                        <h3 className="truncate font-bold text-gray-900 dark:text-white">{reminder.medicine}</h3>
                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">ID: {reminder.id}</p>
                      </div>
                    </div>
                    <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[status]}`}>{status}</span>
                  </div>

                  <div className="my-4 space-y-3 rounded-xl bg-gray-50 p-3 dark:bg-gray-800/70">
                    <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300"><CalendarDays size={17} className="text-gray-400" />{formatDate(reminder.date)}</div>
                    <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300"><Clock size={17} className="text-gray-400" />{formatTime(reminder.time)}</div>
                    <div className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300"><ClipboardList size={17} className="mt-0.5 shrink-0 text-gray-400" /><span>{reminder.instructions}</span></div>
                    <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300"><Repeat size={17} className="text-gray-400" /><span>{reminder.recurrence || "Once"}</span></div>
                    {reminder.notes && <p className="border-t border-gray-200 pt-2 text-xs text-gray-500 dark:border-gray-700 dark:text-gray-400">Note: {reminder.notes}</p>}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {status !== "Completed" ? (
                      <button onClick={() => markAsTaken(reminder)} className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-green-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"><CheckCircle2 size={17} /> Mark as Taken</button>
                    ) : (
                      <button onClick={() => undoTaken(reminder.id)} className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-gray-100 px-3 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"><Circle size={17} /> Undo</button>
                    )}
                    <button onClick={() => openEditModal(reminder)} title="Edit reminder" className="rounded-lg border border-gray-200 p-2.5 text-gray-600 transition hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"><Pencil size={17} /></button>
                    <button onClick={() => deleteReminder(reminder.id)} title="Delete reminder" className="rounded-lg border border-gray-200 p-2.5 text-red-500 transition hover:bg-red-50 dark:border-gray-700 dark:hover:bg-red-500/10"><Trash2 size={17} /></button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2"><History size={19} className="text-blue-600 dark:text-blue-400" /><h2 className="text-lg font-bold text-gray-900 dark:text-white">Reminder History</h2></div>
          <span className="text-sm text-gray-500 dark:text-gray-400">{history.length} entries</span>
        </div>
        {history.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-8 text-center dark:border-gray-700 dark:bg-gray-900">
            <History size={27} className="mx-auto text-gray-400" />
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">Your taken-medicine history will appear here.</p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white dark:border-gray-800 dark:bg-gray-900">
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {history.slice(0, 10).map((entry) => (
                <div key={entry.id} className="flex flex-col justify-between gap-2 p-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-3"><div className="mt-0.5 rounded-lg bg-green-50 p-2 text-green-600 dark:bg-green-500/10 dark:text-green-400"><CheckCircle2 size={17} /></div><div><p className="font-semibold text-gray-900 dark:text-white">{entry.medicine}</p><p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{entry.instructions}</p></div></div>
                  <div className="text-left sm:text-right"><p className="text-sm font-medium text-green-700 dark:text-green-400">Taken</p><p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{formatDateTime(entry.takenAt)}</p></div>
                </div>
              ))}
            </div>
            {history.length > 10 && <p className="border-t border-gray-100 px-4 py-3 text-center text-xs text-gray-500 dark:border-gray-800 dark:text-gray-400">Showing the 10 most recent entries.</p>}
          </div>
        )}
      </section>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) closeModal(); }}>
          <div className="my-auto w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-900">
            <div className="mb-6 flex items-center justify-between">
              <div><h2 className="text-xl font-bold text-gray-900 dark:text-white">{editingId ? "Edit Reminder" : "Add Medicine Reminder"}</h2><p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Enter the details from your prescription.</p></div>
              <button onClick={closeModal} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800" aria-label="Close modal"><X size={20} /></button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div><label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">Medicine Name *</label><input name="medicine" value={form.medicine} onChange={handleChange} placeholder="Enter medicine name" className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white" required /></div>
              <div><label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">Prescription Instructions *</label><input name="instructions" value={form.instructions} onChange={handleChange} placeholder="Enter instructions from your prescription" className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white" required /></div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div><label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">Reminder Date *</label><input type="date" name="date" min={getDateOffset(0)} value={form.date} onChange={handleChange} className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-3 text-sm outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white" required /></div>
                <div><label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">Reminder Time *</label><input type="time" name="time" value={form.time} onChange={handleChange} className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-3 text-sm outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white" required /></div>
              </div>
              <div><label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">Repeat</label><select name="recurrence" value={form.recurrence} onChange={handleChange} className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"><option value="Once">Does not repeat</option><option value="Daily">Daily</option><option value="Weekly">Weekly</option></select><p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Daily and weekly reminders move to their next date after you mark them as taken.</p></div>
              <div><label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">Additional Notes</label><textarea name="notes" value={form.notes} onChange={handleChange} rows={3} placeholder="Add an optional note..." className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-blue-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white" /></div>
              {message && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-300">{message}</p>}
              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row">
                <button type="button" onClick={closeModal} className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800">Cancel</button>
                <button type="submit" className="flex-1 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700">{editingId ? "Save Changes" : "Save Reminder"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Reminders;
