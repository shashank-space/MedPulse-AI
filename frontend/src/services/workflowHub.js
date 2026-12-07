import { STORAGE_KEYS } from "../utils/constants";
import { getStorageItem, setStorageItem } from "../utils/storage";

/**
 * Unified cross-role workflow hub connecting Citizen, Doctor, Pharmacy, PHC,
 * Delivery Partner, and Admin actions across pages and browser tabs.
 */
export const WORKFLOW_KEYS = {
  DELIVERIES: STORAGE_KEYS.DELIVERIES,
  CONN_REQUESTS: "medpulse_doctor_conn_requests",
  DOCTOR_PATIENTS: "medpulse_doctor_patients",
  DOCTOR_APPOINTMENTS: STORAGE_KEYS.DOCTOR_APPOINTMENTS,
  DOCTOR_PRESCRIPTIONS: STORAGE_KEYS.DOCTOR_PRESCRIPTIONS,
  CONNECTED_DOCTORS: STORAGE_KEYS.CONNECTED_DOCTORS,
  CITIZEN_MED_REQUESTS: "medpulse_citizen_medicine_requests",
  CITIZEN_PRESCRIPTIONS: "medpulse_demo_prescriptions",
  PHARMACY_TRANSFER_REQUESTS: "medpulse_pharmacy_transfer_requests",
  PHARMACY_TRANSFERS: "medpulse_pharmacy_transfers",
  PHC_REQUESTS: "medpulse_phc_requests",
  ADMIN_TRANSFERS: "medpulse_admin_transfers",
  ADMIN_SHORTAGES: "medpulse_admin_shortages",
  AUDIT_LOGS: "medpulse_admin_audit_logs",
  EMERGENCY_REQUESTS: "medpulse_emergency_requests",
  NOTIFICATIONS: STORAGE_KEYS.NOTIFICATIONS,
};

export function notifyWorkflowUpdate(channel = "all") {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("medpulse-workflow-updated", { detail: { channel } })
    );
  }
}

export function appendAuditLog(actor, action, target, status = "SUCCESS") {
  const logs = getStorageItem(WORKFLOW_KEYS.AUDIT_LOGS, []);
  const entry = {
    id: `AUD-${Date.now().toString().slice(-5)}`,
    actor: actor || "System",
    action,
    target,
    status,
    timestamp: new Date().toISOString(),
  };
  setStorageItem(
    WORKFLOW_KEYS.AUDIT_LOGS,
    [entry, ...(Array.isArray(logs) ? logs : [])].slice(0, 150)
  );
  notifyWorkflowUpdate("audit");
  return entry;
}

export function pushRoleNotification({
  title,
  message,
  type = "info",
  targetRole = "ALL",
}) {
  const list = getStorageItem(WORKFLOW_KEYS.NOTIFICATIONS, []);
  const item = {
    id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title,
    message,
    type,
    targetRole: String(targetRole || "ALL").toUpperCase(),
    isRead: false,
    createdAt: new Date().toISOString(),
  };
  setStorageItem(WORKFLOW_KEYS.NOTIFICATIONS, [
    item,
    ...(Array.isArray(list) ? list : []),
  ]);
  notifyWorkflowUpdate("notifications");
  return item;
}

// 1. CITIZEN -> DOCTOR: Connect with Doctor
export function createDoctorConnectionRequest({
  patientName,
  patientEmail,
  city,
  age = 32,
  doctorId,
  doctorName,
  note,
}) {
  const requests = getStorageItem(WORKFLOW_KEYS.CONN_REQUESTS, []);
  const req = {
    id: `REQ-${Date.now().toString().slice(-4)}`,
    patientName: patientName || "Citizen Patient",
    patientEmail: patientEmail || "",
    city: city || "Bhopal",
    age,
    doctorId: doctorId || "DOC001",
    doctorName: doctorName || "Dr. Ananya Sharma",
    note: note || `Requested care connection with ${doctorName || "doctor"}.`,
    requestedAt: new Date().toISOString(),
    status: "PENDING",
  };
  setStorageItem(WORKFLOW_KEYS.CONN_REQUESTS, [
    req,
    ...(Array.isArray(requests) ? requests : []),
  ]);
  pushRoleNotification({
    title: "New Patient Connection Request",
    message: `${req.patientName} (${req.city}) requested to connect with ${req.doctorName}.`,
    type: "info",
    targetRole: "DOCTOR",
  });
  appendAuditLog(req.patientName, "DOCTOR_CONNECTION_REQUEST", req.doctorName);
  notifyWorkflowUpdate("doctor_requests");
  return req;
}

