import type { Metadata } from "next";
import { AboutDetailPage } from "@/components/AboutDetailPage";

export const metadata: Metadata = {
  title: "About 45° — Studio Philosophy & Capabilities",
  description:
    "45° combines studied decisions, deliberate execution, visual storytelling, and software engineering so work is understood, felt, and remembered.",
};

export default function AboutPage() {
  return <AboutDetailPage />;
}
