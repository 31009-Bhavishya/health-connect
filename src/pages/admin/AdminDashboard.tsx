import DashboardLayout from "@/components/DashboardLayout";
import StatCard from "@/components/StatCard";
import DataTable from "@/components/DataTable";
import StatusBadge from "@/components/StatusBadge";
import { Users, Stethoscope, CalendarCheck, Activity } from "lucide-react";

const stats = [
  { title: "Total Users", value: 1284, icon: Users, variant: "primary" as const, trend: "+12% this month" },
  { title: "Active Doctors", value: 56, icon: Stethoscope, variant: "success" as const },
  { title: "Appointments Today", value: 34, icon: CalendarCheck, variant: "info" as const },
  { title: "Platform Health", value: "99.9%", icon: Activity, variant: "warning" as const },
];

const recentUsers = [
  { id: "1", name: "Dr. Sarah Wilson", email: "sarah@med.com", role: "Doctor", status: "Active" },
  { id: "2", name: "John Smith", email: "john@mail.com", role: "Patient", status: "Active" },
  { id: "3", name: "Mike Pharma", email: "mike@pharm.com", role: "Pharmacist", status: "Pending" },
  { id: "4", name: "Jane Admin", email: "jane@admin.com", role: "Admin", status: "Active" },
];

export default function AdminDashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Admin Dashboard</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => <StatCard key={s.title} {...s} />)}
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-3">Recent Users</h3>
          <DataTable
            columns={[
              { header: "Name", accessor: "name" },
              { header: "Email", accessor: "email" },
              { header: "Role", accessor: "role" },
              { header: "Status", accessor: (row) => <StatusBadge status={row.status as string} /> },
            ]}
            data={recentUsers}
          />
        </div>
      </div>
    </DashboardLayout>
  );
}
