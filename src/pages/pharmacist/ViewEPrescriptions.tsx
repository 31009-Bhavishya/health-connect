import DashboardLayout from "@/components/DashboardLayout";
import DataTable from "@/components/DataTable";
import StatusBadge from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";

const prescriptions = [
  { id: "1", patient: "John Smith", doctor: "Dr. Sarah Wilson", medication: "Amoxicillin 500mg", dosage: "3x daily", date: "2026-02-20", status: "Pending" },
  { id: "2", patient: "Emily Davis", doctor: "Dr. Robert Lee", medication: "Lisinopril 10mg", dosage: "1x daily", date: "2026-02-20", status: "Dispensed" },
  { id: "3", patient: "Mike Brown", doctor: "Dr. Sarah Wilson", medication: "Metformin 500mg", dosage: "2x daily", date: "2026-02-19", status: "Pending" },
  { id: "4", patient: "Sarah Johnson", doctor: "Dr. Anna Chen", medication: "Cetirizine 10mg", dosage: "1x daily", date: "2026-02-19", status: "Dispensed" },
];

export default function ViewEPrescriptions() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">E-Prescriptions</h2>
        <DataTable
          columns={[
            { header: "Patient", accessor: "patient" },
            { header: "Doctor", accessor: "doctor" },
            { header: "Medication", accessor: "medication" },
            { header: "Dosage", accessor: "dosage" },
            { header: "Date", accessor: "date" },
            { header: "Status", accessor: (row) => <StatusBadge status={row.status as string} /> },
            { header: "Actions", accessor: (row) => (
              <Button size="sm" variant={row.status === "Pending" ? "default" : "outline"}>
                {row.status === "Pending" ? "Dispense" : "View"}
              </Button>
            )},
          ]}
          data={prescriptions}
        />
      </div>
    </DashboardLayout>
  );
}
