import DashboardLayout from "@/components/DashboardLayout";
import DataTable from "@/components/DataTable";
import { Button } from "@/components/ui/button";

const records = [
  { id: "1", date: "2026-02-18", doctor: "Dr. Sarah Wilson", diagnosis: "Upper Respiratory Infection", type: "Consultation" },
  { id: "2", date: "2026-02-10", doctor: "Dr. Robert Lee", diagnosis: "Routine Cardiac Check", type: "Follow-up" },
  { id: "3", date: "2026-01-25", doctor: "Dr. Anna Chen", diagnosis: "Skin Allergy", type: "Consultation" },
  { id: "4", date: "2026-01-10", doctor: "Dr. Sarah Wilson", diagnosis: "Annual Physical Exam", type: "General Checkup" },
];

export default function ViewMedicalRecords() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Medical Records</h2>
        <DataTable
          columns={[
            { header: "Date", accessor: "date" },
            { header: "Doctor", accessor: "doctor" },
            { header: "Diagnosis", accessor: "diagnosis" },
            { header: "Type", accessor: "type" },
            { header: "Actions", accessor: () => <Button variant="outline" size="sm">View Details</Button> },
          ]}
          data={records}
        />
      </div>
    </DashboardLayout>
  );
}