// 2. CITIZEN -> DOCTOR: Book Appointment
export function createDoctorAppointment({
  patientName,
  doctorName,
  mode = "Video",
  date,
  time = "11:00 AM",
  reason,
}) {
  const appointments = getStorageItem(WORKFLOW_KEYS.DOCTOR_APPOINTMENTS, []);
  const apt = {
    id: `APT-${Date.now().toString().slice(-4)}`,
    patientId: `PAT-${Date.now().toString().slice(-3)}`,
    patientName: patientName || "Citizen Patient",
    doctorName: doctorName || "Dr. Ananya Sharma",
    age: 32,
    mode,
    date: date || new Date().toISOString().slice(0, 10),
    time,
    reason: reason || "General consultation",
    status: "PENDING",
    notes: "",
  };
  setStorageItem(WORKFLOW_KEYS.DOCTOR_APPOINTMENTS, [
    apt,
    ...(Array.isArray(appointments) ? appointments : []),
  ]);
  pushRoleNotification({
    title: "New Appointment Requested",
    message: `${apt.patientName} booked a ${apt.mode} appointment for ${apt.date} at ${apt.time}.`,
    type: "info",
    targetRole: "DOCTOR",
  });
  appendAuditLog(apt.patientName, "APPOINTMENT_BOOKED", `${apt.doctorName} (${apt.date})`);
  notifyWorkflowUpdate("appointments");
  return apt;
}

// 3. DOCTOR -> CITIZEN: Respond to Connection Request
export function respondDoctorConnection(reqId, decision) {
  const requests = getStorageItem(WORKFLOW_KEYS.CONN_REQUESTS, []);
  const target = requests.find((r) => r.id === reqId);
  if (!target) return null;

  const updatedRequests = requests.map((r) =>
    r.id === reqId ? { ...r, status: decision } : r
  );
  setStorageItem(WORKFLOW_KEYS.CONN_REQUESTS, updatedRequests);

  // Sync status on Citizen's connected doctors list
  const citizenDoctors = getStorageItem(WORKFLOW_KEYS.CONNECTED_DOCTORS, []);
  if (Array.isArray(citizenDoctors)) {
    const syncedCitizenDoctors = citizenDoctors.map((doc) =>
      doc.id === target.doctorId || doc.name === target.doctorName
        ? { ...doc, connectionStatus: decision }
        : doc
    );
    setStorageItem(WORKFLOW_KEYS.CONNECTED_DOCTORS, syncedCitizenDoctors);
  }

  // Add to Doctor's active patients list when approved
  if (decision === "APPROVED") {
    const patients = getStorageItem(WORKFLOW_KEYS.DOCTOR_PATIENTS, []);
    if (!patients.some((p) => p.name === target.patientName)) {
      setStorageItem(WORKFLOW_KEYS.DOCTOR_PATIENTS, [
        {
          id: `PAT-${Date.now().toString().slice(-4)}`,
          name: target.patientName,
          age: target.age || 32,
          gender: "Not specified",
          bloodGroup: "O+",
          phone: "Verified Patient",
          city: target.city || "Bhopal",
          condition: "Connected via MedPulse",
          allergies: "None reported",
          vitals: { bp: "120/80 mmHg", pulse: "74 bpm", temp: "98.6 °F" },
          lastVisit: new Date().toISOString().slice(0, 10),
          activeMeds: [],
        },
        ...patients,
      ]);
    }
  }

  pushRoleNotification({
    title:
      decision === "APPROVED"
        ? "Doctor Accepted Connection"
        : "Doctor Connection Declined",
    message: `${target.doctorName} ${decision.toLowerCase()} your care connection request.`,
    type: decision === "APPROVED" ? "success" : "warning",
    targetRole: "CITIZEN",
  });
  appendAuditLog(target.doctorName, `CONNECTION_${decision}`, target.patientName);
  notifyWorkflowUpdate("doctor_requests");
  return target;
}

