import type { Metadata } from "next";
import { RailClient } from "@/components/RailClient";

export const metadata: Metadata = {
  title: "Iron Castings for Rail Transport | Waupaca Foundry",
  description:
    "Value-driven ductile, high-strength ductile, and austempered ductile iron casting solutions for freight and passenger rail engines, axles, suspension, coupling, and braking systems.",
};

export default function RailPage() {
  return <RailClient />;
}
