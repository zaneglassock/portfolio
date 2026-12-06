import type { Metadata } from "next";
import { Finitude } from "@/components/lab/finitude/Finitude";

export const metadata: Metadata = {
  title: "Finitude and Form",
  description: "One visit. One second for each year.",
  robots: { index: false },
};

export default function FinitudePage() {
  return <Finitude />;
}
