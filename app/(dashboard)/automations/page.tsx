import { Zap } from "lucide-react";
import { PlaceholderPage } from "@/components/layout/placeholder-page";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Automations" };

export default function AutomationsPage() {
  return (
    <PlaceholderPage
      icon={Zap}
      title="Automations"
      description="Build powerful if-then automations that run across all your locations."
      features={["Visual automation builder", "Time, event, and condition triggers", "Cross-location automation", "Automation history and logs"]}
    />
  );
}
