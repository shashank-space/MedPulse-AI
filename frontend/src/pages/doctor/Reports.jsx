import { CalendarDays, Download, FileText, Users, Video } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import StatCard from "../../components/StatCard";
import Chart from "../../components/Chart";
import Button from "../../components/Button";
import { downloadCsv } from "../../utils/helpers";
import { getDoctorAppointments } from "./doctorData";

const monthlyConsults = [
  { name: "Jul", value: 84 },
  { name: "Aug", value: 96 },
  { name: "Sep", value: 112 },
  { name: "Oct", value: 105 },
  { name: "Nov", value: 124 },
  { name: "Dec", value: 138 },
];

const diagnosisBreakdown = [
  { name: "Viral Fever", value: 42 },
  { name: "Hypertension", value: 31 },
  { name: "Allergies", value: 27 },
  { name: "Diabetes", value: 22 },
  { name: "Deficiencies", value: 16 },
];

export default function DoctorReports() {
  const appointments = getDoctorAppointments();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Clinical Analytics"
        title="Doctor Reports"
        description="Track consultation trends, diagnosis distribution, and prescription activity."
        actions={
          <Button
            variant="secondary"
            onClick={() => downloadCsv(appointments, "doctor-appointments-report.csv")}
          >
            <Download size={16} /> Export CSV
          </Button>
        }
      />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Monthly Consults" value="138" change="+11% vs last month" icon={CalendarDays} color="teal" />
        <StatCard title="Tele-Consultations" value="54%" subtitle="Video visits share" icon={Video} color="blue" />
        <StatCard title="Active Patients" value="94" change="+8 new patients" icon={Users} color="green" />
        <StatCard title="Digital Rx Issued" value="121" subtitle="Verified e-prescriptions" icon={FileText} color="purple" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Chart title="Monthly Consultations" data={monthlyConsults} type="area" color="#0d9488" />
        <Chart title="Top Diagnoses" data={diagnosisBreakdown} type="bar" color="#0284c7" />
      </div>
    </div>
  );
}
