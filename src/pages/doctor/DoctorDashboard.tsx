import DashboardLayout from "@/components/DashboardLayout";
import StatCard from "@/components/StatCard";
import DataTable from "@/components/DataTable";
import StatusBadge from "@/components/StatusBadge";
import { CalendarCheck, Users, FileText, Clock } from "lucide-react";

const stats = [
  { title: "Today's Appointments", value: 8, icon: CalendarCheck, variant: "primary" as const },
  { title: "Total Patients", value: 142, icon: Users, variant: "success" as const },
  { title: "Prescriptions Written", value: 89, icon: FileText, variant: "info" as const },
  { title: "Pending Reviews", value: 3, icon: Clock, variant: "warning" as const },
];

const appointments = [
  { id: "1", patient: "John Smith", date: "2026-02-20", time: "10:00 AM", type: "General Checkup", status: "Confirmed" },
  { id: "2", patient: "Emily Davis", date: "2026-02-20", time: "11:30 AM", type: "Follow-up", status: "Pending" },
  { id: "3", patient: "Mike Brown", date: "2026-02-20", time: "2:00 PM", type: "Consultation", status: "Confirmed" },
];

export default function DoctorDashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Doctor Dashboard</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => <StatCard key={s.title} {...s} />)}
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-3">Today's Appointments</h3>
          <DataTable
            columns={[
              { header: "Patient", accessor: "patient" },
              { header: "Date", accessor: "date" },
              { header: "Time", accessor: "time" },
              { header: "Type", accessor: "type" },
              { header: "Status", accessor: (row) => <StatusBadge status={row.status as string} /> },
            ]}
            data={appointments}
          />
        </div>
      </div>
    </DashboardLayout>
  );
}
