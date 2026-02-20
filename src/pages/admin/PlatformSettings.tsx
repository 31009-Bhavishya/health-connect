import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export default function PlatformSettings() {
  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-2xl">
        <h2 className="text-2xl font-bold">Platform Settings</h2>

        <div className="bg-card rounded-xl border border-border p-6 space-y-6">
          <div className="space-y-2">
            <Label>Platform Name</Label>
            <Input defaultValue="MediConsult" />
          </div>
          <div className="space-y-2">
            <Label>Support Email</Label>
            <Input defaultValue="support@mediconsult.com" type="email" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Enable Registrations</p>
              <p className="text-sm text-muted-foreground">Allow new users to register</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Maintenance Mode</p>
              <p className="text-sm text-muted-foreground">Take the platform offline for maintenance</p>
            </div>
            <Switch />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Email Notifications</p>
              <p className="text-sm text-muted-foreground">Send email notifications for appointments</p>
            </div>
            <Switch defaultChecked />
          </div>
          <Button>Save Changes</Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
