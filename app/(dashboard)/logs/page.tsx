import { ScrollText } from "lucide-react";
import { PlaceholderPage } from "@/components/layout/placeholder-page";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Logs" };

export default function LogsPage() {
  return (
    <PlaceholderPage
      icon={ScrollText}
      title="Logs"
      description="Inspect all events, automations, and device activity across your locations."
      features={["Real-time event stream", "Advanced filtering by location, device, or type", "Exportable audit logs", "Alerting on anomalies"]}
    />
  );
}
