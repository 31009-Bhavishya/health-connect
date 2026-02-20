import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth, UserRole } from "@/contexts/AuthContext";
import {
  LayoutDashboard, Users, Settings, Calendar, FilePlus, FolderOpen,
  CalendarPlus, FileText, ClipboardList, Package, LogOut, Menu, X, Stethoscope
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface NavItem {
  title: string;
  path: string;
  icon: React.ElementType;
}

const NAV_ITEMS: Record<UserRole, NavItem[]> = {
  admin: [
    { title: "Dashboard", path: "/admin", icon: LayoutDashboard },
    { title: "Manage Users", path: "/admin/users", icon: Users },
    { title: "Platform Settings", path: "/admin/settings", icon: Settings },
  ],
  doctor: [
    { title: "Dashboard", path: "/doctor", icon: LayoutDashboard },
    { title: "Appointments", path: "/doctor/appointments", icon: Calendar },
    { title: "Add Prescription", path: "/doctor/prescriptions/add", icon: FilePlus },
    { title: "Patient Records", path: "/doctor/records", icon: FolderOpen },
  ],
  patient: [
    { title: "Dashboard", path: "/patient", icon: LayoutDashboard },
    { title: "Book Appointment", path: "/patient/book", icon: CalendarPlus },
    { title: "Medical Records", path: "/patient/records", icon: FolderOpen },
    { title: "Prescriptions", path: "/patient/prescriptions", icon: FileText },
  ],
  pharmacist: [
    { title: "Dashboard", path: "/pharmacist", icon: LayoutDashboard },
    { title: "E-Prescriptions", path: "/pharmacist/prescriptions", icon: ClipboardList },
    { title: "Manage Orders", path: "/pharmacist/orders", icon: Package },
  ],
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!user) return null;

  const items = NAV_ITEMS[user.role];

  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-foreground/20 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-sidebar text-sidebar-foreground flex flex-col transition-transform lg:translate-x-0 lg:static lg:z-auto ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center gap-2 px-6 py-5 border-b border-sidebar-border">
          <Stethoscope className="h-7 w-7 text-sidebar-primary" />
          <span className="font-bold text-lg">MediConsult</span>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {items.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "bg-sidebar-accent text-sidebar-primary"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                }`}
              >
                <item.icon className="h-5 w-5" />
                {item.title}
              </Link>
            );
          })}
        </nav>

        <div className="px-3 py-4 border-t border-sidebar-border">
          <div className="px-3 py-2 mb-2">
            <p className="text-sm font-medium">{user.name}</p>
            <p className="text-xs text-sidebar-foreground/60 capitalize">{user.role}</p>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground transition-colors"
          >
            <LogOut className="h-5 w-5" />
            Log Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 flex items-center gap-4 border-b border-border bg-card px-4 py-3 lg:px-6">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
          <h1 className="text-lg font-semibold capitalize">{user.role} Portal</h1>
        </header>
        <main className="flex-1 p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}
