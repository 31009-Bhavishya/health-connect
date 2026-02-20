import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";

import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageUsers from "./pages/admin/ManageUsers";
import PlatformSettings from "./pages/admin/PlatformSettings";

import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import ViewAppointments from "./pages/doctor/ViewAppointments";
import AddPrescription from "./pages/doctor/AddPrescription";
import ManagePatientRecords from "./pages/doctor/ManagePatientRecords";

import PatientDashboard from "./pages/patient/PatientDashboard";
import BookAppointment from "./pages/patient/BookAppointment";
import ViewMedicalRecords from "./pages/patient/ViewMedicalRecords";
import ViewPrescriptions from "./pages/patient/ViewPrescriptions";

import PharmacistDashboard from "./pages/pharmacist/PharmacistDashboard";
import ViewEPrescriptions from "./pages/pharmacist/ViewEPrescriptions";
import ManageOrders from "./pages/pharmacist/ManageOrders";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<ManageUsers />} />
            <Route path="/admin/settings" element={<PlatformSettings />} />

            {/* Doctor Routes */}
            <Route path="/doctor" element={<DoctorDashboard />} />
            <Route path="/doctor/appointments" element={<ViewAppointments />} />
            <Route path="/doctor/prescriptions/add" element={<AddPrescription />} />
            <Route path="/doctor/records" element={<ManagePatientRecords />} />

            {/* Patient Routes */}
            <Route path="/patient" element={<PatientDashboard />} />
            <Route path="/patient/book" element={<BookAppointment />} />
            <Route path="/patient/records" element={<ViewMedicalRecords />} />
            <Route path="/patient/prescriptions" element={<ViewPrescriptions />} />

            {/* Pharmacist Routes */}
            <Route path="/pharmacist" element={<PharmacistDashboard />} />
            <Route path="/pharmacist/prescriptions" element={<ViewEPrescriptions />} />
            <Route path="/pharmacist/orders" element={<ManageOrders />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
