import DashboardLayout from "@/components/DashboardLayout";
import DataTable from "@/components/DataTable";
import StatusBadge from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";

const prescriptions = [
  { id: "1", date: "2026-02-18", doctor: "Dr. Sarah Wilson", medication: "Amoxicillin 500mg", dosage: "3x daily", duration: "7 days", status: "Active" },
  { id: "2", date: "2026-02-10", doctor: "Dr. Robert Lee", medication: "Lisinopril 10mg", dosage: "1x daily", duration: "30 days", status: "Active" },
  { id: "3", date: "2026-01-25", doctor: "Dr. Anna Chen", medication: "Cetirizine 10mg", dosage: "1x daily", duration: "14 days", status: "Completed" },
];

export default function ViewPrescriptions() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">My Prescriptions</h2>
        <DataTable
          columns={[
            { header: "Date", accessor: "date" },
            { header: "Doctor", accessor: "doctor" },
            { header: "Medication", accessor: "medication" },
            { header: "Dosage", accessor: "dosage" },
            { header: "Duration", accessor: "duration" },
            { header: "Status", accessor: (row) => <StatusBadge status={row.status as string} /> },
            { header: "Actions", accessor: () => <Button variant="outline" size="sm">Download</Button> },
          ]}
          data={prescriptions}
        />
      </div>
    </DashboardLayout>
  );
}
