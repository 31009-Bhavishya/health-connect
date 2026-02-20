import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Stethoscope, Calendar, FileText, ShieldCheck, Video, Clock } from "lucide-react";
import heroImage from "@/assets/hero-medical.jpg";

const features = [
  { icon: Video, title: "Virtual Consultations", desc: "Connect with doctors remotely via secure video and chat consultations." },
  { icon: Calendar, title: "Easy Scheduling", desc: "Book appointments with specialists in just a few clicks." },
  { icon: FileText, title: "E-Prescriptions", desc: "Receive and manage digital prescriptions seamlessly." },
  { icon: ShieldCheck, title: "Secure Records", desc: "Your medical records are encrypted and always accessible." },
  { icon: Clock, title: "24/7 Availability", desc: "Access healthcare services anytime, anywhere." },
  { icon: Stethoscope, title: "Expert Doctors", desc: "Consult with verified and experienced medical professionals." },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-card/90 backdrop-blur border-b border-border">
        <div className="container mx-auto flex items-center justify-between py-4 px-4">
          <Link to="/" className="flex items-center gap-2">
            <Stethoscope className="h-7 w-7 text-primary" />
            <span className="text-xl font-bold text-foreground">MediConsult</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost">Log In</Button>
            </Link>
            <Link to="/register">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="gradient-hero absolute inset-0 opacity-95" />
        <div className="container mx-auto relative z-10 flex flex-col lg:flex-row items-center gap-10 py-20 px-4 lg:py-28">
          <div className="flex-1 text-primary-foreground space-y-6">
            <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
              Healthcare at Your Fingertips
            </h1>
            <p className="text-lg opacity-90 max-w-lg">
              Book virtual consultations, manage prescriptions, and access your medical records — all from one secure platform.
            </p>
            <div className="flex gap-3 pt-2">
              <Link to="/register">
                <Button size="lg" className="bg-primary-foreground text-foreground hover:bg-primary-foreground/90 font-semibold">
                  Register Now
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
          <div className="flex-1 max-w-xl">
            <img src={heroImage} alt="Doctor virtual consultation" className="rounded-2xl shadow-2xl w-full" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto py-20 px-4">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold">Why Choose MediConsult?</h2>
          <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
            A comprehensive virtual healthcare platform designed for patients, doctors, and pharmacists.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="bg-card rounded-xl border border-border p-6 hover:shadow-md transition-shadow animate-fade-in">
              <div className="bg-primary/10 text-primary w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2026 MediConsult — Online Medical System for Virtual Consultations</p>
        </div>
      </footer>
    </div>
  );
}
