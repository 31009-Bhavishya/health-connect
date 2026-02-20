import DashboardLayout from "@/components/DashboardLayout";
import StatCard from "@/components/StatCard";
import DataTable from "@/components/DataTable";
import StatusBadge from "@/components/StatusBadge";
import { CalendarCheck, FileText, Clock, Heart } from "lucide-react";

const stats = [
  { title: "Upcoming Appointments", value: 2, icon: CalendarCheck, variant: "primary" as const },
  { title: "Prescriptions", value: 5, icon: FileText, variant: "info" as const },
  { title: "Pending Reports", value: 1, icon: Clock, variant: "warning" as const },
  { title: "Health Score", value: "Good", icon: Heart, variant: "success" as const },
];

const appointments = [
  { id: "1", doctor: "Dr. Sarah Wilson", date: "2026-02-22", time: "10:00 AM", type: "Follow-up", status: "Confirmed" },
  { id: "2", doctor: "Dr. Robert Lee", date: "2026-02-25", time: "2:30 PM", type: "General Checkup", status: "Pending" },
];

export default function PatientDashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Patient Dashboard</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => <StatCard key={s.title} {...s} />)}
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-3">Upcoming Appointments</h3>
          <DataTable
            columns={[
              { header: "Doctor", accessor: "doctor" },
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
