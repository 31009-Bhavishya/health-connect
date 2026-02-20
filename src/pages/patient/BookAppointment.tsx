import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export default function BookAppointment() {
  const [doctor, setDoctor] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Appointment booked successfully!");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-2xl">
        <h2 className="text-2xl font-bold">Book Appointment</h2>
        <div className="bg-card rounded-xl border border-border p-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label>Select Doctor</Label>
              <Select value={doctor} onValueChange={setDoctor}>
                <SelectTrigger><SelectValue placeholder="Choose a doctor" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="sarah">Dr. Sarah Wilson — General Physician</SelectItem>
                  <SelectItem value="robert">Dr. Robert Lee — Cardiologist</SelectItem>
                  <SelectItem value="anna">Dr. Anna Chen — Dermatologist</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Preferred Date</Label>
                <Input type="date" />
              </div>
              <div className="space-y-2">
                <Label>Preferred Time</Label>
                <Input type="time" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Consultation Type</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="general">General Checkup</SelectItem>
                  <SelectItem value="followup">Follow-up</SelectItem>
                  <SelectItem value="consultation">Specialist Consultation</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Symptoms / Notes</Label>
              <Textarea placeholder="Describe your symptoms..." />
            </div>
            <Button type="submit" size="lg">Book Appointment</Button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}