// 4. DOCTOR -> CITIZEN: Update Appointment Status
export function updateDoctorAppointment(aptId, status) {
  const appointments = getStorageItem(WORKFLOW_KEYS.DOCTOR_APPOINTMENTS, []);
  const target = appointments.find((a) => a.id === aptId);
  const updated = appointments.map((a) =>
    a.id === aptId ? { ...a, status } : a
  );
  setStorageItem(WORKFLOW_KEYS.DOCTOR_APPOINTMENTS, updated);

  if (target) {
    pushRoleNotification({
      title: `Appointment ${status}`,
      message: `Your ${target.mode} consultation (${target.date} ${target.time}) is now ${status}.`,
      type: status === "CANCELLED" ? "warning" : "success",
      targetRole: "CITIZEN",
    });
    appendAuditLog("Doctor", `APPOINTMENT_${status}`, `${target.id} (${target.patientName})`);
  }
  notifyWorkflowUpdate("appointments");
}

// 5. CITIZEN -> PHARMACY: Request Medicine (Pharmacy then dispatches to Delivery)
export function createCitizenMedicineRequest({
  patientName,
  medicineName,
  quantity,
  pharmacyName,
  address,
  phone = "+91 98765 43210",
  urgent = false,
}) {
  const reqId = `MREQ-${Date.now().toString().slice(-4)}`;
  const req = {
    id: reqId,
    patientName: patientName || "Citizen",
    medicineName,
    quantity: Number(quantity) || 1,
    pharmacyName: pharmacyName || "MedCare Apollo Pharmacy",
    address: address || "Bhopal",
    phone,
    urgent,
    status: "REQUESTED",
    createdAt: new Date().toISOString(),
  };

  const existing = getStorageItem(WORKFLOW_KEYS.CITIZEN_MED_REQUESTS, []);
  setStorageItem(WORKFLOW_KEYS.CITIZEN_MED_REQUESTS, [
    req,
    ...(Array.isArray(existing) ? existing : []),
  ]);

  // Surface immediately in Pharmacy's Transfer/Order Requests queue
  const phmRequests = getStorageItem(WORKFLOW_KEYS.PHARMACY_TRANSFER_REQUESTS, []);
  setStorageItem(WORKFLOW_KEYS.PHARMACY_TRANSFER_REQUESTS, [
    {
      id: req.id,
      sourceType: "CITIZEN_ORDER",
      requester: req.patientName,
      medicine: req.medicineName,
      qty: req.quantity,
      address: req.address,
      phone: req.phone,
      priority: urgent ? "URGENT" : "NORMAL",
      status: "PENDING",
      createdAt: req.createdAt,
    },
    ...(Array.isArray(phmRequests) ? phmRequests : []),
  ]);

  pushRoleNotification({
    title: "New Citizen Medicine Order",
    message: `${req.patientName} requested ${req.medicineName} (x${req.quantity}) for delivery to ${req.address}.`,
    type: urgent ? "warning" : "info",
    targetRole: "PHARMACY",
  });
  appendAuditLog(req.patientName, "MEDICINE_REQUEST", `${req.medicineName} x${req.quantity}`);
  notifyWorkflowUpdate("medicine_requests");
  return req;
}

