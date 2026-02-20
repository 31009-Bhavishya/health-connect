import DashboardLayout from "@/components/DashboardLayout";
import DataTable from "@/components/DataTable";
import StatusBadge from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";

const appointments = [
  { id: "1", patient: "John Smith", date: "2026-02-20", time: "10:00 AM", type: "General Checkup", status: "Confirmed" },
  { id: "2", patient: "Emily Davis", date: "2026-02-20", time: "11:30 AM", type: "Follow-up", status: "Pending" },
  { id: "3", patient: "Mike Brown", date: "2026-02-21", time: "2:00 PM", type: "Consultation", status: "Confirmed" },
  { id: "4", patient: "Sarah Johnson", date: "2026-02-21", time: "3:30 PM", type: "Lab Review", status: "Pending" },
  { id: "5", patient: "Lisa Wilson", date: "2026-02-22", time: "9:00 AM", type: "General Checkup", status: "Confirmed" },
];

export default function ViewAppointments() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Appointments</h2>
        <DataTable
          columns={[
            { header: "Patient", accessor: "patient" },
            { header: "Date", accessor: "date" },
            { header: "Time", accessor: "time" },
            { header: "Type", accessor: "type" },
            { header: "Status", accessor: (row) => <StatusBadge status={row.status as string} /> },
            { header: "Actions", accessor: () => (
              <div className="flex gap-2">
                <Button variant="outline" size="sm">View</Button>
                <Button size="sm">Start Session</Button>
              </div>
            )},
          ]}
          data={appointments}
        />
      </div>
    </DashboardLayout>
  );
}
