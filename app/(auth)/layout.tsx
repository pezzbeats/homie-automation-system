import type { Metadata } from "next";
import { Home } from "lucide-react";

export const metadata: Metadata = { title: "Sign in" };

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left panel — branding */}
      <div className="hidden lg:flex flex-col bg-sidebar text-sidebar-foreground p-10">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Home className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold">Homie</span>
        </div>

        <div className="flex-1 flex flex-col justify-center">
          <h1 className="text-4xl font-bold tracking-tight leading-tight mb-4">
            Automate every location from one place.
          </h1>
          <p className="text-sidebar-foreground/60 text-lg max-w-md">
            Homes, offices, hotels, farms — manage devices, scenes, and automations across all your properties with a single account.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 text-sm text-sidebar-foreground/40">
          {["Multi-workspace", "Role-based access", "Real-time automation", "Device management"].map((f) => (
            <span key={f} className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {f}
            </span>
          ))}
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex flex-col items-center justify-center p-8">
        <div className="flex items-center gap-2 mb-8 lg:hidden">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
            <Home className="h-3.5 w-3.5 text-primary-foreground" />
          </div>
          <span className="font-bold">Homie</span>
        </div>
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  );
}