// 6. PHC -> PHARMACY & ADMIN: Request Medicine Stock
export function createPhcMedicineRequest(newRequest) {
  const phmRequests = getStorageItem(WORKFLOW_KEYS.PHARMACY_TRANSFER_REQUESTS, []);
  setStorageItem(WORKFLOW_KEYS.PHARMACY_TRANSFER_REQUESTS, [
    {
      id: newRequest.requestId,
      sourceType: "PHC_REQUEST",
      requester: newRequest.requestedBy || "PHC Store",
      medicine: newRequest.medicine,
      qty: newRequest.quantity,
      address: "Primary Health Centre Dispensary",
      priority: newRequest.priority === "High" ? "URGENT" : "NORMAL",
      status: "PENDING",
      createdAt: new Date().toISOString(),
    },
    ...(Array.isArray(phmRequests) ? phmRequests : []),
  ]);

  const adminTransfers = getStorageItem(WORKFLOW_KEYS.ADMIN_TRANSFERS, []);
  setStorageItem(WORKFLOW_KEYS.ADMIN_TRANSFERS, [
    {
      id: newRequest.requestId,
      medicine: newRequest.medicine,
      from: "Central District Depot",
      to: newRequest.requestedBy || "PHC Store",
      qty: newRequest.quantity,
      status: "PENDING",
      date: new Date().toISOString().slice(0, 10),
    },
    ...(Array.isArray(adminTransfers) ? adminTransfers : []),
  ]);

  pushRoleNotification({
    title: "New PHC Stock Request",
    message: `${newRequest.requestedBy} requested ${newRequest.quantity} units of ${newRequest.medicine}.`,
    type: newRequest.priority === "High" ? "warning" : "info",
    targetRole: "PHARMACY",
  });
  pushRoleNotification({
    title: "PHC Stock Request Logged",
    message: `${newRequest.requestId}: ${newRequest.medicine} (${newRequest.quantity} units) requested by ${newRequest.requestedBy}.`,
    type: "info",
    targetRole: "ADMIN",
  });
  appendAuditLog(newRequest.requestedBy, "PHC_STOCK_REQUEST", `${newRequest.medicine} x${newRequest.quantity}`);
  notifyWorkflowUpdate("phc_requests");
}

// 7. PHARMACY / PHC / ADMIN -> DELIVERY PARTNER: Create Dispatch Task
export function createDeliveryDispatch({
  orderRef,
  medicineSummary,
  pickupName,
  pickupAddress,
  dropoffName,
  dropoffAddress,
  phone = "+91 98765 43210",
  priority = "NORMAL",
  distanceKm = 3.2,
}) {
  const deliveries = getStorageItem(WORKFLOW_KEYS.DELIVERIES, []);
  const task = {
    id: `DEL-${Date.now().toString().slice(-4)}`,
    orderRef: orderRef || `ORD-${Date.now().toString().slice(-4)}`,
    medicineSummary,
    pickupName,
    pickupAddress: pickupAddress || "Main Pharmacy Hub",
    dropoffName,
    dropoffAddress: dropoffAddress || "Recipient Address",
    phone,
    distanceKm,
    priority,
    status: "ASSIGNED",
    eta: "25 mins",
    otp: String(Math.floor(1000 + Math.random() * 9000)),
    assignedAt: new Date().toISOString(),
    notes: "Dispatched via MedPulse Network.",
  };

  setStorageItem(WORKFLOW_KEYS.DELIVERIES, [
    task,
    ...(Array.isArray(deliveries) ? deliveries : []),
  ]);

  // Reflect DISPATCHED state on Citizen & Pharmacy requests matching orderRef
  if (orderRef) {
    const citizenReqs = getStorageItem(WORKFLOW_KEYS.CITIZEN_MED_REQUESTS, []);
    setStorageItem(
      WORKFLOW_KEYS.CITIZEN_MED_REQUESTS,
      citizenReqs.map((r) =>
        r.id === orderRef ? { ...r, status: "DISPATCHED" } : r
      )
    );
    const phmReqs = getStorageItem(WORKFLOW_KEYS.PHARMACY_TRANSFER_REQUESTS, []);
    setStorageItem(
      WORKFLOW_KEYS.PHARMACY_TRANSFER_REQUESTS,
      phmReqs.map((r) =>
        r.id === orderRef ? { ...r, status: "DISPATCHED" } : r
      )
    );
  }

  pushRoleNotification({
    title: "New Delivery Assigned",
    message: `${task.id}: ${task.medicineSummary} (${task.pickupName} → ${task.dropoffName})`,
    type: priority === "URGENT" ? "warning" : "info",
    targetRole: "DELIVERY",
  });
  pushRoleNotification({
    title: "Order Dispatched",
    message: `Delivery partner assigned (${task.id}) for ${task.medicineSummary}.`,
    type: "success",
    targetRole: "CITIZEN",
  });
  appendAuditLog(pickupName, "DISPATCH_DELIVERY", `${task.id} (${orderRef || "DIRECT"})`);
  notifyWorkflowUpdate("deliveries");
  return task;
}

