import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export default function AddPrescription() {
  const [patient, setPatient] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Prescription created successfully!");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-2xl">
        <h2 className="text-2xl font-bold">Add Prescription</h2>
        <div className="bg-card rounded-xl border border-border p-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label>Patient</Label>
              <Select value={patient} onValueChange={setPatient}>
                <SelectTrigger><SelectValue placeholder="Select patient" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="john">John Smith</SelectItem>
                  <SelectItem value="emily">Emily Davis</SelectItem>
                  <SelectItem value="mike">Mike Brown</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Diagnosis</Label>
              <Input placeholder="e.g., Upper Respiratory Infection" />
            </div>
            <div className="space-y-2">
              <Label>Medication</Label>
              <Input placeholder="e.g., Amoxicillin 500mg" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Dosage</Label>
                <Input placeholder="e.g., 1 tablet 3x daily" />
              </div>
              <div className="space-y-2">
                <Label>Duration</Label>
                <Input placeholder="e.g., 7 days" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Notes</Label>
              <Textarea placeholder="Additional instructions..." />
            </div>
            <Button type="submit" size="lg">Create Prescription</Button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}
