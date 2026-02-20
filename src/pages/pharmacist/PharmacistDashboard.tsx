import DashboardLayout from "@/components/DashboardLayout";
import StatCard from "@/components/StatCard";
import DataTable from "@/components/DataTable";
import StatusBadge from "@/components/StatusBadge";
import { ClipboardList, Package, CheckCircle, Clock } from "lucide-react";

const stats = [
  { title: "New Prescriptions", value: 12, icon: ClipboardList, variant: "primary" as const },
  { title: "Active Orders", value: 8, icon: Package, variant: "info" as const },
  { title: "Dispensed Today", value: 15, icon: CheckCircle, variant: "success" as const },
  { title: "Pending Pickup", value: 4, icon: Clock, variant: "warning" as const },
];

const recentOrders = [
  { id: "1", patient: "John Smith", medication: "Amoxicillin 500mg", prescribedBy: "Dr. Sarah Wilson", status: "Processing" },
  { id: "2", patient: "Emily Davis", medication: "Lisinopril 10mg", prescribedBy: "Dr. Robert Lee", status: "Dispensed" },
  { id: "3", patient: "Mike Brown", medication: "Metformin 500mg", prescribedBy: "Dr. Sarah Wilson", status: "Pending" },
];

export default function PharmacistDashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Pharmacist Dashboard</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => <StatCard key={s.title} {...s} />)}
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-3">Recent Orders</h3>
          <DataTable
            columns={[
              { header: "Patient", accessor: "patient" },
              { header: "Medication", accessor: "medication" },
              { header: "Prescribed By", accessor: "prescribedBy" },
              { header: "Status", accessor: (row) => <StatusBadge status={row.status as string} /> },
            ]}
            data={recentOrders}
          />
        </div>
      </div>
    </DashboardLayout>
  );
}
