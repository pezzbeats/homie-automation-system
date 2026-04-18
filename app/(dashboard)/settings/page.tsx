import { Settings } from "lucide-react";
import { PlaceholderPage } from "@/components/layout/placeholder-page";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <PlaceholderPage
      icon={Settings}
      title="Settings"
      description="Manage your account, workspace preferences, integrations, and billing."
      features={["Profile and account management", "Workspace member management", "API key management", "Notification preferences"]}
    />
  );
}
