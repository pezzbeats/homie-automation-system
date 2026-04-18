import { Cpu } from "lucide-react";
import { PlaceholderPage } from "@/components/layout/placeholder-page";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Devices" };

export default function DevicesPage() {
  return (
    <PlaceholderPage
      icon={Cpu}
      title="Devices"
      description="Connect and manage smart devices across all your locations."
      features={["Multi-protocol device support (Zigbee, Z-Wave, WiFi)", "Real-time device status", "Device grouping and control", "Energy monitoring"]}
    />
  );
}