// 8. DELIVERY PARTNER -> CITIZEN / PHARMACY / PHC / ADMIN: Update Delivery Status
export function updateDeliveryProgress(deliveryId, nextStatus, notes) {
  const deliveries = getStorageItem(WORKFLOW_KEYS.DELIVERIES, []);
  const target = deliveries.find((d) => d.id === deliveryId);
  if (!target) return null;

  const updated = deliveries.map((d) =>
    d.id === deliveryId
      ? {
          ...d,
          status: nextStatus,
          notes: notes?.trim() || d.notes,
          deliveredAt:
            nextStatus === "DELIVERED" ? new Date().toISOString() : d.deliveredAt,
        }
      : d
  );
  setStorageItem(WORKFLOW_KEYS.DELIVERIES, updated);

  const ref = target.orderRef;
  if (ref) {
    // Sync Citizen Medicine Request status
    const citizenReqs = getStorageItem(WORKFLOW_KEYS.CITIZEN_MED_REQUESTS, []);
    setStorageItem(
      WORKFLOW_KEYS.CITIZEN_MED_REQUESTS,
      citizenReqs.map((r) => (r.id === ref ? { ...r, status: nextStatus } : r))
    );

    // Sync Pharmacy Transfer Request status
    const phmReqs = getStorageItem(WORKFLOW_KEYS.PHARMACY_TRANSFER_REQUESTS, []);
    setStorageItem(
      WORKFLOW_KEYS.PHARMACY_TRANSFER_REQUESTS,
      phmReqs.map((r) => (r.id === ref ? { ...r, status: nextStatus } : r))
    );

    // Sync Pharmacy Transfers status
    const phmTransfers = getStorageItem(WORKFLOW_KEYS.PHARMACY_TRANSFERS, []);
    if (Array.isArray(phmTransfers)) {
      const mappedPhmStatus =
        nextStatus === "DELIVERED"
          ? "received"
          : nextStatus === "IN_TRANSIT"
          ? "transit"
          : null;
      if (mappedPhmStatus) {
        setStorageItem(
          WORKFLOW_KEYS.PHARMACY_TRANSFERS,
          phmTransfers.map((t) =>
            t.id === ref ? { ...t, status: mappedPhmStatus } : t
          )
        );
      }
    }

    // Sync PHC Medicine Request status
    const phcReqs = getStorageItem(WORKFLOW_KEYS.PHC_REQUESTS, []);
    if (Array.isArray(phcReqs) && nextStatus === "DELIVERED") {
      setStorageItem(
        WORKFLOW_KEYS.PHC_REQUESTS,
        phcReqs.map((r) =>
          r.requestId === ref || r.id === ref
            ? { ...r, status: "Fulfilled" }
            : r
        )
      );
    }

    // Sync Admin Transfers status
    const adminTransfers = getStorageItem(WORKFLOW_KEYS.ADMIN_TRANSFERS, []);
    if (Array.isArray(adminTransfers)) {
      setStorageItem(
        WORKFLOW_KEYS.ADMIN_TRANSFERS,
        adminTransfers.map((t) =>
          t.id === ref
            ? {
                ...t,
                status: nextStatus === "DELIVERED" ? "COMPLETED" : "IN_TRANSIT",
              }
            : t
        )
      );
    }
  }

  const label = nextStatus.replace("_", " ");
  pushRoleNotification({
    title: `Delivery ${label}`,
    message: `${target.id} (${target.medicineSummary}) is now ${label}.`,
    type: nextStatus === "DELIVERED" ? "success" : "info",
    targetRole: "CITIZEN",
  });
  pushRoleNotification({
    title: `Dispatch ${target.id} ${label}`,
    message: `${target.medicineSummary} to ${target.dropoffName} is ${label}.`,
    type: nextStatus === "DELIVERED" ? "success" : "info",
    targetRole: "PHARMACY",
  });
  if (nextStatus === "DELIVERED") {
    pushRoleNotification({
      title: `Transfer Fulfilled (${target.id})`,
      message: `${target.medicineSummary} delivered to ${target.dropoffName}.`,
      type: "success",
      targetRole: "PHC",
    });
  }
  appendAuditLog("Delivery Partner", `DELIVERY_${nextStatus}`, `${target.id} (${ref || ""})`);
  notifyWorkflowUpdate("deliveries");
  return updated;
}

