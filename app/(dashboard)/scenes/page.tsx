import { Sparkles } from "lucide-react";
import { PlaceholderPage } from "@/components/layout/placeholder-page";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Scenes" };

export default function ScenesPage() {
  return (
    <PlaceholderPage
      icon={Sparkles}
      title="Scenes"
      description="Create scenes to control multiple devices with a single tap."
      features={["Multi-device scene configuration", "One-tap scene activation", "Scheduled scene triggers", "Scene sharing across workspaces"]}
    />
  );
}
