import DashboardLayout from "@/components/DashboardLayout";
import DataTable from "@/components/DataTable";
import StatusBadge from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";

const orders = [
  { id: "ORD-001", patient: "John Smith", medication: "Amoxicillin 500mg", quantity: "21 tablets", date: "2026-02-20", status: "Processing" },
  { id: "ORD-002", patient: "Emily Davis", medication: "Lisinopril 10mg", quantity: "30 tablets", date: "2026-02-20", status: "Dispensed" },
  { id: "ORD-003", patient: "Mike Brown", medication: "Metformin 500mg", quantity: "60 tablets", date: "2026-02-19", status: "Pending" },
  { id: "ORD-004", patient: "Sarah Johnson", medication: "Cetirizine 10mg", quantity: "14 tablets", date: "2026-02-19", status: "Dispensed" },
  { id: "ORD-005", patient: "Lisa Wilson", medication: "Ibuprofen 400mg", quantity: "20 tablets", date: "2026-02-18", status: "Completed" },
];

export default function ManageOrders() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Manage Orders</h2>
        <DataTable
          columns={[
            { header: "Order ID", accessor: "id" },
            { header: "Patient", accessor: "patient" },
            { header: "Medication", accessor: "medication" },
            { header: "Quantity", accessor: "quantity" },
            { header: "Date", accessor: "date" },
            { header: "Status", accessor: (row) => <StatusBadge status={row.status as string} /> },
            { header: "Actions", accessor: (row) => (
              <div className="flex gap-2">
                <Button variant="outline" size="sm">View</Button>
                {row.status !== "Completed" && row.status !== "Dispensed" && (
                  <Button size="sm">Update</Button>
                )}
              </div>
            )},
          ]}
          data={orders}
        />
      </div>
    </DashboardLayout>
  );
}