// 9. PATIENT EMERGENCY -> DIRECT TO DOCTOR / ADMIN
export function getEmergencyAlerts() {
  return getStorageItem(WORKFLOW_KEYS.EMERGENCY_REQUESTS, []);
}

export function createEmergencyAlert({
  patientName,
  phone,
  city,
  target = "BOTH",
  description,
}) {
  const alerts = getEmergencyAlerts();
  const alertItem = {
    id: `EMG-${Date.now().toString().slice(-4)}`,
    patientName: patientName?.trim() || "Emergency Patient",
    phone: phone?.trim() || "Not provided",
    city: city?.trim() || "Current Location",
    target, // "DOCTOR" | "ADMIN" | "BOTH"
    description: description?.trim() || "Immediate medical assistance requested.",
    status: "DISPATCHED",
    respondedBy: null,
    createdAt: new Date().toISOString(),
  };

  setStorageItem(WORKFLOW_KEYS.EMERGENCY_REQUESTS, [
    alertItem,
    ...(Array.isArray(alerts) ? alerts : []),
  ]);

  if (target === "DOCTOR" || target === "BOTH") {
    const appointments = getStorageItem(WORKFLOW_KEYS.DOCTOR_APPOINTMENTS, []);
    setStorageItem(WORKFLOW_KEYS.DOCTOR_APPOINTMENTS, [
      {
        id: alertItem.id,
        patientId: alertItem.id,
        patientName: `${alertItem.patientName} (EMERGENCY)`,
        age: "Urgent",
        mode: "Emergency Call",
        date: new Date().toISOString().slice(0, 10),
        time: "IMMEDIATE",
        reason: `${alertItem.description} — Tel: ${alertItem.phone} (${alertItem.city})`,
        status: "PENDING",
        notes: "Direct Emergency Connect from Home Navbar.",
      },
      ...(Array.isArray(appointments) ? appointments : []),
    ]);

    pushRoleNotification({
      title: `EMERGENCY ALERT (${alertItem.id})`,
      message: `${alertItem.patientName} (${alertItem.phone}, ${alertItem.city}) needs immediate Doctor assistance: ${alertItem.description}`,
      type: "warning",
      targetRole: "DOCTOR",
    });
  }

  if (target === "ADMIN" || target === "BOTH") {
    pushRoleNotification({
      title: `EMERGENCY ESCALATION (${alertItem.id})`,
      message: `${alertItem.patientName} (${alertItem.phone}, ${alertItem.city}) requested direct Admin emergency support.`,
      type: "warning",
      targetRole: "ADMIN",
    });
  }

  appendAuditLog(
    alertItem.patientName,
    "EMERGENCY_DIRECT_CONNECT",
    `${alertItem.id} -> ${target}`
  );
  notifyWorkflowUpdate("emergency");
  return alertItem;
}

export function respondEmergencyAlert(alertId, responderName, responderRole) {
  const alerts = getEmergencyAlerts();
  const target = alerts.find((a) => a.id === alertId);
  const updated = alerts.map((a) =>
    a.id === alertId
      ? {
          ...a,
          status: "CONNECTED",
          respondedBy: `${responderName || responderRole} (${responderRole})`,
          respondedAt: new Date().toISOString(),
        }
      : a
  );
  setStorageItem(WORKFLOW_KEYS.EMERGENCY_REQUESTS, updated);

  if (target) {
    pushRoleNotification({
      title: `Emergency Connected (${alertId})`,
      message: `${responderName || responderRole} has accepted your emergency request and is connecting now.`,
      type: "success",
      targetRole: "CITIZEN",
    });
    appendAuditLog(
      responderName || responderRole,
      "EMERGENCY_RESPONDED",
      `${alertId} (${target.patientName})`
    );
  }
  notifyWorkflowUpdate("emergency");
  return updated;
}

const workflowHub = {
  WORKFLOW_KEYS,
  notifyWorkflowUpdate,
  appendAuditLog,
  pushRoleNotification,
  createDoctorConnectionRequest,
  createDoctorAppointment,
  respondDoctorConnection,
  updateDoctorAppointment,
  createCitizenMedicineRequest,
  createPhcMedicineRequest,
  createDeliveryDispatch,
  updateDeliveryProgress,
  getEmergencyAlerts,
  createEmergencyAlert,
  respondEmergencyAlert,
};

export default workflowHub;
