import type { Metadata } from "next";
import { IronCastingsClient } from "@/components/IronCastingsClient";

export const metadata: Metadata = {
  title: "Iron Castings | Waupaca Foundry",
  description:
    "Build a resilient supply chain with Waupaca Foundry. Gray iron, ductile iron, high-strength ductile, and austempered ductile iron castings across eight core markets.",
};

export default function IronCastingsPage() {
  return <IronCastingsClient />;
}
