import { DoorOpen, Construction } from "lucide-react";
import { PlaceholderPage } from "@/components/layout/placeholder-page";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Rooms" };

export default function RoomsPage() {
  return (
    <PlaceholderPage
      icon={DoorOpen}
      title="Rooms"
      description="Organize locations into rooms and assign devices to specific areas."
      features={["Room creation and management", "Device assignment to rooms", "Room-based scenes and automations", "Floor plan visualization"]}
    />
  );
}
