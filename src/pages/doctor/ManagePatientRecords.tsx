import DashboardLayout from "@/components/DashboardLayout";
import DataTable from "@/components/DataTable";
import { Button } from "@/components/ui/button";

const records = [
  { id: "1", patient: "John Smith", age: "32", lastVisit: "2026-02-18", condition: "Hypertension", visits: "5" },
  { id: "2", patient: "Emily Davis", age: "28", lastVisit: "2026-02-15", condition: "Diabetes Type 2", visits: "8" },
  { id: "3", patient: "Mike Brown", age: "45", lastVisit: "2026-02-10", condition: "Asthma", visits: "3" },
  { id: "4", patient: "Sarah Johnson", age: "55", lastVisit: "2026-02-05", condition: "Arthritis", visits: "12" },
];

export default function ManagePatientRecords() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Patient Records</h2>
        <DataTable
          columns={[
            { header: "Patient", accessor: "patient" },
            { header: "Age", accessor: "age" },
            { header: "Last Visit", accessor: "lastVisit" },
            { header: "Condition", accessor: "condition" },
            { header: "Total Visits", accessor: "visits" },
            { header: "Actions", accessor: () => (
              <Button variant="outline" size="sm">View Details</Button>
            )},
          ]}
          data={records}
        />
      </div>
    </DashboardLayout>
  );
}
