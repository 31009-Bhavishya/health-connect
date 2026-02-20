import DashboardLayout from "@/components/DashboardLayout";
import DataTable from "@/components/DataTable";
import StatusBadge from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";

const users = [
  { id: "1", name: "Dr. Sarah Wilson", email: "sarah@med.com", role: "Doctor", status: "Active" },
  { id: "2", name: "John Smith", email: "john@mail.com", role: "Patient", status: "Active" },
  { id: "3", name: "Mike Johnson", email: "mike@pharm.com", role: "Pharmacist", status: "Pending" },
  { id: "4", name: "Emily Davis", email: "emily@mail.com", role: "Patient", status: "Inactive" },
  { id: "5", name: "Dr. Robert Lee", email: "robert@med.com", role: "Doctor", status: "Active" },
];

export default function ManageUsers() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Manage Users</h2>
          <Button>Add User</Button>
        </div>
        <DataTable
          columns={[
            { header: "Name", accessor: "name" },
            { header: "Email", accessor: "email" },
            { header: "Role", accessor: "role" },
            { header: "Status", accessor: (row) => <StatusBadge status={row.status as string} /> },
            { header: "Actions", accessor: () => (
              <div className="flex gap-2">
                <Button variant="outline" size="sm">Edit</Button>
                <Button variant="outline" size="sm" className="text-destructive">Delete</Button>
              </div>
            )},
          ]}
          data={users}
        />
      </div>
    </DashboardLayout>
  );
}
